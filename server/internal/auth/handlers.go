// HTTP handlers for auth — sign-up, sign-in, refresh, logout, profile,
// deletion. Written for real against the users table (migration 003) and
// the refresh_tokens table; they need DATABASE_URL and JWT_SECRET to run,
// and answer honestly (503) when either is missing. They are NOT tested
// against a live database in this session — no live credentials exist here
// and none may be invented; the wiring step is recorded in server/README.md.
//
// Straight in, no confirmation: sign-up issues tokens immediately. There
// is no verification flow anywhere here — identity verification is dormant
// per Tonna (2 Dec 2026). Forgot-password / reset-password answer an
// honest 501: they need an email sender, which does not exist yet, and no
// email-sending code is added here.
package auth

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"

	"github.com/jackc/pgx/v5/pgconn"
	"github.com/jackc/pgx/v5/pgxpool"
)

// Service holds what the auth handlers need: the pool and the JWT secret.
type Service struct {
	pool   *pgxpool.Pool
	secret string
}

// New builds the auth service. A nil pool or an empty secret is allowed at
// boot (the server still serves /health) — handlers answer 503 until both
// are configured.
func New(pool *pgxpool.Pool, jwtSecret string) *Service {
	return &Service{pool: pool, secret: jwtSecret}
}

type ctxKey string

const userIDKey ctxKey = "userID"

func userIDFromContext(ctx context.Context) (string, bool) {
	id, ok := ctx.Value(userIDKey).(string)
	return id, ok && id != ""
}

type errorBody struct {
	Error string `json:"error"`
	Code  string `json:"code"`
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeErr(w http.ResponseWriter, status int, code, message string) {
	writeJSON(w, status, errorBody{Error: message, Code: code})
}

// ready answers 503 (and reports false) when the handlers cannot run yet.
func (s *Service) ready(w http.ResponseWriter) bool {
	if s.pool == nil {
		writeErr(w, http.StatusServiceUnavailable, "db_not_configured", "The database is not configured yet — accounts are being wired up.")
		return false
	}
	if s.secret == "" {
		writeErr(w, http.StatusServiceUnavailable, "auth_not_configured", "Sign-in is not configured yet — accounts are being wired up.")
		return false
	}
	return true
}

// decodeJSON reads one JSON object, rejects unknown fields and absurd
// bodies (§7), and reports plain-word errors — never a raw Go error.
func decodeJSON(w http.ResponseWriter, r *http.Request, dst any) bool {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_body", "That request was not valid JSON — please try again.")
		return false
	}
	if err := dec.Decode(&struct{}{}); err != io.EOF {
		writeErr(w, http.StatusBadRequest, "invalid_body", "That request was not valid JSON — please try again.")
		return false
	}
	return true
}

// userRow is one users row joined to its programme slug. The real name is
// selected only for the owner's own endpoints.
type userRow struct {
	ID               string
	Name             string
	Username         string
	Email            string
	ProgrammeSlug    string
	Level            int
	XP               int
	UsernameChangedAt *time.Time
}

func (u userRow) response() map[string]any {
	var changedAt any
	if u.UsernameChangedAt != nil {
		changedAt = u.UsernameChangedAt.Format(time.RFC3339)
	}
	return map[string]any{
		"user": map[string]any{
			"id":                u.ID,
			"name":              u.Name,
			"username":          u.Username,
			"email":             u.Email,
			"programmeSlug":     u.ProgrammeSlug,
			"level":             u.Level,
			"xp":                u.XP,
			"usernameChangedAt": changedAt,
		},
	}
}

const userSelect = `
	SELECT u.id, u.name, u.username, u.email, p.slug, u.level, u.xp,
	       u.username_changed_at
	FROM users u
	JOIN programmes p ON p.id = u.programme_id
	WHERE u.id = $1 AND u.deleted_at IS NULL`

func scanUser(row interface{ Scan(...any) error }) (userRow, error) {
	var u userRow
	err := row.Scan(&u.ID, &u.Name, &u.Username, &u.Email, &u.ProgrammeSlug,
		&u.Level, &u.XP, &u.UsernameChangedAt)
	return u, err
}

// issueTokens creates a fresh refresh token row and signs an access token.
func (s *Service) issueTokens(ctx context.Context, userID, username string) (access, refresh string, err error) {
	access, err = IssueAccessToken(s.secret, userID, username)
	if err != nil {
		return "", "", err
	}
	refresh, hash, err := NewRefreshToken()
	if err != nil {
		return "", "", err
	}
	_, err = s.pool.Exec(ctx,
		`INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
		 VALUES ($1, $2, now() + ($3 || ' days')::interval)`,
		userID, hash, fmt.Sprint(RefreshTokenTTLDays))
	if err != nil {
		return "", "", err
	}
	return access, refresh, nil
}

// RequireAuth verifies the Bearer access token and loads the user id into
// the request context. Expired, forged and deleted-account tokens all get
// the same plain 401 — never a stack trace, never a database error.
func (s *Service) RequireAuth(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if !s.ready(w) {
			return
		}
		token := strings.TrimPrefix(r.Header.Get("Authorization"), "Bearer ")
		if token == "" || token == r.Header.Get("Authorization") {
			writeErr(w, http.StatusUnauthorized, "invalid_token", "Sign in to continue.")
			return
		}
		userID, _, err := VerifyAccessToken(s.secret, token)
		if err != nil {
			writeErr(w, http.StatusUnauthorized, "invalid_token", "Your session has expired — please sign in again.")
			return
		}
		var exists bool
		err = s.pool.QueryRow(r.Context(),
			`SELECT EXISTS(SELECT 1 FROM users WHERE id = $1 AND deleted_at IS NULL)`,
			userID).Scan(&exists)
		if err != nil || !exists {
			writeErr(w, http.StatusUnauthorized, "invalid_token", "Your session has expired — please sign in again.")
			return
		}
		next(w, r.WithContext(context.WithValue(r.Context(), userIDKey, userID)))
	}
}

// --- Sign-up ---------------------------------------------------------------

type signupInput struct {
	Name          string `json:"name"`
	ProgrammeSlug string `json:"programmeSlug"`
	Level         int    `json:"level"`
	Email         string `json:"email"`
	Username      string `json:"username"`
	Password      string `json:"password"`
}

// Signup creates the account and signs the student straight in — no
// confirmation step, no verification link (identity verification is
// dormant per Tonna, 2 Dec 2026). 201 with the user and both tokens.
func (s *Service) Signup(w http.ResponseWriter, r *http.Request) {
	if !s.ready(w) {
		return
	}
	var in signupInput
	if !decodeJSON(w, r, &in) {
		return
	}
	in.Name = strings.TrimSpace(in.Name)
	in.Email = strings.ToLower(strings.TrimSpace(in.Email))
	in.Username = strings.TrimSpace(in.Username)
	if err := ValidateName(in.Name); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_name", err.Error())
		return
	}
	if err := ValidateEmail(in.Email); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_email", err.Error())
		return
	}
	if err := ValidateUsername(in.Username); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_username", err.Error())
		return
	}
	if err := ValidatePassword(in.Password); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_password", err.Error())
		return
	}
	if err := ValidateLevel(in.Level); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_level", err.Error())
		return
	}

	ctx := r.Context()
	var programmeID string
	err := s.pool.QueryRow(ctx,
		`SELECT id FROM programmes WHERE slug = $1`, in.ProgrammeSlug).Scan(&programmeID)
	if err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_programme", "That programme does not exist.")
		return
	}

	hash, err := HashPassword(in.Password)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	var userID string
	err = s.pool.QueryRow(ctx,
		`INSERT INTO users (name, username, username_lower, email, email_lower,
		                    password_hash, programme_id, level)
		 VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
		 RETURNING id`,
		in.Name, in.Username, strings.ToLower(in.Username),
		in.Email, in.Email, hash, programmeID, in.Level).Scan(&userID)
	if err != nil {
		var pgErr *pgconn.PgError
		if errors.As(err, &pgErr) && pgErr.Code == "23505" {
			// Never reveal which one is taken (§7).
			writeErr(w, http.StatusConflict, "account_exists", "An account with that email or username already exists.")
			return
		}
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}

	access, refresh, err := s.issueTokens(ctx, userID, in.Username)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	user, err := scanUser(s.pool.QueryRow(ctx, userSelect, userID))
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	body := user.response()
	body["accessToken"] = access
	body["refreshToken"] = refresh
	writeJSON(w, http.StatusCreated, body)
}

// --- Sign-in ---------------------------------------------------------------

type loginInput struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

// Login checks email + password and issues fresh tokens. A wrong email and
// a wrong password get the identical answer (§7 — existence is never
// revealed). No OTP, no second step.
func (s *Service) Login(w http.ResponseWriter, r *http.Request) {
	if !s.ready(w) {
		return
	}
	var in loginInput
	if !decodeJSON(w, r, &in) {
		return
	}
	in.Email = strings.ToLower(strings.TrimSpace(in.Email))
	if err := ValidateEmail(in.Email); err != nil {
		writeErr(w, http.StatusUnauthorized, "invalid_credentials", "Email or password is incorrect.")
		return
	}

	ctx := r.Context()
	var userID, username, passwordHash string
	err := s.pool.QueryRow(ctx,
		`SELECT id, username, password_hash FROM users
		  WHERE email_lower = $1 AND deleted_at IS NULL`, in.Email).
		Scan(&userID, &username, &passwordHash)
	if err != nil || !CheckPassword(in.Password, passwordHash) {
		writeErr(w, http.StatusUnauthorized, "invalid_credentials", "Email or password is incorrect.")
		return
	}
	access, refresh, err := s.issueTokens(ctx, userID, username)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	user, err := scanUser(s.pool.QueryRow(ctx, userSelect, userID))
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	body := user.response()
	body["accessToken"] = access
	body["refreshToken"] = refresh
	writeJSON(w, http.StatusOK, body)
}

// --- Refresh + logout ------------------------------------------------------

type refreshInput struct {
	RefreshToken string `json:"refreshToken"`
}

// Refresh rotates a refresh token: the old one is revoked (single-use) and
// a fresh pair is issued. Expired or revoked tokens get a plain 401.
func (s *Service) Refresh(w http.ResponseWriter, r *http.Request) {
	if !s.ready(w) {
		return
	}
	var in refreshInput
	if !decodeJSON(w, r, &in) {
		return
	}
	if in.RefreshToken == "" {
		writeErr(w, http.StatusUnauthorized, "invalid_refresh_token", "Your session has expired — please sign in again.")
		return
	}
	ctx := r.Context()
	var tokenID, userID, username string
	var expiresAt time.Time
	var revokedAt *time.Time
	err := s.pool.QueryRow(ctx,
		`SELECT rt.id, rt.user_id, u.username, rt.expires_at, rt.revoked_at
		   FROM refresh_tokens rt
		   JOIN users u ON u.id = rt.user_id
		  WHERE rt.token_hash = $1 AND u.deleted_at IS NULL`,
		HashRefreshToken(in.RefreshToken)).
		Scan(&tokenID, &userID, &username, &expiresAt, &revokedAt)
	if err != nil || revokedAt != nil || time.Now().After(expiresAt) {
		writeErr(w, http.StatusUnauthorized, "invalid_refresh_token", "Your session has expired — please sign in again.")
		return
	}
	_, _ = s.pool.Exec(ctx,
		`UPDATE refresh_tokens SET revoked_at = now() WHERE id = $1`, tokenID)
	access, refresh, err := s.issueTokens(ctx, userID, username)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"accessToken":  access,
		"refreshToken": refresh,
	})
}

// Logout revokes the refresh token (if one was sent) and always answers
// 200 — logout never fails the student. The body is optional and decoded
// leniently: a missing or malformed body still logs out.
func (s *Service) Logout(w http.ResponseWriter, r *http.Request) {
	if !s.ready(w) {
		return
	}
	var in refreshInput
	if r.Body != nil {
		_ = json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&in)
	}
	if in.RefreshToken != "" {
		_, _ = s.pool.Exec(r.Context(),
			`UPDATE refresh_tokens SET revoked_at = now() WHERE token_hash = $1`,
			HashRefreshToken(in.RefreshToken))
	}
	writeJSON(w, http.StatusOK, map[string]any{"signedOut": true})
}

// --- Profile ---------------------------------------------------------------

// Me returns the signed-in student's own record — the one endpoint that
// returns a real name, and only to its owner (§7).
func (s *Service) Me(w http.ResponseWriter, r *http.Request) {
	userID, ok := userIDFromContext(r.Context())
	if !ok {
		writeErr(w, http.StatusUnauthorized, "invalid_token", "Sign in to continue.")
		return
	}
	user, err := scanUser(s.pool.QueryRow(r.Context(), userSelect, userID))
	if err != nil {
		writeErr(w, http.StatusUnauthorized, "invalid_token", "Your session has expired — please sign in again.")
		return
	}
	writeJSON(w, http.StatusOK, user.response())
}

type updateMeInput struct {
	Name            *string `json:"name"`
	Username        *string `json:"username"`
	ProgrammeSlug   *string `json:"programmeSlug"`
	Level           *int    `json:"level"`
	CurrentPassword *string `json:"currentPassword"`
	NewPassword     *string `json:"newPassword"`
}

// UpdateMe changes profile fields (§6.3). Username changes are once per 30
// days (username_changed_at); password changes need the current password.
func (s *Service) UpdateMe(w http.ResponseWriter, r *http.Request) {
	userID, ok := userIDFromContext(r.Context())
	if !ok {
		writeErr(w, http.StatusUnauthorized, "invalid_token", "Sign in to continue.")
		return
	}
	var in updateMeInput
	if !decodeJSON(w, r, &in) {
		return
	}
	ctx := r.Context()

	// Load the current record — needed for the cooldown and the password check.
	var current userRow
	var passwordHash string
	err := s.pool.QueryRow(ctx,
		`SELECT u.id, u.name, u.username, u.email, p.slug, u.level, u.xp,
		        u.username_changed_at, u.password_hash
		   FROM users u
		   JOIN programmes p ON p.id = u.programme_id
		  WHERE u.id = $1 AND u.deleted_at IS NULL`, userID).
		Scan(&current.ID, &current.Name, &current.Username, &current.Email,
			&current.ProgrammeSlug, &current.Level, &current.XP,
			&current.UsernameChangedAt, &passwordHash)
	if err != nil {
		writeErr(w, http.StatusUnauthorized, "invalid_token", "Your session has expired — please sign in again.")
		return
	}

	sets := []string{}
	args := []any{}
	add := func(clause string, value any) {
		args = append(args, value)
		sets = append(sets, fmt.Sprintf(clause, len(args)))
	}

	if in.Name != nil {
		name := strings.TrimSpace(*in.Name)
		if err := ValidateName(name); err != nil {
			writeErr(w, http.StatusBadRequest, "invalid_name", err.Error())
			return
		}
		add("name = $%d", name)
	}
	if in.Username != nil {
		username := strings.TrimSpace(*in.Username)
		if err := ValidateUsername(username); err != nil {
			writeErr(w, http.StatusBadRequest, "invalid_username", err.Error())
			return
		}
		if username != current.Username {
			if current.UsernameChangedAt != nil {
				next := current.UsernameChangedAt.AddDate(0, 0, UsernameChangeCooldownDays)
				if days := int(time.Until(next).Hours() / 24); time.Now().Before(next) {
					if days < 1 {
						days = 1
					}
					writeErr(w, http.StatusConflict, "username_change_too_soon",
						fmt.Sprintf("You can change your username again in %d day(s) — once per 30 days.", days))
					return
				}
			}
			add("username = $%d", username)
			add("username_lower = $%d", strings.ToLower(username))
			sets = append(sets, "username_changed_at = now()")
		}
	}
	var programmeID string
	if in.ProgrammeSlug != nil {
		err := s.pool.QueryRow(ctx,
			`SELECT id FROM programmes WHERE slug = $1`, *in.ProgrammeSlug).Scan(&programmeID)
		if err != nil {
			writeErr(w, http.StatusBadRequest, "invalid_programme", "That programme does not exist.")
			return
		}
		add("programme_id = $%d", programmeID)
	}
	if in.Level != nil {
		if err := ValidateLevel(*in.Level); err != nil {
			writeErr(w, http.StatusBadRequest, "invalid_level", err.Error())
			return
		}
		add("level = $%d", *in.Level)
	}
	if in.CurrentPassword != nil || in.NewPassword != nil {
		if in.CurrentPassword == nil || in.NewPassword == nil {
			writeErr(w, http.StatusBadRequest, "invalid_password", "To change your password, enter your current password and a new one.")
			return
		}
		if !CheckPassword(*in.CurrentPassword, passwordHash) {
			writeErr(w, http.StatusUnauthorized, "invalid_credentials", "Your current password is incorrect.")
			return
		}
		if err := ValidatePassword(*in.NewPassword); err != nil {
			writeErr(w, http.StatusBadRequest, "invalid_password", err.Error())
			return
		}
		hash, err := HashPassword(*in.NewPassword)
		if err != nil {
			writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
			return
		}
		add("password_hash = $%d", hash)
	}

	if len(sets) == 0 {
		writeJSON(w, http.StatusOK, current.response())
		return
	}
	args = append(args, userID)
	query := fmt.Sprintf("UPDATE users SET %s WHERE id = $%d AND deleted_at IS NULL",
		strings.Join(sets, ", "), len(args))
	if _, err := s.pool.Exec(ctx, query, args...); err != nil {
		var pgErr *pgconn.PgError
		if errors.As(err, &pgErr) && pgErr.Code == "23505" {
			writeErr(w, http.StatusConflict, "username_taken", "That username is already taken.")
			return
		}
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	updated, err := scanUser(s.pool.QueryRow(ctx, userSelect, userID))
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	writeJSON(w, http.StatusOK, updated.response())
}

type deleteMeInput struct {
	Password string `json:"password"`
	Username string `json:"username"`
}

// DeleteMe soft-deletes the account (§6.2): password + the username typed
// out. The email and username are held for 30 days, then freed by the
// hard-delete job — that job is not built yet. Refresh tokens are revoked.
func (s *Service) DeleteMe(w http.ResponseWriter, r *http.Request) {
	userID, ok := userIDFromContext(r.Context())
	if !ok {
		writeErr(w, http.StatusUnauthorized, "invalid_token", "Sign in to continue.")
		return
	}
	var in deleteMeInput
	if !decodeJSON(w, r, &in) {
		return
	}
	ctx := r.Context()
	var username, passwordHash string
	err := s.pool.QueryRow(ctx,
		`SELECT username, password_hash FROM users
		  WHERE id = $1 AND deleted_at IS NULL`, userID).Scan(&username, &passwordHash)
	if err != nil {
		writeErr(w, http.StatusUnauthorized, "invalid_token", "Your session has expired — please sign in again.")
		return
	}
	if strings.TrimSpace(in.Username) != username || !CheckPassword(in.Password, passwordHash) {
		writeErr(w, http.StatusUnauthorized, "invalid_credentials", "Password or username does not match — the account was not deleted.")
		return
	}
	if _, err := s.pool.Exec(ctx,
		`UPDATE users SET deleted_at = now() WHERE id = $1`, userID); err != nil {
		writeErr(w, http.StatusInternalServerError, "server_error", "Something went wrong — please try again.")
		return
	}
	_, _ = s.pool.Exec(ctx,
		`UPDATE refresh_tokens SET revoked_at = now() WHERE user_id = $1`, userID)
	writeJSON(w, http.StatusOK, map[string]any{"deleted": true})
}

// --- Password reset (not wired — needs an email sender) -------------------

// ForgotPassword is an honest 501: reset emails need an email sender,
// which does not exist yet. No email-sending code lives here.
func (s *Service) ForgotPassword(w http.ResponseWriter, r *http.Request) {
	writeErr(w, http.StatusNotImplemented, "not_wired",
		"Password reset by email is not wired yet — no email sender is configured.")
}

// ResetPassword is an honest 501, for the same reason as ForgotPassword.
func (s *Service) ResetPassword(w http.ResponseWriter, r *http.Request) {
	writeErr(w, http.StatusNotImplemented, "not_wired",
		"Password reset by email is not wired yet — no email sender is configured.")
}

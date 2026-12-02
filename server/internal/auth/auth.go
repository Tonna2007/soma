// Package auth — email + password sign-in, nothing else.
// Scaffolding (Phase 2): the rules are real (validation, hashing, token
// shapes), the handlers are not wired yet — they return an honest "not yet
// wired" error until the users table (migration 003) and the email sender
// land. No OTP, no SMS, no Termii, no shared test code — ever (§6, §9 #2).
package auth

import (
	"errors"
	"regexp"
	"strings"
	"unicode/utf8"

	"golang.org/x/crypto/bcrypt"
)

// User is the account record. Name is returned only on GET /me, to the
// owner — no other endpoint returns a real name (§7). The username is the
// only name ever displayed (§6.1).
type User struct {
	ID            string
	Name          string
	Username      string
	Email         string
	ProgrammeSlug string
	Level         int
	XP            int
	EmailVerified bool
}

// XPLevel is computed, never stored: xp_level = FLOOR(xp / 200) + 1 (§8.1).
func XPLevel(xp int) int {
	if xp < 0 {
		xp = 0
	}
	return xp/200 + 1
}

// XPToNextLevel returns how much XP remains to the next level.
func XPToNextLevel(xp int) int {
	if xp < 0 {
		xp = 0
	}
	return 200 - (xp % 200)
}

var usernameRe = regexp.MustCompile(`^[a-zA-Z][a-zA-Z0-9_]{2,29}$`)

// ValidateUsername enforces the §6.1 #2 rules: 3–30 characters, letters,
// numbers and underscore only, must start with a letter. Unique
// case-insensitively (enforced by username_lower in the database).
func ValidateUsername(username string) error {
	if !usernameRe.MatchString(username) {
		return errors.New("username must be 3–30 characters, letters, numbers, _ . - only")
	}
	return nil
}

var emailRe = regexp.MustCompile(`^[^@\s]+@[^@\s]+\.[^@\s]+$`)

// ValidateEmail checks the shape only — existence is never revealed (§7).
func ValidateEmail(email string) error {
	if !emailRe.MatchString(strings.ToLower(email)) {
		return errors.New("email address is not valid")
	}
	return nil
}

// ValidatePassword enforces the §6.1 minimum: 8+ characters.
func ValidatePassword(password string) error {
	if utf8.RuneCountInString(password) < 8 {
		return errors.New("password must be at least 8 characters")
	}
	return nil
}

// HashPassword hashes with bcrypt cost 12 (§9 #1). The hash is the only
// thing ever stored — a plain password never reaches the database.
func HashPassword(password string) (string, error) {
	hash, err := bcrypt.GenerateFromPassword([]byte(password), 12)
	if err != nil {
		return "", err
	}
	return string(hash), nil
}

// CheckPassword compares a password against its stored hash.
func CheckPassword(password, hash string) bool {
	return bcrypt.CompareHashAndPassword([]byte(hash), []byte(password)) == nil
}

// AccessTokenTTL is 15 minutes; refresh tokens last 30 days, are stored
// hashed, single-use, and rotate on every refresh (§9 #3).
const (
	AccessTokenTTLMinutes = 15
	RefreshTokenTTLDays   = 30
)

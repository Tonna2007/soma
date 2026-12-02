// Command api — the Soma Go API (Railway). Scaffolding (Phase 2).
//
// The server skeleton is real: stdlib net/http, CORS allowlist, security
// headers, the JSON error envelope from §7, and /health with a pool ping
// that answers in under 2s even when the database is cold. Every other
// endpoint in the §7 table is registered here as a stub that returns an
// honest 501 "not yet wired" error — never fake data, never a stack trace.
// Wiring order: migrations 001–005, then auth (003), then content (001–002),
// then attempts + progress (004), then admin + reports (005).
//
// Env vars (names only — never values, never in Git):
//
//	PORT            — listen port (Railway sets this; default 8080)
//	DATABASE_URL    — Neon pooled connection string, sslmode=require
//	JWT_SECRET      — signs access tokens (HS256, iss=soma, aud=soma-web)
//	CORS_ORIGINS    — comma-separated allowlist, e.g. the Vercel domain.
//	                  Production: never "*". Dev: http://localhost:3000 only.
//	EMAIL_API_KEY   — email sender key (password reset emails ONLY — not
//	                  wired yet; verification emails never exist, identity
//	                  verification is dormant per Tonna, 2 Dec 2026)
//	EMAIL_FROM      — sender address for password reset emails (not wired yet)
//
// DEV_OTP must never exist here or in any env file (§9 #2). OTP is ignored.
package main

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"

	"soma/internal/auth"
	"soma/internal/db"
)

type apiError struct {
	Error string `json:"error"`
	Code  string `json:"code"`
}

// notWired is the honest stub response: 501, plain words, stable code.
func notWired(w http.ResponseWriter) {
	writeJSON(w, http.StatusNotImplemented, apiError{
		Error: "This endpoint is not wired yet — the Soma API is still being built.",
		Code:  "not_wired",
	})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

// securityHeaders applies §9 #8 (Go side; Vercel applies its own).
func securityHeaders(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Strict-Transport-Security", "max-age=63072000; includeSubDomains")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("Referrer-Policy", "no-referrer")
		next.ServeHTTP(w, r)
	})
}

// cors enforces the §9 #4 allowlist: only origins in CORS_ORIGINS, never "*".
func cors(allowed []string, next http.Handler) http.Handler {
	allow := map[string]bool{}
	for _, o := range allowed {
		if o = strings.TrimSpace(o); o != "" {
			allow[o] = true
		}
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		if origin != "" && allow[origin] {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Access-Control-Allow-Headers", "Authorization, Content-Type")
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS")
			w.Header().Set("Vary", "Origin")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	allowedOrigins := strings.Split(os.Getenv("CORS_ORIGINS"), ",")

	// The pool is opened only when DATABASE_URL is set. Without it the
	// server still starts so /health can answer honestly (503, plain
	// words) instead of crashing — a slow first load never looks like a
	// failure (§9 #14).
	var pool *pgxpool.Pool
	if url := os.Getenv("DATABASE_URL"); url != "" {
		p, err := db.Connect(context.Background(), url)
		if err != nil {
			log.Printf("database: %v (continuing without a pool)", err)
		} else {
			pool = p
			defer p.Close()
		}
	}

	mux := http.NewServeMux()

	// GET /health — must answer in under 2s even when the database is
	// cold: ping the pool with a timeout, never hang (§7).
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed", Code: "method_not_allowed"})
			return
		}
		if pool == nil {
			writeJSON(w, http.StatusServiceUnavailable, apiError{Error: "Database is not configured yet", Code: "db_not_configured"})
			return
		}
		if err := db.Ping(r.Context(), pool); err != nil {
			writeJSON(w, http.StatusServiceUnavailable, apiError{Error: "Database is not answering yet — please wait and try again", Code: "db_unavailable"})
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "service": "soma-api", "store": "postgres"})
	})

	// §7 endpoints — stubs until wired. Auth on every 🔒 endpoint is
	// enforced here when the auth package lands; until then the stub
	// answers 501 before any auth check, so no unauthenticated caller can
	// mistake a stub for a working endpoint.
	stub := func(pattern string) {
		mux.HandleFunc(pattern, func(w http.ResponseWriter, r *http.Request) {
			notWired(w)
		})
	}
	// Auth — WIRED in slice 5 (handlers in internal/auth): sign-up and
	// sign-in are email + password, straight in, no confirmation. The
	// handlers need DATABASE_URL + JWT_SECRET; without them they answer
	// 503 honestly. They are written but untested against a live database
	// — no live credentials exist in this session (see server/README.md).
	authSvc := auth.New(pool, os.Getenv("JWT_SECRET"))
	mux.HandleFunc("POST /auth/signup", authSvc.Signup)
	mux.HandleFunc("POST /auth/login", authSvc.Login)
	mux.HandleFunc("POST /auth/refresh", authSvc.Refresh)
	mux.HandleFunc("POST /auth/logout", authSvc.Logout)
	mux.HandleFunc("POST /auth/forgot-password", authSvc.ForgotPassword)
	mux.HandleFunc("POST /auth/reset-password", authSvc.ResetPassword)
	// verify-email / resend-verification: DROPPED permanently, never built
	// (identity verification is dormant per Tonna, 2 Dec 2026). The stubs
	// stay so a stray client gets an honest 501, not a 404.
	stub("POST /auth/verify-email")
	stub("POST /auth/resend-verification")
	// Profile + progress (auth enforced by the handlers)
	mux.HandleFunc("GET /me", authSvc.RequireAuth(authSvc.Me))
	mux.HandleFunc("PATCH /me", authSvc.RequireAuth(authSvc.UpdateMe))
	mux.HandleFunc("DELETE /me", authSvc.RequireAuth(authSvc.DeleteMe))
	stub("GET /me/progress")
	stub("GET /me/revenge")
	stub("POST /me/revenge/{questionId}/clear")
	// Content
	stub("GET /programmes")
	stub("GET /programmes/{slug}")
	stub("GET /programmes/{slug}/levels/{level}/semesters/{semester}/courses")
	stub("GET /courses/{slug}")
	stub("GET /courses/{slug}/questions")
	stub("GET /courses/{slug}/flashcards")
	stub("GET /courses/{slug}/notes")
	stub("POST /courses/{slug}/report")
	stub("GET /search")
	// Attempts
	stub("POST /attempts")
	stub("POST /attempts/{id}/answers")
	stub("POST /attempts/{id}/finish")
	// Submissions + admin
	stub("POST /submissions")
	stub("GET /admin/")
	stub("POST /admin/")

	handler := securityHeaders(cors(allowedOrigins, mux))
	srv := &http.Server{
		Addr:         ":" + port,
		Handler:      handler,
		ReadTimeout:  10 * time.Second,
		WriteTimeout: 60 * time.Second, // cold-start wake can take ~40s (§9 #14)
	}
	log.Printf("soma-api listening on :%s", port)
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("server: %v", err)
	}
}

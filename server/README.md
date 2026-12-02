# Soma — Go API

**Soma — the sum of what campus knows.** The Go API for the Soma monorepo
(`server/`). It deploys to Railway. The Next.js front end (`web/`, Vercel)
calls it through `web/src/lib/api.ts` only, and the Postgres database (Neon)
holds the content.

## Status — scaffolding (Phase 2)

This is a skeleton, not a working API yet. What is real:

- The server boots, serves `GET /health` with a pool ping that answers in
  under 2s even when the database is cold, and applies the CORS allowlist
  and security headers from §9.
- The full §7 endpoint table is registered — every route exists, and every
  route that is not wired yet answers `501 { "error": "...not wired yet",
  "code": "not_wired" }`. No endpoint returns fake data.
- `internal/auth` holds the real validation and hashing rules (bcrypt cost
  12, username 3–30 chars, XP level = FLOOR(xp / 200) + 1) and the shape of
  the account record. `internal/db` opens the real pgx pool.
- The SQL migrations in `db/migrations/` (001–005) are the tables from §8.1.

What is NOT wired yet, in order:

1. Run migrations 001–005 against Neon (as the `soma_migrate` role, never
   as the API role and never as the owner role).
2. Seed migrations 006–007 (programme + launch bank) — the seed script
   (`server/cmd/seed/main.go`) does not exist yet; it is a one-off, run once,
   reviewed, and deleted from the deploy. It is not a runtime endpoint.
3. Wire auth: sign-up / login / refresh / logout / verify-email /
   resend-verification / forgot-password / reset-password, with the
   verification and reset emails (24h verify token, 1h reset token, both
   single-use, hashed in `email_tokens`).
4. Wire content: programmes, courses, questions (never return
   `correct_index`, `accepted_answers` or an explanation for an unfinished
   attempt — §9 #6), flashcards, notes, search.
5. Wire attempts + progress: server-owned attempts, per-answer responses
   (Study only), finish scoring (the only place XP is awarded), Revenge.
6. Wire admin + reports + submissions, with the audit log.
7. Rate limits (§9 #5), then delete the web's temporary fallback
   (`web/src/lib/data.ts`, `banks.ts`, `flashcards-data.ts`, `guide-data.ts`,
   `papers-data.ts`) and switch `web/src/lib/api.ts` to `fetch()`.

## Stack (locked — do not mix in another)

| Layer | Technology |
| --- | --- |
| Language | Go 1.23, standard library `net/http` + `pgx` |
| Database | PostgreSQL on Neon Free (`neondb`), pooled host, `sslmode=require` |
| Auth | Email + password only. bcrypt cost 12. Access token 15 min (JWT, HS256, `iss=soma`, `aud=soma-web`); refresh token 30 days, hashed, single-use, rotating. No OTP, no SMS, no Termii. |

## How to run

```bash
cd server
go mod tidy          # uses the module cache; no network needed for pgx + x/crypto
go vet ./...         # must pass
go build ./...       # must pass
go run ./cmd/api     # listens on :8080 (or $PORT)
```

Health check (no database configured yet — expect a plain 503):

```bash
curl -s http://localhost:8080/health
# {"error":"Database is not configured yet","code":"db_not_configured"}
```

## Env vars (names only — never values, never in Git)

| Name | What it is |
| --- | --- |
| `PORT` | Listen port (Railway sets it; default 8080) |
| `DATABASE_URL` | Neon pooled connection string, `sslmode=require`. The API connects as the `soma_app` role — never as the owner role. |
| `JWT_SECRET` | Signs access tokens (HS256). |
| `CORS_ORIGINS` | Comma-separated allowlist, e.g. the Vercel domain. Production: never `*`. Dev: `http://localhost:3000` only. |
| `EMAIL_API_KEY` | Email sender key (verification + reset emails). |
| `EMAIL_FROM` | Sender address for verification + reset emails. |

**`DEV_OTP` must never exist** — not here, not in any env file, not in
Railway. The development test code is not sign-in and must never ship
(§9 #2). OTP is ignored; if it ever comes, it is via email, never SMS.

## Rules this skeleton already enforces

- Plain course names only. No course codes, no lecturer names, no source
  material named (A5).
- Errors are `{ "error": "<plain words>", "code": "<stable code>" }` — never
  a stack trace, never a database error, never a raw Go error (§7).
- Every list endpoint will paginate (`?page=&perPage=`, max 100). No
  endpoint returns the whole product (§7).
- Server-side validation always, even if the browser already validated.
  Unknown fields rejected. Absurd values rejected (§7).

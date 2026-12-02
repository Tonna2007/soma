-- 003_create_users.sql — users, refresh tokens, email tokens, flashcard state.
-- SOMA-BUILD-INSTRUCTIONS.md §8.1.
-- password_hash is an argon2id / bcrypt hash — NEVER a plain password.
-- The real name is NEVER displayed (§6.1); only the username is.
-- XP level is computed, never stored: FLOOR(xp / 200) + 1.

CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,                 -- real name — NEVER displayed (§6.1)
  username        TEXT NOT NULL UNIQUE,          -- display name
  username_lower  TEXT NOT NULL UNIQUE,          -- store lower(username); unique on the lower form
  email           TEXT NOT NULL UNIQUE,
  email_lower     TEXT NOT NULL UNIQUE,          -- store lower(email); unique on the lower form
  password_hash   TEXT NOT NULL,                 -- argon2id / bcrypt hash — NEVER a plain password
  programme_id    UUID NOT NULL REFERENCES programmes(id),
  level           INT NOT NULL CHECK (level IN (100, 200, 300, 400)),
  xp              INT NOT NULL DEFAULT 0 CHECK (xp >= 0),
  email_verified  BOOLEAN NOT NULL DEFAULT FALSE,
  username_changed_at TIMESTAMPTZ,              -- enforces the 30-day username rule (§6.3)
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at      TIMESTAMPTZ                   -- soft-delete marker; hard-delete after 30 days (§6.2)
);

CREATE INDEX idx_users_programme ON users(programme_id);

CREATE TABLE refresh_tokens (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,                      -- hash the token; never store it plain
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_refresh_user ON refresh_tokens(user_id);

CREATE TABLE email_tokens (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL CHECK (kind IN ('verify','reset')),
  token_hash TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at    TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE flashcard_state (
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  flashcard_id UUID NOT NULL REFERENCES flashcards(id) ON DELETE CASCADE,
  state        TEXT NOT NULL CHECK (state IN ('learning','known')),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, flashcard_id)
);

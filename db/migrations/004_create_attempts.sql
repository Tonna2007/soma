-- 004_create_attempts.sql — attempts and attempt answers.
-- SOMA-BUILD-INSTRUCTIONS.md §8.1.
-- The primary key (attempt_id, question_id) is the double-XP guard: one
-- answer per attempt+question. A second submit returns the first result,
-- XP is awarded once (§9 #7). Finishing is idempotent on attemptId (§7).

CREATE TABLE attempts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id   UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  mode        TEXT NOT NULL CHECK (mode IN ('study','test','flashcards','guide')),
  status      TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress','finished','abandoned')),
  score       INT,
  total       INT NOT NULL,
  accuracy    NUMERIC(5,2),
  time_seconds INT,
  max_combo   INT NOT NULL DEFAULT 0,
  xp_earned   INT NOT NULL DEFAULT 0,
  started_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ
);

CREATE INDEX idx_attempts_user_course ON attempts(user_id, course_id);

CREATE TABLE attempt_answers (
  attempt_id  UUID NOT NULL REFERENCES attempts(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  given_answer TEXT NOT NULL,
  is_correct  BOOLEAN NOT NULL,
  answered_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (attempt_id, question_id)          -- one answer per attempt+question: no double XP
);

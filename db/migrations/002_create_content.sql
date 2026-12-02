-- 002_create_content.sql — questions, flashcards, notes.
-- SOMA-BUILD-INSTRUCTIONS.md §8.1.
-- correct_index / accepted_answers are SERVER ONLY: they are never sent
-- to a browser before the attempt finishes (§9 #6).
-- verify_ref is an INTERNAL verification reference — NEVER displayed (A5).

CREATE TABLE questions (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id        UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  deck_id          UUID REFERENCES decks(id) ON DELETE SET NULL,
  topic            TEXT NOT NULL DEFAULT 'core',
  qtype            TEXT NOT NULL CHECK (qtype IN ('mcq','typed')),
  prompt           TEXT NOT NULL,
  options          JSONB,                       -- MCQ only: array of option strings
  correct_index    INT,                         -- MCQ only — SERVER ONLY, never sent before finish
  accepted_answers JSONB,                       -- typed only: array of accepted strings (lower-cased)
  sample_answer    TEXT,                        -- typed only: the answer shown in review
  explanation      TEXT,                        -- verified explanation only; NULL = show answer only
  verify_ref       TEXT,                        -- INTERNAL verification reference — NEVER displayed
  position         INT NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_questions_course ON questions(course_id);

CREATE TABLE flashcards (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  deck_id   UUID REFERENCES decks(id) ON DELETE SET NULL,
  front     TEXT NOT NULL,
  back      TEXT NOT NULL,
  position  INT NOT NULL DEFAULT 0
);

CREATE INDEX idx_flashcards_course ON flashcards(course_id);

CREATE TABLE notes (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  deck_id   UUID REFERENCES decks(id) ON DELETE SET NULL,
  title     TEXT NOT NULL,
  body      TEXT NOT NULL,                       -- verified facts only
  position  INT NOT NULL DEFAULT 0
);

CREATE INDEX idx_notes_course ON notes(course_id);

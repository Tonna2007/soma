-- 001_create_core.sql — programmes, levels, semesters, courses, decks.
-- SOMA-BUILD-INSTRUCTIONS.md §8.1. Applied in order, never edited after
-- it has run on the shared database. A mistake is fixed by a new
-- migration, never by editing this file.
-- Roles: run as soma_migrate. The API (soma_app) never runs migrations.

CREATE TABLE programmes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT NOT NULL UNIQUE,              -- 'pharmacy' — URL-safe, never changes
  name        TEXT NOT NULL,                     -- 'Pharmacy'
  institution TEXT NOT NULL,                     -- 'KAAF'
  degree      TEXT NOT NULL,                     -- 'PharmD'
  description TEXT NOT NULL DEFAULT '',
  is_live     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE levels (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  programme_id UUID NOT NULL REFERENCES programmes(id) ON DELETE CASCADE,
  level        INT NOT NULL CHECK (level IN (100, 200, 300, 400)),
  UNIQUE (programme_id, level)
);

CREATE TABLE semesters (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level_id   UUID NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
  semester   INT NOT NULL CHECK (semester IN (1, 2)),
  is_flagship BOOLEAN NOT NULL DEFAULT FALSE,    -- Level 200 Sem 2 = TRUE
  UNIQUE (level_id, semester)
);

CREATE TABLE courses (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  semester_id UUID NOT NULL REFERENCES semesters(id) ON DELETE CASCADE,
  slug        TEXT NOT NULL UNIQUE,              -- 'basic-pharmacognosy' — URL-safe, plain name
  name        TEXT NOT NULL,                     -- 'Basic Pharmacognosy' — PLAIN NAME ONLY, no code
  description TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','unpublished')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  published_at TIMESTAMPTZ
);

CREATE INDEX idx_courses_semester ON courses(semester_id);
CREATE INDEX idx_courses_status ON courses(status);

CREATE TABLE decks (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  name      TEXT NOT NULL,                       -- e.g. 'Anatomy & Microscopy'
  position  INT NOT NULL DEFAULT 0,
  UNIQUE (course_id, name)
);

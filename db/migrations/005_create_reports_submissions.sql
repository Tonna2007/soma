-- 005_create_reports_submissions.sql — error reports, content submissions,
-- past papers.
-- SOMA-BUILD-INSTRUCTIONS.md §8.1 and §4.5.
-- Past papers are stored here, NEVER in the questions table: they are
-- fixed, exam-style papers, kept apart from the shuffled practice bank.
-- section_a_json / section_b_json hold the paper's fixed structure
-- (MCQs with options + correct index, written questions with model
-- answers, marks and time as stated on the paper).

CREATE TABLE error_reports (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES users(id) ON DELETE SET NULL,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  message     TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','fixed','rejected')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE content_submissions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id   UUID REFERENCES courses(id) ON DELETE SET NULL,
  request_text TEXT NOT NULL,
  file_url    TEXT,
  status      TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','checking','accepted','rejected')),
  outcome     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE past_papers (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id    UUID REFERENCES courses(id) ON DELETE SET NULL,
  title        TEXT NOT NULL,                    -- e.g. 'Mid-Semester Paper'
  marks        INT NOT NULL,                     -- total marks as stated on the paper
  time_minutes INT NOT NULL,                     -- time as stated on the paper
  section_a_json JSONB NOT NULL,                -- fixed Section A: MCQs (options + correct index)
  section_b_json JSONB NOT NULL,                -- fixed Section B: written questions + model answers
  status       TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','unpublished')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_past_papers_course ON past_papers(course_id);
CREATE INDEX idx_past_papers_status ON past_papers(status);

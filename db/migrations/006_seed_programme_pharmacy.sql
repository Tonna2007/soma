-- 006_seed_programme_pharmacy.sql — one programme, its levels and semesters.
-- SOMA-BUILD-INSTRUCTIONS.md §8.2. Run as soma_migrate, after 001–005,
-- never edited after it has run on the shared database.
--
-- Pharmacy (PharmD, KAAF), slug 'pharmacy'. Levels 100 / 200 / 300 / 400.
-- Semesters 1 and 2 under each level. Level 200 Semester 2 is the flagship
-- space (is_flagship = TRUE) — open and awaiting courses.
-- Idempotent: re-running changes nothing (ON CONFLICT DO NOTHING / DO UPDATE).

BEGIN;

INSERT INTO programmes (slug, name, institution, degree, description, is_live)
VALUES (
  'pharmacy',
  'Pharmacy',
  'KAAF',
  'PharmD',
  'Pharmacy practice, built course by course. Pick your level and semester, then practise real question banks.',
  TRUE
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO levels (programme_id, level)
SELECT p.id, l.level
FROM programmes p
CROSS JOIN (VALUES (100), (200), (300), (400)) AS l(level)
WHERE p.slug = 'pharmacy'
ON CONFLICT (programme_id, level) DO NOTHING;

INSERT INTO semesters (level_id, semester, is_flagship)
SELECT lv.id, s.semester, (lv.level = 200 AND s.semester = 2)
FROM levels lv
JOIN programmes p ON p.id = lv.programme_id
CROSS JOIN (VALUES (1), (2)) AS s(semester)
WHERE p.slug = 'pharmacy'
ON CONFLICT (level_id, semester)
DO UPDATE SET is_flagship = EXCLUDED.is_flagship;

COMMIT;

-- Counts check (run after 006 + 007):
--   SELECT COUNT(*) FROM programmes;    -- 1
--   SELECT COUNT(*) FROM levels;        -- 4
--   SELECT COUNT(*) FROM semesters;     -- 8
--   SELECT level, semester, is_flagship FROM semesters s
--     JOIN levels l ON l.id = s.level_id ORDER BY level, semester;
--   -- exactly one row is_flagship = TRUE: Level 200, Semester 2.

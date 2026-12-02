// Generates db/migrations/007_seed_level200_sem1.sql from the local working
// bank — src/lib/banks.ts (449 questions) + src/lib/flashcards-data.ts
// (267 flashcards) + the structure in src/lib/data.ts. Do NOT edit the
// generated file by hand; change the bank and re-run this script.
//
// Run from web/ (same compile pattern as scripts/check-quiz.ts):
//   npx tsc src/lib/banks.ts src/lib/flashcards-data.ts src/lib/data.ts \
//     scripts/gen-seed-007.ts --outDir /tmp/seed007 --module commonjs \
//     --target es2022 --esModuleInterop --skipLibCheck \
//     && node /tmp/seed007/scripts/gen-seed-007.js
//
// What it seeds (Bank B, the working bank — OPEN-LaunchBank is still open
// with Tonna; Bank A is the instructions' default, but its data is not
// available locally, so this seed is Bank B and says so):
//   - The 9 Level 200 Semester 1 courses, status 'draft' until each bank
//     passes the verification gate (§12, Phase 2).
//   - 449 questions across the 8 courses that have a client bank.
//   - Basic Pharmacognosy: course row only (0 questions in this seed) — its
//     24 questions live on the Study backend and are migrated when the
//     backend lands. Its 3 named decks are seeded.
//   - 267 flashcards across the 8 courses.
//   - Notes (study guides) are NOT seeded here: the guide lives in
//     src/lib/guide-data.ts and ships with the bank swap / Phase 2 content
//     work. The notes counts check stays open until then.
// verify_ref records which bank each row came from ('bank-b:<id>').
// Run once — re-running duplicates questions (there is no unique key on
// question rows). Do NOT run migrations anywhere from this session: no live
// database credentials exist here and none may be invented.
import * as fs from "fs";
import * as path from "path";
import { BANK } from "../src/lib/banks";
import { FLASHCARDS } from "../src/lib/flashcards-data";
import { PROGRAMMES } from "../src/lib/data";
import { normaliseTyped } from "../src/lib/quiz";

const EXPECTED_QUESTIONS: Record<string, number> = {
  "health-education-and-promotion": 127,
  "organic-chemistry": 106,
  "medical-psychology": 98,
  "biochemistry-2": 35,
  "professional-development": 25,
  "human-physiology": 22,
  "information-technology": 20,
  "communication-skills": 16,
};

const EXPECTED_FLASHCARDS: Record<string, number> = {
  "health-education-and-promotion": 46,
  "organic-chemistry": 37,
  "medical-psychology": 59,
  "biochemistry-2": 25,
  "professional-development": 25,
  "human-physiology": 25,
  "information-technology": 25,
  "communication-skills": 25,
};

let failures = 0;
let newlineReplacements = 0;

function fail(message: string): void {
  failures++;
  console.log(`  FAIL ${message}`);
}

function ok(message: string): void {
  console.log(`  ok   ${message}`);
}

/** Escape a value for a SQL string literal. Newlines/tabs become spaces (a
 *  row is one line in the file); single quotes are doubled. */
function sqlStr(value: string): string {
  if (value.includes("\0")) throw new Error("NUL byte in bank data — cannot seed to Postgres text");
  const cleaned = value.replace(/[\r\n\t]+/g, (m) => {
    newlineReplacements++;
    return m.includes("\n") || m.includes("\r") ? " " : " ";
  });
  return `'${cleaned.replace(/'/g, "''")}'`;
}

function sqlJson(value: unknown): string {
  return `${sqlStr(JSON.stringify(value))}::jsonb`;
}

function sqlTextOrNull(value: string | undefined): string {
  return value === undefined || value.trim() === "" ? "NULL" : sqlStr(value);
}

// --- Assertions on the source data (fail loudly, write nothing) --------------
console.log("bank checks");
if (BANK.length !== 449) fail(`BANK.length = ${BANK.length}, expected 449`);
else ok("449 questions");
if (FLASHCARDS.length !== 267) fail(`FLASHCARDS.length = ${FLASHCARDS.length}, expected 267`);
else ok("267 flashcards");

const byCourse = new Map<string, typeof BANK>();
for (const q of BANK) {
  const list = byCourse.get(q.course) ?? [];
  list.push(q);
  byCourse.set(q.course, list);
}
for (const [slug, n] of Object.entries(EXPECTED_QUESTIONS)) {
  const got = byCourse.get(slug)?.length ?? 0;
  if (got !== n) fail(`${slug} questions = ${got}, expected ${n}`);
  else ok(`${slug} = ${n} questions`);
}
if (byCourse.has("basic-pharmacognosy")) {
  fail("basic-pharmacognosy must have no client bank (its 24 live on the backend)");
} else {
  ok("basic-pharmacognosy has no client bank (backend-sourced)");
}

const fcByCourse = new Map<string, number>();
for (const f of FLASHCARDS) fcByCourse.set(f.course, (fcByCourse.get(f.course) ?? 0) + 1);
for (const [slug, n] of Object.entries(EXPECTED_FLASHCARDS)) {
  const got = fcByCourse.get(slug) ?? 0;
  if (got !== n) fail(`${slug} flashcards = ${got}, expected ${n}`);
  else ok(`${slug} = ${n} flashcards`);
}

let emptyWhy = 0;
for (const q of BANK) {
  if (q.type === "obj") {
    if (!q.opts || q.opts.length !== 4 || q.opts.some((o) => typeof o !== "string" || o.trim() === "")) {
      fail(`${q.id}: obj needs exactly 4 non-empty options`);
    }
    if (q.ans === undefined || q.ans < 0 || q.ans > 3) fail(`${q.id}: ans must be 0–3`);
  } else {
    if (!q.answer || q.answer.trim() === "") fail(`${q.id}: sub needs an answer`);
  }
  if (!q.why || q.why.trim() === "") emptyWhy++;
}
if (emptyWhy > 0) console.log(`  note ${emptyWhy} question(s) have no explanation — seeded as NULL (show answer only)`);

if (failures > 0) {
  console.log(`${failures} check(s) FAILED — no file written`);
  process.exit(1);
}

// --- Build the SQL ------------------------------------------------------------
const programme = PROGRAMMES[0];
const level200 = programme.levels.find((l) => l.level === 200)!;
const semester1 = level200.semesters.find((s) => s.semester === 1)!;
const courses = semester1.courses;

const semSelect =
  "(SELECT s.id FROM semesters s JOIN levels lv ON lv.id = s.level_id JOIN programmes p ON p.id = lv.programme_id WHERE p.slug = 'pharmacy' AND lv.level = 200 AND s.semester = 1)";

const lines: string[] = [];
lines.push(`-- 007_seed_level200_sem1.sql — Level 200 Semester 1, working bank (Bank B).`);
lines.push(`-- SOMA-BUILD-INSTRUCTIONS.md §8.2. Run as soma_migrate, after 001–006,`);
lines.push(`-- never edited after it has run on the shared database.`);
lines.push(`--`);
lines.push(`-- GENERATED — do not edit by hand. Run web/scripts/gen-seed-007.ts.`);
lines.push(`-- Source: web/src/lib/banks.ts (449 questions) +`);
lines.push(`-- web/src/lib/flashcards-data.ts (267 flashcards) + web/src/lib/data.ts.`);
lines.push(`-- Bank B is the WORKING bank. OPEN-LaunchBank is still open with Tonna;`);
lines.push(`-- Bank A (ia-pratice, 2,204 questions) is the instructions' default, but`);
lines.push(`-- its data is not available locally — when Tonna picks Bank A, this seed`);
lines.push(`-- is replaced by the Bank A seed and nothing else changes.`);
lines.push(`-- verify_ref records which bank each row came from ('bank-b:<id>').`);
lines.push(`--`);
lines.push(`-- All 9 courses are status 'draft' until each bank passes the verification`);
lines.push(`-- gate (§12, Phase 2). Until verified, a course stays draft and its counts`);
lines.push(`-- do not appear on any public page.`);
lines.push(`-- Basic Pharmacognosy: course row only, 0 questions in this seed — its 24`);
lines.push(`-- questions live on the Study backend and are migrated when the backend`);
lines.push(`-- lands. Its 3 named decks ARE seeded below.`);
lines.push(`-- Notes (study guides) are NOT seeded here — the guide lives in`);
lines.push(`-- web/src/lib/guide-data.ts and ships with the bank swap / Phase 2.`);
lines.push(`--`);
lines.push(`-- RUN ONCE. Re-running duplicates questions (no unique key on question`);
lines.push(`-- rows). Do NOT run migrations anywhere from this session: no live`);
lines.push(`-- database credentials exist here and none may be invented.`);
lines.push(``);
lines.push(`BEGIN;`);
lines.push(``);

// Courses
lines.push(`-- Courses: 9 rows, all 'draft'.`);
lines.push(`INSERT INTO courses (semester_id, slug, name, description, status) VALUES`);
lines.push(
  courses
    .map(
      (c) =>
        `  (${semSelect}, ${sqlStr(c.slug)}, ${sqlStr(c.name)}, ${sqlStr(c.description)}, 'draft')`,
    )
    .join(",\n"),
);
lines.push(`ON CONFLICT (slug) DO NOTHING;`);
lines.push(``);

// Basic Pharmacognosy decks (named in the structure)
const pharm = courses.find((c) => c.slug === "basic-pharmacognosy")!;
lines.push(`-- Decks for Basic Pharmacognosy (named in the structure).`);
lines.push(`INSERT INTO decks (course_id, name, position) VALUES`);
lines.push(
  pharm.decks
    .map(
      (deck, i) =>
        `  ((SELECT id FROM courses WHERE slug = 'basic-pharmacognosy'), ${sqlStr(deck)}, ${i})`,
    )
    .join(",\n"),
);
lines.push(`ON CONFLICT (course_id, name) DO NOTHING;`);
lines.push(``);

// Questions, one INSERT per course
for (const course of courses) {
  const questions = byCourse.get(course.slug) ?? [];
  if (questions.length === 0) {
    lines.push(`-- ${course.name}: 0 questions in this seed (backend-sourced).`);
    lines.push(``);
    continue;
  }
  lines.push(`-- ${course.name}: ${questions.length} questions.`);
  lines.push(
    `INSERT INTO questions (course_id, topic, qtype, prompt, options, correct_index, accepted_answers, sample_answer, explanation, verify_ref, position) VALUES`,
  );
  const rows = questions.map((q, i) => {
    const courseSelect = `(SELECT id FROM courses WHERE slug = ${sqlStr(course.slug)})`;
    if (q.type === "obj") {
      return `  (${courseSelect}, ${sqlStr(q.topic)}, 'mcq', ${sqlStr(q.q)}, ${sqlJson(q.opts)}, ${q.ans}, NULL, NULL, ${sqlTextOrNull(q.why)}, ${sqlStr(`bank-b:${q.id}`)}, ${i})`;
    }
    return `  (${courseSelect}, ${sqlStr(q.topic)}, 'typed', ${sqlStr(q.q)}, NULL, NULL, ${sqlJson([normaliseTyped(q.answer ?? "")])}, ${sqlStr(q.answer ?? "")}, ${sqlTextOrNull(q.why)}, ${sqlStr(`bank-b:${q.id}`)}, ${i})`;
  });
  lines.push(rows.join(",\n"));
  lines.push(`;`);
  lines.push(``);
}

// Flashcards, one INSERT per course
for (const course of courses) {
  const cards = FLASHCARDS.filter((f) => f.course === course.slug);
  if (cards.length === 0) {
    lines.push(`-- ${course.name}: 0 flashcards in this seed.`);
    lines.push(``);
    continue;
  }
  lines.push(`-- ${course.name}: ${cards.length} flashcards.`);
  lines.push(`INSERT INTO flashcards (course_id, front, back, position) VALUES`);
  const rows = cards.map((f, i) => {
    const courseSelect = `(SELECT id FROM courses WHERE slug = ${sqlStr(course.slug)})`;
    return `  (${courseSelect}, ${sqlStr(f.q)}, ${sqlStr(f.a)}, ${i})`;
  });
  lines.push(rows.join(",\n"));
  lines.push(`;`);
  lines.push(``);
}

lines.push(`COMMIT;`);
lines.push(``);
lines.push(`-- Counts check (must pass before Phase 3 starts):`);
lines.push(`--   SELECT c.name, COUNT(q.id) FROM courses c`);
lines.push(`--     LEFT JOIN questions q ON q.course_id = c.id`);
lines.push(`--     GROUP BY c.name ORDER BY c.name;`);
lines.push(`--   -- 449 questions in this seed, per course:`);
lines.push(`--   -- Health Education & Promotion 127 · Organic Chemistry 106 ·`);
lines.push(`--   -- Medical Psychology 98 · Biochemistry 2 35 · Professional Development 25 ·`);
lines.push(`--   -- Human Physiology 22 · Information Technology 20 · Communication Skills 16 ·`);
lines.push(`--   -- Basic Pharmacognosy 0 in this seed (24 on the Study backend).`);
lines.push(`--   -- Total with the backend: 473.`);
lines.push(`--   SELECT COUNT(*) FROM flashcards;  -- 267`);
lines.push(`--   SELECT COUNT(*) FROM notes;       -- 0 in this seed (guides ship separately).`);
lines.push(`-- If any number differs, stop — do not publish a course whose count is wrong.`);

const outPath = path.resolve(process.cwd(), "../db/migrations/007_seed_level200_sem1.sql");
fs.writeFileSync(outPath, lines.join("\n") + "\n");
console.log(`\nwrote ${outPath}`);
console.log(`  9 courses (all draft) · 449 questions · 267 flashcards · 3 decks`);
if (newlineReplacements > 0) {
  console.log(`  note ${newlineReplacements} newline/tab replacement(s) inside string values (content otherwise unchanged)`);
}

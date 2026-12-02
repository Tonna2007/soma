// THE ONE place that calls the API — no fetch() anywhere else in web/.
//
// TEMPORARY local fallback — remove in Phase 2 when the database lands.
// ---------------------------------------------------------------------------
// Right now these functions read the local structure in src/lib/data.ts so
// the pages can be built before the Go API is wired up (build instructions
// §1.2 / Phase 1.2). In Phase 2 each function becomes a fetch() against
// NEXT_PUBLIC_API_URL (see .env.local.example) and data.ts is deleted.
// The function signatures already match the API in build instructions §7,
// so the pages do not change when the wiring lands — only this file does.
//
// Nothing here returns question text, correct answers or explanations.

import {
  countCourses,
  countQuestions,
  countQuestionsInSemester,
  findCourse,
  findLevel,
  findProgramme,
  findSemester,
  PROGRAMMES,
  type Course,
  type Level,
  type Programme,
  type Semester,
} from "./data";

export interface ProgrammeSummary {
  slug: string;
  name: string;
  degree: string;
  institution: string;
  description: string;
  courseCount: number;
  questionCount: number;
}

export interface LevelSummary {
  level: number;
  courseCount: number;
  questionCount: number;
}

export interface SemesterSummary {
  semester: number;
  isFlagship: boolean;
  courseCount: number;
  questionCount: number;
  flashcardCount: number;
}

function toProgrammeSummary(programme: Programme): ProgrammeSummary {
  return {
    slug: programme.slug,
    name: programme.name,
    degree: programme.degree,
    institution: programme.institution,
    description: programme.description,
    courseCount: countCourses(programme),
    questionCount: countQuestions(programme),
  };
}

export async function getProgrammes(): Promise<ProgrammeSummary[]> {
  // TEMPORARY: local data. Phase 2: GET {API_URL}/programmes
  return PROGRAMMES.filter((p) => p.isLive).map(toProgrammeSummary);
}

export async function getProgramme(slug: string): Promise<Programme | null> {
  // TEMPORARY: local data. Phase 2: GET {API_URL}/programmes/:slug
  return findProgramme(slug) ?? null;
}

export async function getLevel(
  programmeSlug: string,
  levelNumber: number,
): Promise<{ programme: Programme; level: Level } | null> {
  // TEMPORARY: local data. Phase 2: GET {API_URL}/programmes/:slug
  const programme = findProgramme(programmeSlug);
  if (!programme) return null;
  const level = findLevel(programme, levelNumber);
  if (!level) return null;
  return { programme, level };
}

export async function getSemester(
  programmeSlug: string,
  levelNumber: number,
  semesterNumber: number,
): Promise<{ programme: Programme; level: Level; semester: Semester } | null> {
  // TEMPORARY: local data. Phase 2:
  // GET {API_URL}/programmes/:slug/levels/:level/semesters/:semester/courses
  const found = await getLevel(programmeSlug, levelNumber);
  if (!found) return null;
  const semester = findSemester(found.level, semesterNumber);
  if (!semester) return null;
  return { programme: found.programme, level: found.level, semester };
}

export async function getCourse(
  programmeSlug: string,
  levelNumber: number,
  semesterNumber: number,
  courseSlug: string,
): Promise<{
  programme: Programme;
  level: Level;
  semester: Semester;
  course: Course;
} | null> {
  // TEMPORARY: local data. Phase 2: GET {API_URL}/courses/:slug
  const found = await getSemester(programmeSlug, levelNumber, semesterNumber);
  if (!found) return null;
  const course = findCourse(found.semester, courseSlug);
  if (!course) return null;
  return { ...found, course };
}

export function levelSummary(level: Level): LevelSummary {
  const courseCount = level.semesters.reduce((sum, s) => sum + s.courses.length, 0);
  const questionCount = level.semesters.reduce(
    (sum, s) => sum + countQuestionsInSemester(s),
    0,
  );
  return { level: level.level, courseCount, questionCount };
}

export function semesterSummary(semester: Semester): SemesterSummary {
  const flashcardCount = semester.courses.reduce(
    (sum, c) => sum + (c.flashcards ?? 0),
    0,
  );
  return {
    semester: semester.semester,
    isFlagship: semester.isFlagship,
    courseCount: semester.courses.length,
    questionCount: countQuestionsInSemester(semester),
    flashcardCount,
  };
}

/** Every course URL the scaffold can render — used by generateStaticParams. */
export function allCoursePaths(): Array<{
  programme: string;
  levelSlug: string;
  semesterSlug: string;
  course: string;
}> {
  const paths: Array<{
    programme: string;
    levelSlug: string;
    semesterSlug: string;
    course: string;
  }> = [];
  for (const programme of PROGRAMMES) {
    for (const level of programme.levels) {
      for (const semester of level.semesters) {
        for (const course of semester.courses) {
          paths.push({
            programme: programme.slug,
            levelSlug: levelSlug(level.level),
            semesterSlug: semesterSlug(semester.semester),
            course: course.slug,
          });
        }
      }
    }
  }
  return paths;
}

// --- URL slugs -------------------------------------------------------------
// The App Router only treats a segment as dynamic when the WHOLE segment is
// a bracket expression, so `level-[level]` folders do not work — they build
// as one literal static route. The whole segment is therefore the slug
// ("level-200", "semester-1") and the number is parsed out of it here.

/** 200 → "level-200". */
export function levelSlug(level: number): string {
  return `level-${level}`;
}

/** 1 → "semester-1". */
export function semesterSlug(semester: number): string {
  return `semester-${semester}`;
}

/** "level-200" → 200. Anything else (including "level-0200") → null → 404. */
export function parseLevelSlug(slug: string): number | null {
  const match = /^level-(\d+)$/.exec(slug);
  if (!match) return null;
  const raw = match[1];
  if (raw.length > 1 && raw.startsWith("0")) return null;
  const n = Number(raw);
  return [100, 200, 300, 400].includes(n) ? n : null;
}

/** "semester-1" → 1, "semester-2" → 2. Anything else → null → 404. */
export function parseSemesterSlug(slug: string): number | null {
  const match = /^semester-([12])$/.exec(slug);
  return match ? Number(match[1]) : null;
}

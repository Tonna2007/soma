// TEMPORARY local fallback — remove in Phase 2 when the database lands.
// ---------------------------------------------------------------------------
// This file holds the programme structure and the launch course counts so the
// pages can be built before the Go API + Postgres database are wired up
// (build instructions §1.2 / Phase 1.2). It contains NO question text, NO
// correct answers and NO explanations — counts only. In Phase 2 every
// function in src/lib/api.ts becomes a fetch() against the API and this file
// is deleted. Do not add question content here.
//
// Counts are the verified launch bank (Plan §3):
//   Level 200, Semester 1 — 9 courses, 473 questions, 267 flashcards.
//   Basic Pharmacognosy: 24 questions in 3 decks.
//   The 8 other courses: 449 questions and 267 flashcards between them.
// Plain course names only — no codes, no personal names, no materials named
// anywhere in this file.

export interface Course {
  slug: string;
  name: string;
  description: string;
  /** Real question count for this course. */
  questions: number;
  /** Real flashcard count, or null when no flashcard deck is published yet. */
  flashcards: number | null;
  /** Deck / topic names inside this course (empty when the course has none). */
  decks: string[];
  /** Whether verified study notes exist for this course. */
  hasNotes: boolean;
}

export interface Semester {
  semester: 1 | 2;
  /** Level 200 Semester 2 is the flagship space — open and awaiting courses. */
  isFlagship: boolean;
  courses: Course[];
}

export interface Level {
  level: 100 | 200 | 300 | 400;
  semesters: Semester[];
}

export interface Programme {
  slug: string;
  name: string;
  degree: string;
  institution: string;
  description: string;
  /** A programme that is not live yet is shown as a generic coming-soon slot. */
  isLive: boolean;
  levels: Level[];
}

const level200Semester1Courses: Course[] = [
  {
    slug: "health-education-and-promotion",
    name: "Health Education & Promotion",
    description: "Health promotion, community health and the ideas that shape public health practice.",
    questions: 127,
    flashcards: 46,
    decks: [],
    hasNotes: true,
  },
  {
    slug: "organic-chemistry",
    name: "Organic Chemistry",
    description: "Structure, naming and reactions — including typed-answer naming drills.",
    questions: 106,
    flashcards: 37,
    decks: [],
    hasNotes: true,
  },
  {
    slug: "medical-psychology",
    name: "Medical Psychology",
    description: "How people think, feel and behave — and what that means for care.",
    questions: 98,
    flashcards: 59,
    decks: [],
    hasNotes: true,
  },
  {
    slug: "biochemistry-2",
    name: "Biochemistry 2",
    description: "The chemistry of life: metabolism, molecules and how the body runs on them.",
    questions: 35,
    flashcards: 25,
    decks: [],
    hasNotes: true,
  },
  {
    slug: "professional-development",
    name: "Professional Development",
    description: "Becoming a pharmacist: ethics, communication and professional practice.",
    questions: 25,
    flashcards: 25,
    decks: [],
    hasNotes: true,
  },
  {
    slug: "basic-pharmacognosy",
    name: "Basic Pharmacognosy",
    description: "Medicines from nature: plants, powders, starches and crystals under the microscope.",
    questions: 24,
    flashcards: null,
    decks: ["Anatomy & Microscopy", "Plant MacroMorphology", "Powders / Starch & Crystals"],
    hasNotes: false,
  },
  {
    slug: "human-physiology",
    name: "Human Physiology",
    description: "How the body works, system by system.",
    questions: 22,
    flashcards: 25,
    decks: [],
    hasNotes: true,
  },
  {
    slug: "information-technology",
    name: "Information Technology",
    description: "Computing and information skills for pharmacy practice.",
    questions: 20,
    flashcards: 25,
    decks: [],
    hasNotes: true,
  },
  {
    slug: "communication-skills",
    name: "Communication Skills",
    description: "Clear, kind, professional communication — with patients and with colleagues.",
    questions: 16,
    flashcards: 25,
    decks: [],
    hasNotes: true,
  },
];

function emptySemester(semester: 1 | 2, isFlagship = false): Semester {
  return { semester, isFlagship, courses: [] };
}

function emptyLevel(level: 100 | 200 | 300 | 400): Level {
  return { level, semesters: [emptySemester(1), emptySemester(2)] };
}

export const PROGRAMMES: Programme[] = [
  {
    slug: "pharmacy",
    name: "Pharmacy",
    degree: "PharmD",
    institution: "KAAF",
    description:
      "Pharmacy practice, built course by course. Pick your level and semester, then practise real question banks.",
    isLive: true,
    levels: [
      emptyLevel(100),
      {
        level: 200,
        semesters: [
          { semester: 1, isFlagship: false, courses: level200Semester1Courses },
          emptySemester(2, true),
        ],
      },
      emptyLevel(300),
      emptyLevel(400),
    ],
  },
];

/** Generic coming-soon programme slots. No programme is named until it is real. */
export const COMING_SOON_PROGRAMME_COUNT = 2;

// --- Lookups (the API layer in src/lib/api.ts calls these) -----------------

export function findProgramme(slug: string): Programme | undefined {
  return PROGRAMMES.find((p) => p.slug === slug);
}

export function findLevel(programme: Programme, level: number): Level | undefined {
  return programme.levels.find((l) => l.level === level);
}

export function findSemester(level: Level, semester: number): Semester | undefined {
  return level.semesters.find((s) => s.semester === semester);
}

export function findCourse(semester: Semester, slug: string): Course | undefined {
  return semester.courses.find((c) => c.slug === slug);
}

// --- Real totals, computed from the data above — never typed by hand --------

export function countCourses(programme: Programme): number {
  return programme.levels.reduce(
    (total, level) =>
      total + level.semesters.reduce((sum, sem) => sum + sem.courses.length, 0),
    0,
  );
}

export function countQuestions(programme: Programme): number {
  return programme.levels.reduce(
    (total, level) =>
      total +
      level.semesters.reduce(
        (sum, sem) => sum + sem.courses.reduce((c, course) => c + course.questions, 0),
        0,
      ),
    0,
  );
}

export function countQuestionsInSemester(semester: Semester): number {
  return semester.courses.reduce((sum, course) => sum + course.questions, 0);
}

export function countFlashcardsInSemester(semester: Semester): number {
  return semester.courses.reduce((sum, course) => sum + (course.flashcards ?? 0), 0);
}

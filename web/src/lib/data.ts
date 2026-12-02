// TEMPORARY local fallback — remove in Phase 2 when the database lands.
// ---------------------------------------------------------------------------
// This file holds the programme structure and the launch course counts so the
// pages can be built before the Go API + Postgres database are wired up
// (build instructions §1.2 / Phase 1.2). It contains NO question text, NO
// correct answers and NO explanations — counts only. In Phase 2 every
// function in src/lib/api.ts becomes a fetch() against the API and this file
// is deleted. Do not add question content here.
//
// Counts are the verified launch bank (Bank A — ia-pratice, Level 200 Semester 1):
//   6 subjects, 1140 questions, 66 topics (from downloaded source files).
//   Physical Chemistry: 113 questions, 5 topics
//   Basic Pharmacognosy: 161 questions, 16 topics
//   Biochemistry III: 172 questions, 8 topics
//   Pharmaceutical Microbiology: 245 questions, 15 topics
//   Pathophysiology: 232 questions, 12 topics
//   Introduction to French: 217 questions, 10 topics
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
  /** Topic names inside this course (empty when the course has none). */
  topics: string[];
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
    slug: "physical-chemistry",
    name: "Physical Chemistry",
    description: "Weak acids and bases, buffers, electrolytic conductance, EMF, bioinorganic chemistry and polarimetry.",
    questions: 113,
    flashcards: null,
    topics: [
      "Acids, bases & pH",
      "Buffers & Henderson–Hasselbalch",
      "Conductance & EMF",
      "Bioinorganic chemistry",
      "Polarimetry"
    ],
    hasNotes: false,
  },
  {
    slug: "basic-pharmacognosy",
    name: "Basic Pharmacognosy",
    description: "Taxonomy and nomenclature, plant morphology, macroscopic identification, anatomy, diagnostic microscopy, plant physiology and secondary metabolites.",
    questions: 161,
    flashcards: null,
    topics: [
      "Foundations & taxonomy",
      "Systematics & classification",
      "Botanical nomenclature",
      "Plant organs & morphology",
      "Leaves & phyllotaxy",
      "Flowers, fruits & seeds",
      "Macroscopic identification",
      "Cells & tissue systems",
      "Epidermis & stomata",
      "Internal organ anatomy",
      "Secretory structures & inclusions",
      "Microscopy & reagents",
      "Quantitative & powder microscopy",
      "Plant cells & physiology",
      "Photosynthesis & respiration",
      "Secondary metabolites & pathways"
    ],
    hasNotes: false,
  },
  {
    slug: "biochemistry-3",
    name: "Biochemistry III",
    description: "Nucleic acid structure, nucleotide metabolism, replication, the genetic code, transcription, translation, post-translational control and RNA splicing.",
    questions: 172,
    flashcards: null,
    topics: [
      "Nucleic acid structure",
      "Nucleotide metabolism",
      "DNA replication",
      "The genetic code",
      "Transcription",
      "Translation",
      "Post-translational modification",
      "RNA splicing"
    ],
    hasNotes: false,
  },
  {
    slug: "pharmaceutical-microbiology",
    name: "Pharmaceutical Microbiology",
    description: "History, taxonomy, diagnostics, culture methods, biochemical tests, bacterial pathogenicity, toxins, helminths, protozoology and fungi.",
    questions: 245,
    flashcards: null,
    topics: [
      "Introduction & scope",
      "History of microbiology",
      "Taxonomy & nomenclature",
      "Bacterial staining",
      "Specimen collection & microscopy",
      "Culture media",
      "Culture methods",
      "Biochemical tests",
      "Pathogenicity & virulence",
      "Toxins",
      "Transmission & host factors",
      "Trematodes",
      "Cestodes & nematodes",
      "Protozoology",
      "Fungi & mycotic infections"
    ],
    hasNotes: false,
  },
  {
    slug: "pathophysiology",
    name: "Pathophysiology",
    description: "Disease concepts, cell cycle, cell injury, immunity, hypersensitivity, inflammation, autoimmunity and neoplasia.",
    questions: 232,
    flashcards: null,
    topics: [
      "Intro & disease concepts",
      "Cell cycle",
      "Cell cycle regulation",
      "Cellular adaptation",
      "Cell injury & death",
      "Innate & adaptive immunity",
      "Hypersensitivity reactions",
      "Inflammation",
      "Autoimmunity",
      "Autoimmune diseases",
      "Neoplasia",
      "Tumour behaviour & staging"
    ],
    hasNotes: false,
  },
  {
    slug: "introduction-to-french",
    name: "Introduction to French",
    description: "Saluer, se présenter, former des phrases simples, dire où on a mal, maîtriser les déterminants et les jours, les mois et les dates.",
    questions: 217,
    flashcards: null,
    topics: [
      "Les salutations",
      "Politesse & remerciements",
      "Se présenter",
      "Nationalités, langues & métiers",
      "Pronoms & verbes essentiels",
      "Jours, mois & dates",
      "Avoir mal à",
      "Formation des phrases simples",
      "Les déterminants et les noms",
      "Grammar clinic: que, qui, quel"
    ],
    hasNotes: false,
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
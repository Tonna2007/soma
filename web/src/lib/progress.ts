// My Progress — reads the progress saved ON THIS DEVICE until accounts land.
// When sign-in lands, GET /me/progress (§7) replaces this file's data with
// the account record; the page does not change shape, only its source.
// Everything here is honest about where it comes from:
// - Best scores + Revenge list: localStorage, saved by the player (quiz.ts)
// - Attempts: this tab session only (sessionStorage — a fresh tab starts empty)
// - Flashcards: Got it / Again marks on this device (flashcards.ts)
// - XP: 0 for now. XP is awarded by the server only (§7 POST /attempts/:id/finish)
//   — no XP number is invented on the device, so the page says so plainly
//   instead of showing a made-up total.
import { PROGRAMMES, type Course } from "./data";
import { markCounts, cardsForCourses } from "./flashcards";
import { getBest, getRevenge, listAttempts, type BestScore, type StoredAttempt } from "./quiz";

export interface CourseProgress {
  slug: string;
  name: string;
  questions: number;
  flashcards: number;
  attempts: number;
  correct: number;
  answered: number;
  /** null when the course has no finished attempt yet. */
  accuracy: number | null;
  bestStudy: BestScore | null;
  bestTest: BestScore | null;
  revengeCount: number;
  flashGot: number;
  flashAgain: number;
  flashTotal: number;
}

export interface DeviceProgress {
  courses: CourseProgress[];
  attempts: StoredAttempt[];
  totalAttempts: number;
  totalCorrect: number;
  totalAnswered: number;
  /** null when nothing has been answered yet. */
  overallAccuracy: number | null;
  /** Weakest course by accuracy among courses with attempts, or null. */
  weakest: CourseProgress | null;
  totalRevenge: number;
  totalFlashGot: number;
  totalFlashAgain: number;
  totalFlashcards: number;
}

function allCourses(): Course[] {
  return PROGRAMMES.flatMap((p) =>
    p.levels.flatMap((l) => l.semesters.flatMap((s) => s.courses)),
  );
}

/** Aggregate every on-device progress record into one view model. */
export function getDeviceProgress(): DeviceProgress {
  const attempts = listAttempts();
  const courses: CourseProgress[] = allCourses().map((course) => {
    const mine = attempts.filter((a) => a.courseSlug === course.slug);
    const correct = mine.reduce((sum, a) => sum + a.result.correct, 0);
    const answered = mine.reduce((sum, a) => sum + a.result.total, 0);
    const cards = cardsForCourses([course.slug]);
    const marks = markCounts(cards);
    return {
      slug: course.slug,
      name: course.name,
      questions: course.questions,
      flashcards: course.flashcards ?? 0,
      attempts: mine.length,
      correct,
      answered,
      accuracy: answered === 0 ? null : Math.round((correct / answered) * 100),
      bestStudy: getBest(course.slug, "study"),
      bestTest: getBest(course.slug, "test"),
      revengeCount: getRevenge(course.slug).length,
      flashGot: marks.got,
      flashAgain: marks.again,
      flashTotal: cards.length,
    };
  });

  const totalCorrect = courses.reduce((sum, c) => sum + c.correct, 0);
  const totalAnswered = courses.reduce((sum, c) => sum + c.answered, 0);
  const withAttempts = courses.filter((c) => c.accuracy !== null);
  const weakest =
    withAttempts.length === 0
      ? null
      : [...withAttempts].sort((a, b) => {
          const byAccuracy = (a.accuracy ?? 0) - (b.accuracy ?? 0);
          if (byAccuracy !== 0) return byAccuracy;
          return b.revengeCount - a.revengeCount;
        })[0];

  return {
    courses,
    attempts,
    totalAttempts: attempts.length,
    totalCorrect,
    totalAnswered,
    overallAccuracy: totalAnswered === 0 ? null : Math.round((totalCorrect / totalAnswered) * 100),
    weakest,
    totalRevenge: courses.reduce((sum, c) => sum + c.revengeCount, 0),
    totalFlashGot: courses.reduce((sum, c) => sum + c.flashGot, 0),
    totalFlashAgain: courses.reduce((sum, c) => sum + c.flashAgain, 0),
    totalFlashcards: courses.reduce((sum, c) => sum + c.flashTotal, 0),
  };
}

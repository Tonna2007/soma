// Quiz round logic — data-driven, no question text invented here.
// TEMPORARY Phase 1 fallback: the answer key lives in the client bundle
// (src/lib/banks.ts) until the Go API scores attempts server-side (Phase 2).
// What this module DOES guarantee, even now:
// - The rendered question payload never contains a correct answer or an
//   explanation. Answers live only in the separate answer key, which the
//   player consults after an answer (Study) or after the round ends (Test).
// - Test mode shows no feedback, no running score and no explanations until
//   the attempt is finished.
// Scoring: +1 per correct answer, 0 for a wrong answer, no negative marking.
// No lives, no countdown timer. Pace guide: 1 minute per question.
import { poolFor } from "./bank";
import type { BankQuestion } from "./banks";

export type QuizMode = "study" | "test";

/** What the player renders. Never contains a correct answer or explanation. */
export interface PublicQuestion {
  id: string;
  course: string;
  topic: string;
  type: "obj" | "sub";
  q: string;
  /** Shuffled options (obj only). The correct index is NOT here — see AnswerKey. */
  opts?: string[];
  hint?: string;
}

/** The answer key — kept apart from the rendered payload. */
export interface AnswerKey {
  [questionId: string]: {
    /** Correct option index AFTER shuffling (obj only). */
    ans?: number;
    /** Exact answer text (sub only). */
    answer?: string;
    why: string;
  };
}

export interface StudentAnswer {
  choice?: number;
  typed?: string;
}

export interface RoundResult {
  correct: number;
  total: number;
  perTopic: Record<string, { correct: number; total: number }>;
  /** Ids of missed questions, in round order. */
  missedIds: string[];
}

function shuffleInPlace<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface BuildRoundOptions {
  courses: string[];
  topics: string[];
  mode: QuizMode;
  /** Number of questions, or "all" for the whole pool. */
  count: number | "all";
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  /** When set, the round uses only these question ids (Revenge practice). */
  onlyIds?: string[];
}

export interface BuiltRound {
  questions: PublicQuestion[];
  key: AnswerKey;
  /** Size of the pool the round was drawn from. */
  poolSize: number;
}

export function buildRound(options: BuildRoundOptions): BuiltRound {
  const pool = options.onlyIds
    ? poolFor(options.courses, options.topics).filter((q) => options.onlyIds!.includes(q.id))
    : poolFor(options.courses, options.topics);
  const poolSize = pool.length;
  let picked = [...pool];
  if (options.shuffleQuestions) shuffleInPlace(picked);
  if (options.count !== "all") picked = picked.slice(0, Math.min(options.count, picked.length));

  const questions: PublicQuestion[] = [];
  const key: AnswerKey = {};
  for (const q of picked) {
    const pub: PublicQuestion = { id: q.id, course: q.course, topic: q.topic, type: q.type, q: q.q };
    if (q.type === "sub") {
      pub.hint = q.hint;
      key[q.id] = { answer: q.answer, why: q.why };
    } else {
      const opts = [...(q.opts ?? [])];
      let ans = q.ans ?? 0;
      if (options.shuffleOptions) {
        const paired = opts.map((text, index) => ({ text, correct: index === ans }));
        shuffleInPlace(paired);
        paired.forEach((p, index) => {
          if (p.correct) ans = index;
        });
        pub.opts = paired.map((p) => p.text);
      } else {
        pub.opts = opts;
      }
      key[q.id] = { ans, why: q.why };
    }
    questions.push(pub);
  }
  return { questions, key, poolSize };
}

/** Case and spacing never fail a correct typed answer. Hyphens count. */
export function normaliseTyped(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, " ");
}

export function isAnswerCorrect(
  question: PublicQuestion,
  keyEntry: AnswerKey[string] | undefined,
  answer: StudentAnswer | undefined,
): boolean {
  if (!keyEntry || !answer) return false;
  if (question.type === "sub") {
    if (!answer.typed || keyEntry.answer === undefined) return false;
    return normaliseTyped(answer.typed) === normaliseTyped(keyEntry.answer);
  }
  if (answer.choice === undefined || keyEntry.ans === undefined) return false;
  return answer.choice === keyEntry.ans;
}

export function scoreRound(
  questions: PublicQuestion[],
  key: AnswerKey,
  answers: Record<string, StudentAnswer>,
): RoundResult {
  const perTopic: Record<string, { correct: number; total: number }> = {};
  const missedIds: string[] = [];
  let correct = 0;
  for (const q of questions) {
    const slot = (perTopic[q.topic] ??= { correct: 0, total: 0 });
    slot.total += 1;
    if (isAnswerCorrect(q, key[q.id], answers[q.id])) {
      correct += 1;
      slot.correct += 1;
    } else {
      missedIds.push(q.id);
    }
  }
  return { correct, total: questions.length, perTopic, missedIds };
}

export function resultHeadline(percent: number): string {
  if (percent >= 100) return "Excellent work — a perfect round.";
  if (percent >= 70) return "Strong round — keep it up.";
  if (percent >= 50) return "Round complete — review the misses below.";
  return "Round complete — every miss is a free mark next time.";
}

// --- Best scores + Revenge list (on this device until accounts land) --------
const BESTS_KEY = "soma.bests.v1";
const REVENGE_KEY = "soma.revenge.v1";

export interface BestScore {
  percent: number;
  correct: number;
  total: number;
  date: string;
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable — progress simply is not saved.
  }
}

export function getBest(courseSlug: string, mode: QuizMode): BestScore | null {
  const all = readJson<Record<string, BestScore>>(BESTS_KEY, {});
  return all[`${courseSlug}:${mode}`] ?? null;
}

/** Best scores count only after rounds of 5+ questions (ia-pratice rule). */
export function saveBest(courseSlug: string, mode: QuizMode, result: RoundResult): BestScore | null {
  if (result.total < 5) return getBest(courseSlug, mode);
  const percent = result.total === 0 ? 0 : Math.round((result.correct / result.total) * 100);
  const previous = getBest(courseSlug, mode);
  const next: BestScore = {
    percent,
    correct: result.correct,
    total: result.total,
    date: new Date().toISOString(),
  };
  if (!previous || percent > previous.percent) {
    const all = readJson<Record<string, BestScore>>(BESTS_KEY, {});
    all[`${courseSlug}:${mode}`] = next;
    writeJson(BESTS_KEY, all);
    return next;
  }
  return previous;
}

export function getRevenge(courseSlug: string): string[] {
  const all = readJson<Record<string, string[]>>(REVENGE_KEY, {});
  return all[courseSlug] ?? [];
}

/** Missed questions join the list; questions answered correctly leave it. */
export function updateRevenge(
  courseSlug: string,
  missedIds: string[],
  correctIds: string[],
): string[] {
  const all = readJson<Record<string, string[]>>(REVENGE_KEY, {});
  const set = new Set(all[courseSlug] ?? []);
  for (const id of missedIds) set.add(id);
  for (const id of correctIds) set.delete(id);
  all[courseSlug] = [...set];
  writeJson(REVENGE_KEY, all);
  return all[courseSlug];
}

// --- Attempts (this device, this tab) ---------------------------------------
export interface RoundSpec {
  courseSlug: string;
  courses: string[];
  topics: string[];
  mode: QuizMode;
  count: number | "all";
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  revenge: boolean;
}

export interface StoredAttempt {
  id: string;
  courseSlug: string;
  courseName: string;
  mode: QuizMode;
  questions: PublicQuestion[];
  key: AnswerKey;
  answers: Record<string, StudentAnswer>;
  result: RoundResult;
  timeSec: number;
  dateISO: string;
  isNewBest: boolean;
  spec: RoundSpec;
}

const ATTEMPTS_KEY = "soma.attempts.v1";

export function saveAttempt(attempt: StoredAttempt): void {
  if (typeof window === "undefined") return;
  const all = readJson<Record<string, StoredAttempt>>(ATTEMPTS_KEY, {});
  all[attempt.id] = attempt;
  try {
    window.sessionStorage.setItem(ATTEMPTS_KEY, JSON.stringify(all));
  } catch {
    // Attempt too large for session storage — the result page explains it.
  }
}

export function getAttempt(id: string): StoredAttempt | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return null;
    return (JSON.parse(raw) as Record<string, StoredAttempt>)[id] ?? null;
  } catch {
    return null;
  }
}

/** Every attempt saved in this tab session, newest first. */
export function listAttempts(): StoredAttempt[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const all = JSON.parse(raw) as Record<string, StoredAttempt>;
    return Object.values(all).sort((a, b) => (a.dateISO < b.dateISO ? 1 : -1));
  } catch {
    return [];
  }
}

// --- Share text (§5.2 — exact wording) --------------------------------------
export function shareText(
  courseName: string,
  correct: number,
  total: number,
  mode: QuizMode,
): string {
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const modeName = mode === "study" ? "Study" : "Test";
  return `I scored ${correct}/${total} (${percent}%) in ${courseName} on Soma — ${modeName} mode. Can you beat it? Play on Soma.`;
}

export function shareMessageDefault(
  courseName: string,
  correct: number,
  total: number,
  mode: QuizMode,
): string {
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const modeName = mode === "study" ? "Study" : "Test";
  return `I just scored ${percent}% (${correct}/${total}) in ${courseName} on Soma. Can you beat it?`;
}

export function whatsappShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

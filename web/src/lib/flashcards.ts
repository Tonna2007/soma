// Flashcards — deck building and Got it / Again state.
// TEMPORARY Phase 1 fallback: the deck lives in src/lib/flashcards-data.ts
// (267 real cards) until the Go API + Postgres database land (Phase 2).
// A card is a prompt + a short answer. Where the card's prompt matches a
// question in the verified bank, the flip side also shows that question's
// explanation and its four options (ia-pratice behaviour); where it does
// not match, the flip side shows the answer only — nothing is invented to
// fill the gap. Marks are saved on this device until accounts land.
import { BANK } from "./banks";
import { FLASHCARDS, type BankFlashcard } from "./flashcards-data";

/** One card in a deck, enriched where the bank backs it. */
export interface DeckCard {
  id: string;
  course: string;
  /** Front of the card — the prompt only. */
  q: string;
  /** Back of the card — the answer. */
  a: string;
  /** Verified explanation, only when this card matches a bank question. */
  why?: string;
  /** The four options, only when this card matches a bank question. */
  opts?: string[];
}

const norm = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Bank questions keyed by normalised prompt text. */
const bankByPrompt = new Map<string, { why: string; opts?: string[] }>();
for (const q of BANK) {
  const key = norm(q.q);
  if (!bankByPrompt.has(key)) {
    bankByPrompt.set(key, { why: q.why, opts: q.opts ? [...q.opts] : undefined });
  }
}

export function enrichCard(card: BankFlashcard): DeckCard {
  const match = bankByPrompt.get(norm(card.q));
  return {
    id: card.id,
    course: card.course,
    q: card.q,
    a: card.a,
    ...(match ? { why: match.why, opts: match.opts } : {}),
  };
}

/** Cards for the given courses, in bank order. */
export function cardsForCourses(courseSlugs: string[]): DeckCard[] {
  const set = new Set(courseSlugs);
  return FLASHCARDS.filter((f) => set.has(f.course)).map(enrichCard);
}

/** How many cards a course has in the deck (0 when it has no deck). */
export function flashcardCountForCourse(courseSlug: string): number {
  return FLASHCARDS.filter((f) => f.course === courseSlug).length;
}

function shuffleInPlace<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface BuildDeckOptions {
  courses: string[];
  /** Number of cards, or "all" for the whole deck. */
  count: number | "all";
  shuffle: boolean;
}

export interface BuiltDeck {
  cards: DeckCard[];
  /** Size of the deck the cards were drawn from. */
  deckSize: number;
}

export function buildDeck(options: BuildDeckOptions): BuiltDeck {
  const pool = cardsForCourses(options.courses);
  const deckSize = pool.length;
  const picked = [...pool];
  if (options.shuffle) shuffleInPlace(picked);
  const cards = options.count === "all" ? picked : picked.slice(0, Math.min(options.count, picked.length));
  return { cards, deckSize };
}

// --- Got it / Again marks (on this device until accounts land) --------------
const MARKS_KEY = "soma.flashcards.v1";

export type CardMark = "got" | "again";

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
    // Storage full or unavailable — marks simply are not saved.
  }
}

export function getMark(cardId: string): CardMark | null {
  return readJson<Record<string, CardMark>>(MARKS_KEY, {})[cardId] ?? null;
}

export function setMark(cardId: string, mark: CardMark): void {
  const all = readJson<Record<string, CardMark>>(MARKS_KEY, {});
  all[cardId] = mark;
  writeJson(MARKS_KEY, all);
}

/** Got it / Again counts across the given cards, from saved marks. */
export function markCounts(cards: DeckCard[]): { got: number; again: number } {
  const all = readJson<Record<string, CardMark>>(MARKS_KEY, {});
  let got = 0;
  let again = 0;
  for (const c of cards) {
    if (all[c.id] === "got") got++;
    else if (all[c.id] === "again") again++;
  }
  return { got, again };
}

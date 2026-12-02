// TEMPORARY Phase 1 fallback — the question bank lives in this file until
// the Go API + Postgres database land (Phase 2). The data itself is real:
// src/lib/banks.ts is generated from the verified Arena course banks
// (449 questions, 267 flashcards) by /tmp/soma-extract/extract.mjs.
// Nothing here invents a question, a topic or a count.
import { BANK, type BankQuestion } from "./banks";
import { FLASHCARDS, type BankFlashcard } from "./flashcards-data";

/** Course slugs that have real questions in this client-side bank. */
export function coursesWithBank(): string[] {
  return [...new Set(BANK.map((q) => q.course))];
}

export function hasBank(courseSlug: string): boolean {
  return BANK.some((q) => q.course === courseSlug);
}

export function questionsForCourse(courseSlug: string): BankQuestion[] {
  return BANK.filter((q) => q.course === courseSlug);
}

/** Topics for a course, in first-seen order. "All topics" first when present. */
export function topicsForCourse(courseSlug: string): string[] {
  const topics: string[] = [];
  for (const q of questionsForCourse(courseSlug)) {
    if (!topics.includes(q.topic)) topics.push(q.topic);
  }
  return topics.sort((a, b) => (a === "All topics" ? -1 : b === "All topics" ? 1 : 0));
}

/** Topics across several courses (Mixed paper), in first-seen order. */
export function topicsForCourses(courseSlugs: string[]): string[] {
  const topics: string[] = [];
  for (const slug of courseSlugs) {
    for (const t of topicsForCourse(slug)) {
      if (!topics.includes(t)) topics.push(t);
    }
  }
  return topics;
}

/** Questions in the given courses, limited to the given topics. */
export function poolFor(
  courseSlugs: string[],
  topics: string[],
): BankQuestion[] {
  const topicSet = new Set(topics);
  return BANK.filter((q) => courseSlugs.includes(q.course) && topicSet.has(q.topic));
}

export function flashcardsForCourse(courseSlug: string): BankFlashcard[] {
  return FLASHCARDS.filter((f) => f.course === courseSlug);
}

export function flashcardCount(courseSlug: string): number {
  return flashcardsForCourse(courseSlug).length;
}

// Past papers — access + scoring for the transcribed papers.
// TEMPORARY Phase 1 fallback: the papers live in src/lib/papers-data.ts
// until the Go API + Postgres database land (Phase 2); they then live in
// the `past_papers` table (§4.5), never mixed into the practice bank.
// Papers are fixed, exam-style papers: no shuffle, no mode, no lives,
// no timer, no score while writing. Section A is checked with "Check
// answers"; written answers are compared against the model answers by
// the student. Only papers with source data are listed — never an
// invented paper.
import { PAPERS, type Paper, type PaperPart } from "./papers-data";

export type { Paper, PaperPart };
export { PAPERS };

/** A paper by its id, or undefined. */
export function paperById(id: string): Paper | undefined {
  return PAPERS.find((p) => p.id === id);
}

/** Papers for one course slug (plain course grouping — the course may not have a course page yet). */
export function papersForCourse(courseSlug: string): Paper[] {
  return PAPERS.filter((p) => p.courseSlug === courseSlug);
}

/** Case and spacing never fail a correct typed answer; a trailing full stop does not either. */
export function normalisePaperAnswer(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.。]+$/, "");
}

/** Auto-scored parts (everything except "model" written answers). */
export function isAutoScored(part: PaperPart): boolean {
  return part.kind !== "model";
}

/** Number of auto-scored answers in a part (blanks count individually). */
export function autoScoredCount(part: PaperPart): number {
  switch (part.kind) {
    case "mcq":
      return part.items.length;
    case "list":
      return part.items.length;
    case "match":
      return part.questions.length;
    case "inline":
      return part.blocks.reduce(
        (n, b) => n + b.tokens.filter((t) => typeof t !== "string").length,
        0,
      );
    case "model":
      return 0;
  }
}

/** Total auto-scored answers in a paper. */
export function paperAutoTotal(paper: Paper): number {
  return paper.parts.reduce((n, p) => n + autoScoredCount(p), 0);
}

/** Total marks the paper states (auto-scored + written). */
export function paperMarks(paper: Paper): number {
  return paper.parts.reduce((n, p) => n + p.marks, 0);
}

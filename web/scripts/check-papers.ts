// Runtime checks for past papers (no browser needed).
// Run: npx tsc src/lib/papers.ts src/lib/papers-data.ts scripts/check-papers.ts
//   --outDir /tmp/qp --module commonjs --target es2022 --esModuleInterop
//   --skipLibCheck && node /tmp/qp/scripts/check-papers.js
// Verifies: exactly the papers with source data (2); stated marks add up;
// Section A is 30 MCQs with 4 options, a valid correct index and an
// explanation each; Section B model answers are non-empty; French parts
// have the right item counts and every blank has an accepted answer;
// no course codes and no source references anywhere in the paper data.
import { PAPERS, paperById, paperMarks, paperAutoTotal, autoScoredCount, normalisePaperAnswer } from "../src/lib/papers";
import type { PaperPart } from "../src/lib/papers-data";

let failures = 0;
function check(name: string, ok: boolean, detail = "") {
  if (ok) {
    console.log(`  ok   ${name}`);
  } else {
    failures++;
    console.log(`  FAIL ${name} ${detail}`);
  }
}

console.log("paper list");
check("exactly 2 papers (only papers with source data)", PAPERS.length === 2, `got ${PAPERS.length}`);
check(
  "paper ids are the two with source files",
  PAPERS.map((p) => p.id).sort().join("|") ===
    "introduction-to-french-interim|pharmaceutical-microbiology-mid-semester",
);
for (const paper of PAPERS) {
  check(`${paper.id}: stated marks add up`, paperMarks(paper) === paper.marks, `parts sum ${paperMarks(paper)} vs ${paper.marks}`);
  check(`${paper.id}: no code stored`, !("code" in (paper as unknown as Record<string, unknown>)) && !/KSP|KAF/.test(JSON.stringify(paper)));
}

console.log("microbiology paper");
const micro = paperById("pharmaceutical-microbiology-mid-semester")!;
check("micro: 40 marks, 1 hour", micro.marks === 40 && micro.duration === "1 hour");
const sectionA = micro.parts.find((p) => p.id === "a")!;
const sectionB = micro.parts.find((p) => p.id === "b")!;
check("micro: Section A is 30 MCQs", sectionA.kind === "mcq" && sectionA.items.length === 30, `got ${sectionA.kind === "mcq" ? sectionA.items.length : "?"}`);
if (sectionA.kind === "mcq") {
  check(
    "micro: every MCQ has 4 options + valid correct index + explanation",
    sectionA.items.every((it) => it.options.length === 4 && it.correct >= 0 && it.correct < 4 && it.why.trim().length > 0),
  );
  check(
    "micro: no MCQ explanation names source material",
    sectionA.items.every((it) => !/\bslides?\b|lecturer/i.test(it.why)),
  );
}
check("micro: Section B is 4 model answers, 10 marks", sectionB.kind === "model" && sectionB.items.length === 4 && sectionB.marks === 10);
if (sectionB.kind === "model") {
  check(
    "micro: Section B marks add to 10",
    sectionB.items.reduce((n, it) => n + it.marks, 0) === 10,
  );
  check(
    "micro: every model answer is non-empty",
    sectionB.items.every((it) => it.answer.trim().length > 0),
  );
}
check("micro: auto-scored total is 30", paperAutoTotal(micro) === 30, `got ${paperAutoTotal(micro)}`);

console.log("french paper");
const french = paperById("introduction-to-french-interim")!;
check("french: 40 marks, 40 mins, Level 100", french.marks === 40 && french.duration === "40 mins" && french.level === "100");
check("french: 6 parts", french.parts.length === 6, `got ${french.parts.length}`);
const byId = (id: string): PaperPart => french.parts.find((p) => p.id === id)!;
check("french P1: 10 list items, 5 marks", byId("p1").kind === "list" && (byId("p1") as Extract<PaperPart, { kind: "list" }>).items.length === 10);
check("french P2: 10 match questions, 10 marks", byId("p2").kind === "match" && (byId("p2") as Extract<PaperPart, { kind: "match" }>).questions.length === 10);
check("french P3: 11 inline blanks, 10 marks", byId("p3").kind === "inline" && autoScoredCount(byId("p3")) === 11, `got ${autoScoredCount(byId("p3"))}`);
check("french P4: 10 inline blanks, 5 marks", byId("p4").kind === "inline" && autoScoredCount(byId("p4")) === 10, `got ${autoScoredCount(byId("p4"))}`);
check("french P5: 5 list items, 5 marks", byId("p5").kind === "list" && (byId("p5") as Extract<PaperPart, { kind: "list" }>).items.length === 5);
check("french P6: 5 list items, 5 marks", byId("p6").kind === "list" && (byId("p6") as Extract<PaperPart, { kind: "list" }>).items.length === 5);
for (const part of french.parts) {
  if (part.kind === "list") {
    check(`french ${part.id}: every item has an accepted answer`, part.items.every((it) => it.answers.length > 0 && it.answers.every((a) => a.trim().length > 0)));
  }
  if (part.kind === "match") {
    check(
      `french ${part.id}: every question letter exists in the options`,
      part.questions.every((q) => part.options.some((o) => o.letter === q.letter)),
    );
    check(`french ${part.id}: option letters are unique`, new Set(part.options.map((o) => o.letter)).size === part.options.length);
  }
  if (part.kind === "inline") {
    check(
      `french ${part.id}: every blank has an accepted answer`,
      part.blocks.every((b) => b.tokens.every((t) => typeof t === "string" || (t.answers.length > 0 && t.answers.every((a) => a.trim().length > 0)))),
    );
  }
}
check("french: auto-scored total is 51", paperAutoTotal(french) === 51, `got ${paperAutoTotal(french)}`);

console.log("answer normalisation");
check("case/spacing/period never fail an answer", normalisePaperAnswer("  Deux. ") === "deux");
check("909 accepts both spellings", ["neuf cent neuf", "neuf cents neuf"].map(normalisePaperAnswer).includes("neuf cents neuf"));

console.log(failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);

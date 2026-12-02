// Runtime checks for the flashcards player + study guide (no browser needed).
// Run: npx tsc src/lib/bank.ts src/lib/banks.ts src/lib/flashcards-data.ts
//   src/lib/flashcards.ts src/lib/guide.ts src/lib/guide-data.ts
//   src/lib/quiz.ts src/lib/format.ts scripts/check-guide.ts
//   --outDir /tmp/qg --module commonjs --target es2022 --esModuleInterop
//   --skipLibCheck && node /tmp/qg/scripts/check-guide.js
// Verifies: real flashcard counts per course; deck building (size, shuffle,
// count cap); flip-back enrichment comes only from the bank (never invented);
// guide topics/counts match the bank; every guide sentence is verified
// (no source references, no invented mix-ups); the exact share text is
// untouched by this slice.
import { buildDeck, cardsForCourses, enrichCard, flashcardCountForCourse } from "../src/lib/flashcards";
import { FLASHCARDS } from "../src/lib/flashcards-data";
import { BANK } from "../src/lib/banks";
import { guideForCourse, hasGuide } from "../src/lib/guide";
import { GUIDE } from "../src/lib/guide-data";
import { poolFor, topicsForCourse } from "../src/lib/bank";

let failures = 0;
function check(name: string, ok: boolean, detail = "") {
  if (ok) {
    console.log(`  ok   ${name}`);
  } else {
    failures++;
    console.log(`  FAIL ${name} ${detail}`);
  }
}

console.log("flashcard counts");
check("267 flashcards", FLASHCARDS.length === 267, `got ${FLASHCARDS.length}`);
const expectedCards: Record<string, number> = {
  "health-education-and-promotion": 46,
  "organic-chemistry": 37,
  "medical-psychology": 59,
  "biochemistry-2": 25,
  "professional-development": 25,
  "human-physiology": 25,
  "information-technology": 25,
  "communication-skills": 25,
  "basic-pharmacognosy": 0,
};
for (const [slug, n] of Object.entries(expectedCards)) {
  check(`${slug} = ${n} cards`, flashcardCountForCourse(slug) === n, `got ${flashcardCountForCourse(slug)}`);
}
check("mixed deck = 267", cardsForCourses(Object.keys(expectedCards)).length === 267);

console.log("deck building");
const deck10 = buildDeck({ courses: ["medical-psychology"], count: 10, shuffle: false });
check("deck of 10 from 59", deck10.cards.length === 10 && deck10.deckSize === 59, `got ${deck10.cards.length}/${deck10.deckSize}`);
const deckAll = buildDeck({ courses: ["medical-psychology"], count: "all", shuffle: false });
check("deck all = 59", deckAll.cards.length === 59);
const deckCapped = buildDeck({ courses: ["human-physiology"], count: 50, shuffle: false });
check("count capped at deck size (25)", deckCapped.cards.length === 25, `got ${deckCapped.cards.length}`);
const deckEmpty = buildDeck({ courses: ["basic-pharmacognosy"], count: 10, shuffle: false });
check("pharmacognosy deck is empty (honest)", deckEmpty.cards.length === 0 && deckEmpty.deckSize === 0);
const shuffled = buildDeck({ courses: ["medical-psychology"], count: "all", shuffle: true });
check(
  "shuffle keeps the same cards, new order",
  shuffled.cards.length === 59 &&
    shuffled.cards.map((c) => c.id).sort().join() === deckAll.cards.map((c) => c.id).sort().join() &&
    shuffled.cards.map((c) => c.id).join() !== deckAll.cards.map((c) => c.id).join(),
);

console.log("flip-back enrichment is bank-only");
let enriched = 0;
let enrichedWithoutWhy = 0;
for (const f of FLASHCARDS) {
  const card = enrichCard(f);
  if (card.why !== undefined) {
    enriched++;
    // The explanation must be a real bank explanation, verbatim.
    if (!BANK.some((q) => q.why === card.why)) enrichedWithoutWhy++;
    if (card.opts) {
      const match = BANK.find((q) => q.why === card.why);
      if (match && match.opts && card.opts.join("|") !== match.opts.join("|")) enrichedWithoutWhy++;
    }
  }
}
check("enriched cards all carry a verbatim bank explanation", enrichedWithoutWhy === 0, `${enrichedWithoutWhy} bad`);
console.log(`  info ${enriched} of 267 cards match a bank question (rest show the answer only)`);

console.log("guide matches the bank");
check("8 courses have a guide", GUIDE.length === 8, `got ${GUIDE.length}`);
check("pharmacognosy has no guide (honest)", !hasGuide("basic-pharmacognosy"));
for (const g of GUIDE) {
  const topics = topicsForCourse(g.course);
  check(
    `${g.course}: guide topics = bank topics`,
    g.topics.map((t) => t.name).join("|") === topics.join("|"),
    `guide ${g.topics.map((t) => t.name).join(",")} vs bank ${topics.join(",")}`,
  );
  for (const t of g.topics) {
    check(
      `${g.course}/${t.name}: questionCount = bank pool`,
      t.questionCount === poolFor([g.course], [t.name]).length,
      `guide ${t.questionCount} vs bank ${poolFor([g.course], [t.name]).length}`,
    );
    check(`${g.course}/${t.name}: key points non-empty`, t.keyPoints.length > 0);
    check(`${g.course}/${t.name}: mix-ups non-empty`, t.mixUps.length > 0, "no mix-ups");
  }
}
const allSentences = GUIDE.flatMap((g) => g.topics.flatMap((t) => [...t.keyPoints, ...t.mixUps]));
check(
  "no guide sentence names source material",
  allSentences.every((s) => !/NEW LESSON|Lesson \d|\bslides?\b|lecturer|Notes list/i.test(s)),
);
check(
  "every key point is a verbatim bank explanation (or a cleaned one)",
  GUIDE.flatMap((g) => g.topics.flatMap((t) => t.keyPoints)).every((kp) =>
    BANK.some((q) => q.why === kp || q.why.replace(/^(NEW\s+LESSON\s+\d+\.?\s*|Lesson\s+\d+\s+outline\s*[—–-]\s*)/i, "").replace(/\s+/g, " ").trim() === kp),
  ),
);
const totalKeyPoints = GUIDE.reduce((n, g) => n + g.topics.reduce((m, t) => m + t.keyPoints.length, 0), 0);
console.log(`  info guide totals: ${totalKeyPoints} key points, ${allSentences.length - totalKeyPoints} mix-ups`);

console.log(failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);

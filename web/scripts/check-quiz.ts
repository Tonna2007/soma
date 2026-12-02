// Runtime checks for the quiz player logic (no browser needed).
// Run: npx tsc src/lib/quiz.ts src/lib/bank.ts src/lib/banks.ts
//   src/lib/flashcards-data.ts src/lib/format.ts scripts/check-quiz.ts
//   --outDir /tmp/qc --module commonjs --target es2022 --esModuleInterop
//   --skipLibCheck && node /tmp/qc/scripts/check-quiz.js
// Verifies: real bank counts; Test-mode payloads never contain a correct
// answer or an explanation; scoring (+1/0); typed-answer normalisation;
// the exact share text (§5.2).
import { buildRound, isAnswerCorrect, normaliseTyped, scoreRound, shareText } from "../src/lib/quiz";
import { hasBank, poolFor, topicsForCourse } from "../src/lib/bank";
import { BANK } from "../src/lib/banks";
import { FLASHCARDS } from "../src/lib/flashcards-data";

let failures = 0;
function check(name: string, ok: boolean, detail = "") {
  if (ok) {
    console.log(`  ok   ${name}`);
  } else {
    failures++;
    console.log(`  FAIL ${name} ${detail}`);
  }
}

console.log("bank counts");
check("449 questions", BANK.length === 449, `got ${BANK.length}`);
check("267 flashcards", FLASHCARDS.length === 267, `got ${FLASHCARDS.length}`);
const expected: Record<string, number> = {
  "health-education-and-promotion": 127,
  "organic-chemistry": 106,
  "medical-psychology": 98,
  "biochemistry-2": 35,
  "professional-development": 25,
  "human-physiology": 22,
  "information-technology": 20,
  "communication-skills": 16,
};
for (const [slug, n] of Object.entries(expected)) {
  check(`${slug} = ${n}`, poolFor([slug], topicsForCourse(slug)).length === n);
}
check("basic-pharmacognosy has no client bank yet", !hasBank("basic-pharmacognosy"));
check(
  "mixed pool = 449",
  poolFor(Object.keys(expected), ["All topics", "Exact Naming & Reaction Prediction Drills", "Development / Freud", "Memory", "Medical Sociology"]) .length === 449,
);

console.log("test mode never leaks answers");
const testRound = buildRound({
  courses: ["organic-chemistry"],
  topics: topicsForCourse("organic-chemistry"),
  mode: "test",
  count: 10,
  shuffleQuestions: false,
  shuffleOptions: false,
});
const payloadJson = JSON.stringify(testRound.questions);
check("test payload has no 'ans' key", !payloadJson.includes('"ans"'));
check("test payload has no 'why' key", !payloadJson.includes('"why"'));
check(
  "test payload has no explanation text",
  Object.values(testRound.key).every((k) => !payloadJson.includes(k.why)),
);
check(
  "test payload has no typed answers",
  Object.values(testRound.key).every((k) => !k.answer || !payloadJson.includes(k.answer)),
);
check("test round still has its key (10 questions)", Object.keys(testRound.key).length === 10);

console.log("scoring");
const studyRound = buildRound({
  courses: ["biochemistry-2"],
  topics: ["All topics"],
  mode: "study",
  count: 5,
  shuffleQuestions: false,
  shuffleOptions: false,
});
const allCorrect = Object.fromEntries(
  studyRound.questions.map((q) => [
    q.id,
    q.type === "sub" ? { typed: studyRound.key[q.id].answer ?? "" } : { choice: studyRound.key[q.id].ans },
  ]),
);
check("5/5 when all correct", scoreRound(studyRound.questions, studyRound.key, allCorrect).correct === 5);
const allWrong = Object.fromEntries(
  studyRound.questions.map((q) => [q.id, q.type === "sub" ? { typed: "not the answer" } : { choice: (studyRound.key[q.id].ans! + 1) % 4 }]),
);
check("0/5 when all wrong", scoreRound(studyRound.questions, studyRound.key, allWrong).correct === 0);
check("typed normalisation ignores case/spacing", normaliseTyped("  Heptane ") === "heptane");
check(
  "typed answer matches case-insensitively",
  (() => {
    const drill = buildRound({
      courses: ["organic-chemistry"],
      topics: ["Exact Naming & Reaction Prediction Drills"],
      mode: "study",
      count: 1,
      shuffleQuestions: false,
      shuffleOptions: false,
    });
    const q = drill.questions[0];
    const key = drill.key[q.id];
    return key.answer !== undefined && isAnswerCorrect(q, key, { typed: `  ${key.answer.toUpperCase()}  ` });
  })(),
);

console.log("share text (§5.2 exact)");
check(
  "share text exact",
  shareText("Basic Pharmacognosy", 18, 24, "study") ===
    "I scored 18/24 (75%) in Basic Pharmacognosy on Soma — Study mode. Can you beat it? Play on Soma.",
);

if (failures > 0) {
  console.log(`${failures} check(s) FAILED`);
  process.exit(1);
}
console.log("all quiz checks passed");

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  buildRound,
  isAnswerCorrect,
  scoreRound,
  type AnswerKey,
  type PublicQuestion,
  type StudentAnswer,
} from "@/lib/quiz";
import { formatPercent } from "@/lib/format";

/**
 * Guest sample quiz — 2 real questions from the bank, no account needed.
 * Rimbly-style behaviour: picking an answer only highlights it (no
 * right/wrong yet), "Next" is disabled until an answer is chosen. No timer,
 * no lives, no XP. After the second question the score shows with a full
 * answer review (correct answer + step-by-step explanation per question),
 * then "Try the sample again" and "Create a free account".
 *
 * The two questions are fixed by id (never invented, never re-drawn):
 * health-education-and-promotion-3 and organic-chemistry-128 — both
 * multiple-choice with verified explanations that name no source.
 */
const SAMPLE_IDS = ["health-education-and-promotion-3", "organic-chemistry-128"];
const SAMPLE_COURSES = ["health-education-and-promotion", "organic-chemistry"];

export default function SampleQuiz() {
  const { questions, key } = useMemo(
    () =>
      buildRound({
        courses: SAMPLE_COURSES,
        topics: ["All topics"],
        mode: "study",
        count: 2,
        shuffleQuestions: false,
        shuffleOptions: true,
        onlyIds: SAMPLE_IDS,
      }),
    [],
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, StudentAnswer>>({});
  const [finished, setFinished] = useState(false);

  if (questions.length !== 2) {
    // The bank changed under us — say so honestly instead of inventing a sample.
    return (
      <section aria-label="Try a sample" className="mt-10 rounded-2xl border-2 border-soma-dark bg-white p-6">
        <h2 className="font-display text-2xl font-bold text-soma-dark">Try a sample</h2>
        <p className="mt-2 text-sm text-stone-600">
          The sample quiz is not available right now — its questions could not
          be found in the bank. The full courses still work below.
        </p>
      </section>
    );
  }

  const question: PublicQuestion = questions[index];
  const entry: AnswerKey[string] | undefined = key[question.id];
  const chosen = answers[question.id]?.choice;
  const result = finished ? scoreRound(questions, key, answers) : null;

  function choose(choice: number) {
    if (finished) return;
    setAnswers((prev) => ({ ...prev, [question.id]: { choice } }));
  }

  function next() {
    if (chosen === undefined) return;
    if (index < questions.length - 1) setIndex(index + 1);
    else setFinished(true);
  }

  function retry() {
    setAnswers({});
    setIndex(0);
    setFinished(false);
  }

  return (
    <section
      aria-label="Try a sample"
      className="mt-10 rounded-2xl border-2 border-soma-dark bg-white p-6 shadow-[4px_4px_0_#0B3D26]"
    >
      <p className="text-sm font-bold uppercase tracking-widest text-soma-green">
        Try it first — no account needed
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-soma-dark">Try a sample</h2>
      <p className="mt-1 text-sm text-stone-600">
        Two real questions from the bank. No timer, no lives, no XP — just
        see how it feels.
      </p>

      {!finished && (
        <div className="mt-5">
          <p className="text-sm font-semibold text-stone-600">
            Question {index + 1} of {questions.length} · {question.topic}
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-200">
            <div
              className="h-full bg-soma-green"
              style={{ width: `${((index + (chosen !== undefined ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>
          <p className="mt-4 font-display text-xl font-bold text-soma-dark">{question.q}</p>
          <div className="mt-4 grid gap-2">
            {(question.opts ?? []).map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => choose(i)}
                aria-pressed={chosen === i}
                className={`rounded-xl border-2 px-4 py-3 text-left font-semibold ${
                  chosen === i
                    ? "border-soma-green bg-soma-green/10 text-soma-dark"
                    : "border-soma-dark/30 bg-white text-stone-700 hover:border-soma-green"
                }`}
              >
                <span className="mr-2 font-bold text-soma-green">{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            disabled={chosen === undefined}
            className="mt-5 rounded-full bg-soma-green px-6 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {index < questions.length - 1 ? "Next question →" : "See sample score →"}
          </button>
        </div>
      )}

      {finished && result && (
        <div className="mt-5">
          <p className="font-display text-2xl font-bold text-soma-dark">
            {result.correct === result.total ? "Perfect sample score" : "Sample score"}
          </p>
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-stone-200">
            <div
              className="h-full bg-soma-green"
              style={{ width: `${formatPercent(result.correct, result.total)}` }}
            />
          </div>
          <p className="mt-2 font-semibold text-stone-700">
            You got {result.correct} out of {result.total} in the sample quiz.
          </p>

          <div className="mt-5 space-y-4">
            {questions.map((q, qi) => {
              const qEntry = key[q.id];
              const given = answers[q.id];
              const correct = isAnswerCorrect(q, qEntry, given);
              return (
                <article key={q.id} className="rounded-xl border-2 border-soma-dark/20 p-4">
                  <p className="text-sm font-semibold text-stone-600">
                    Question {qi + 1} · {q.topic}
                  </p>
                  <p className="mt-1 font-bold text-soma-dark">{q.q}</p>
                  <p className="mt-2 text-sm">
                    <span className={correct ? "font-bold text-soma-green" : "font-bold text-red-700"}>
                      {correct ? "✓ Correct answer" : "✗ Your answer was not correct"}
                    </span>
                    {": "}
                    {q.opts?.[qEntry?.ans ?? -1] ?? qEntry?.answer ?? ""}
                  </p>
                  {!correct && given?.choice !== undefined && (
                    <p className="mt-1 text-sm text-stone-600">
                      You chose: {q.opts?.[given.choice] ?? ""}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-stone-700">
                    <span className="font-bold">Why: </span>
                    {qEntry?.why ?? ""}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={retry}
              className="rounded-full border-2 border-soma-dark px-6 py-3 font-bold text-soma-dark"
            >
              Try the sample again
            </button>
            <Link
              href="#accounts"
              className="rounded-full bg-soma-gold px-6 py-3 font-bold text-soma-dark"
            >
              Create a free account
            </Link>
          </div>
          <p className="mt-3 text-sm text-stone-600">
            Sign-up is email and password only — straight in, with no email
            confirmation step. Your sample score is not saved.
          </p>
        </div>
      )}
    </section>
  );
}

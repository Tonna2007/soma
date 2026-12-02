// Quiz player — Study and Test modes (instructions §4.1).
// Study: explanation after every question, running score, question map.
// Test: no feedback, no running score, no explanations until the end.
// Both: count-up Elapsed clock + Pace guide (1 min/question). No lives,
// no countdown timer. +1 correct / 0 wrong.
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  isAnswerCorrect,
  normaliseTyped,
  type AnswerKey,
  type PublicQuestion,
  type QuizMode,
  type StudentAnswer,
} from "@/lib/quiz";
import { formatDuration } from "@/lib/format";

interface QuizPlayerProps {
  courseName: string;
  mode: QuizMode;
  questions: PublicQuestion[];
  answerKey: AnswerKey;
  onFinish: (answers: Record<string, StudentAnswer>, timeSec: number) => void;
}

export default function QuizPlayer({ courseName, mode, questions, answerKey, onFinish }: QuizPlayerProps) {
  const total = questions.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, StudentAnswer>>({});
  const [typed, setTyped] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const startRef = useRef(Date.now());

  const question = questions[index];
  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id] !== undefined).length,
    [questions, answers],
  );
  const scoreSoFar = useMemo(
    () =>
      mode === "study"
        ? questions.filter((q) => isAnswerCorrect(q, answerKey[q.id], answers[q.id])).length
        : 0,
    [mode, questions, answerKey, answers],
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Reset the typed box when the question changes.
  useEffect(() => {
    setTyped(answers[question.id]?.typed ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // Keys 1–4 answer, Enter continues (Study: after answering; Test: next).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (question.type === "obj" && ["1", "2", "3", "4"].includes(e.key)) {
        choose(Number(e.key) - 1);
      }
      if (e.key === "Enter") {
        if (mode === "study" && answers[question.id] !== undefined) goNext();
        if (mode === "test" && answers[question.id] !== undefined) goNext();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, answers, question]);

  function choose(choice: number) {
    if (answers[question.id] !== undefined) return; // one answer per question
    setAnswers((prev) => ({ ...prev, [question.id]: { choice } }));
  }

  function submitTyped() {
    if (!typed.trim() || answers[question.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [question.id]: { typed: typed.trim() } }));
  }

  function goNext() {
    if (index + 1 < total) {
      setIndex(index + 1);
    } else {
      finish();
    }
  }

  function finish() {
    const timeSec = Math.floor((Date.now() - startRef.current) / 1000);
    onFinish(answersRef.current, timeSec);
  }

  const answered = answers[question.id] !== undefined;
  const correct = answered && isAnswerCorrect(question, answerKey[question.id], answers[question.id]);
  const paceLeftSec = total * 60 - elapsed;
  const paceLabel =
    paceLeftSec >= 0
      ? `${formatDuration(paceLeftSec)} left at 1 min per question`
      : `${formatDuration(-paceLeftSec)} over pace`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div>
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-display text-2xl font-bold text-soma-dark">
            {mode === "study" ? `Study round · ${courseName}` : `Test · ${courseName}`}
          </h1>
          <button
            type="button"
            onClick={() => setConfirmExit(true)}
            className="rounded-full border-2 border-stone-300 px-3 py-1 text-sm font-semibold text-stone-600"
          >
            Exit
          </button>
        </div>
        {confirmExit && (
          <div className="mt-3 rounded-xl border-2 border-soma-gold bg-soma-cream p-4">
            <p className="font-semibold text-soma-dark">
              Leave this round?{" "}
              {answeredCount === 0
                ? "You have not answered anything yet. This round will not be saved."
                : "Your answers so far will not be saved."}
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="rounded-full bg-soma-green px-4 py-2 text-sm font-bold text-white"
              >
                Leave round
              </button>
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="rounded-full border-2 border-soma-dark bg-white px-4 py-2 text-sm font-bold text-soma-dark"
              >
                Keep going
              </button>
            </div>
          </div>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold">
          <span className="rounded-full bg-soma-dark px-3 py-1 text-white">
            {mode === "test" ? `Test progress ${answeredCount}/${total}` : `Question ${index + 1} of ${total}`}
          </span>
          {mode === "test" ? (
            <span className="text-stone-600">Answers stay hidden until the end</span>
          ) : (
            <>
              <span className="text-stone-600">Answered {answeredCount}/{total}</span>
              <span className="text-soma-green">
                Score {scoreSoFar}/{total} · {total === 0 ? 0 : Math.round((scoreSoFar / total) * 100)}%
              </span>
            </>
          )}
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-200" role="progressbar" aria-valuenow={answeredCount} aria-valuemin={0} aria-valuemax={total}>
          <div
            className="h-full bg-soma-green transition-all"
            style={{ width: `${total === 0 ? 0 : (answeredCount / total) * 100}%` }}
          />
        </div>

        {/* Question */}
        <article className="mt-6 rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26] sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wide text-soma-green">
            {courseName} · {question.topic}
          </p>
          <h2 className="mt-2 font-display text-xl font-bold text-soma-dark sm:text-2xl">{question.q}</h2>

          {question.type === "obj" ? (
            <div className="mt-5 space-y-3">
              {(question.opts ?? []).map((opt, i) => {
                const chosen = answers[question.id]?.choice === i;
                const isCorrectOpt = mode === "study" && answered && answerKey[question.id]?.ans === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={answered}
                    className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-semibold ${
                      isCorrectOpt
                        ? "border-soma-green bg-green-50 text-soma-dark"
                        : chosen && mode === "study" && !correct
                          ? "border-red-500 bg-red-50 text-soma-dark"
                          : chosen
                            ? "border-soma-dark bg-soma-cream text-soma-dark"
                            : "border-stone-300 bg-white text-soma-dark hover:border-soma-green"
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-soma-dark font-display font-bold text-white">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span>{opt}</span>
                    {isCorrectOpt && <span className="ml-auto text-soma-green">✓ Correct</span>}
                  </button>
                );
              })}
              <p className="text-sm text-stone-500">Use keys 1–4 to answer, Enter to continue.</p>
            </div>
          ) : (
            <div className="mt-5">
              <label className="text-sm font-semibold text-stone-600" htmlFor="typed-answer">
                Type your answer
                {question.hint ? ` — hint: ${question.hint}` : ""}
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="typed-answer"
                  type="text"
                  value={typed}
                  disabled={answered}
                  onChange={(e) => setTyped(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submitTyped();
                  }}
                  placeholder="Type the answer…"
                  className="flex-1 rounded-xl border-2 border-stone-300 px-4 py-3 font-semibold text-soma-dark disabled:bg-stone-100"
                />
                <button
                  type="button"
                  onClick={submitTyped}
                  disabled={answered || !typed.trim()}
                  className="rounded-xl bg-soma-green px-4 py-3 font-bold text-white disabled:opacity-50"
                >
                  Answer
                </button>
              </div>
              <p className="mt-2 text-sm text-stone-500">
                Case and spacing never fail a correct answer — hyphens and spelling count.
              </p>
            </div>
          )}

          {/* Study feedback — only after this question is answered */}
          {mode === "study" && answered && (
            <div className="mt-5 rounded-xl bg-soma-cream p-4">
              <p className="font-display text-lg font-bold text-soma-dark">
                {correct ? "✓ Correct" : "✗ Not quite — the correct answer is:"}
              </p>
              {!correct && question.type === "obj" && (
                <p className="mt-1 font-semibold text-soma-dark">
                  {String.fromCharCode(65 + (answerKey[question.id]?.ans ?? 0))}.{" "}
                  {(question.opts ?? [])[answerKey[question.id]?.ans ?? 0]}
                </p>
              )}
              {!correct && question.type === "sub" && (
                <p className="mt-1 font-semibold text-soma-dark">{answerKey[question.id]?.answer}</p>
              )}
              <p className="mt-1 text-sm font-bold text-soma-green">+1 point</p>
              <p className="mt-2 text-sm text-stone-700">
                <strong>💡 Why:</strong> {answerKey[question.id]?.why}
              </p>
              <button
                type="button"
                onClick={goNext}
                className="mt-4 rounded-full bg-soma-green px-5 py-2 font-bold text-white"
              >
                {index + 1 < total ? "Next" : "See results →"}
              </button>
            </div>
          )}

          {/* Test: no feedback — just move on */}
          {mode === "test" && answered && (
            <button
              type="button"
              onClick={goNext}
              className="mt-5 rounded-full bg-soma-green px-5 py-2 font-bold text-white"
            >
              {index + 1 < total ? "Next" : "See results →"}
            </button>
          )}
        </article>
      </div>

      {/* Sidebar */}
      <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
        <div className="rounded-2xl border-2 border-soma-dark bg-white p-4">
          <h2 className="font-display text-lg font-bold text-soma-dark">Question map</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {questions.map((q, i) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Question ${i + 1}${answers[q.id] !== undefined ? ", answered" : ""}`}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border-2 text-sm font-bold ${
                  i === index
                    ? "border-soma-dark bg-soma-cream text-soma-dark"
                    : answers[q.id] !== undefined
                      ? "border-soma-green bg-soma-green text-white"
                      : "border-stone-300 bg-white text-stone-600"
                }`}
              >
                {answers[q.id] !== undefined ? "✓" : i + 1}
              </button>
            ))}
          </div>
        </div>

        {mode === "study" && (
          <div className="rounded-2xl border-2 border-soma-dark bg-white p-4">
            <h2 className="font-display text-lg font-bold text-soma-dark">Running score</h2>
            <p className="mt-1 text-2xl font-bold text-soma-green">
              {scoreSoFar}/{answeredCount} · {answeredCount === 0 ? 0 : Math.round((scoreSoFar / answeredCount) * 100)}%
            </p>
            <p className="text-sm text-stone-600">Keep going — your best is still in play.</p>
          </div>
        )}

        <div className="rounded-2xl border-2 border-soma-dark bg-white p-4">
          <h2 className="font-display text-lg font-bold text-soma-dark">⏱️ Pace guide</h2>
          <p className="mt-1 text-sm font-semibold text-soma-dark">
            ⏱️ Elapsed {formatDuration(elapsed)} · 🧭 {paceLabel}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-soma-dark bg-soma-cream p-4">
          <h2 className="font-display text-lg font-bold text-soma-dark">How scoring works</h2>
          <p className="mt-1 text-sm text-stone-700">
            +1 point for each correct answer. No points lost for a wrong answer. Your best score
            for this subject and mode is saved on this device after rounds of 5+ questions.
          </p>
        </div>
      </aside>
    </div>
  );
}

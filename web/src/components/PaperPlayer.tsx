// Past paper player — client component.
// Fixed, exam-style papers (§4.5): no shuffle, no mode, no lives, no
// timer, no score while writing. Section A is checked with "Check
// answers"; written answers are compared against the model answers by
// the student. Answers are kept on this device only — nothing is saved
// to an account until sign-in arrives.
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  autoScoredCount,
  isAutoScored,
  normalisePaperAnswer,
  paperAutoTotal,
  type Paper,
  type PaperPart,
} from "@/lib/papers";

function isToken(t: string | { answers: string[]; hint?: string }): t is { answers: string[]; hint?: string } {
  return typeof t !== "string";
}

export default function PaperPlayer({ paper }: { paper: Paper }) {
  const router = useRouter();
  const [mcq, setMcq] = useState<Record<string, number>>({});
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [match, setMatch] = useState<Record<string, string>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState(false);

  const autoTotal = paperAutoTotal(paper);

  const score = useMemo(() => {
    if (!checked) return null;
    let correct = 0;
    const perPart: Record<string, { correct: number; total: number }> = {};
    for (const part of paper.parts) {
      if (!isAutoScored(part)) continue;
      let c = 0;
      const total = autoScoredCount(part);
      if (part.kind === "mcq") {
        part.items.forEach((item, i) => {
          if (mcq[`${part.id}:${i}`] === item.correct) c++;
        });
      } else if (part.kind === "list") {
        part.items.forEach((item, i) => {
          const got = normalisePaperAnswer(typed[`${part.id}:${i}`] ?? "");
          if (got && item.answers.some((a) => normalisePaperAnswer(a) === got)) c++;
        });
      } else if (part.kind === "match") {
        part.questions.forEach((q, i) => {
          if ((match[`${part.id}:${i}`] ?? "").toLowerCase() === q.letter) c++;
        });
      } else if (part.kind === "inline") {
        part.blocks.forEach((block, bi) => {
          block.tokens.forEach((token, ti) => {
            if (!isToken(token)) return;
            const got = normalisePaperAnswer(typed[`${part.id}:${bi}:${ti}`] ?? "");
            if (got && token.answers.some((a) => normalisePaperAnswer(a) === got)) c++;
          });
        });
      }
      perPart[part.id] = { correct: c, total };
      correct += c;
    }
    return { correct, total: autoTotal, perPart };
  }, [checked, paper, mcq, typed, match, autoTotal]);

  function clearAnswers() {
    setMcq({});
    setTyped({});
    setMatch({});
    setShown({});
    setChecked(false);
  }

  const answeredCount =
    Object.keys(mcq).length +
    Object.values(typed).filter((v) => v.trim() !== "").length +
    Object.keys(match).length;

  return (
    <div>
      {/* Paper header */}
      <div className="rounded-2xl border-2 border-soma-dark bg-soma-cream p-5 sm:p-6">
        <p className="text-sm font-bold uppercase tracking-widest text-soma-green">
          {paper.institution} · {paper.faculty}
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-soma-dark sm:text-3xl">
          {paper.emoji} {paper.courseName} · {paper.title}
        </h1>
        <p className="mt-2 text-sm font-semibold text-stone-600">
          {paper.assessment} · Level {paper.level} · {paper.academicYear} · {paper.marks} marks · {paper.duration}
        </p>
        <p className="mt-1 text-sm text-stone-600">{paper.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => router.push("/past-papers")}
            className="rounded-xl border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-soma-dark"
          >
            Exit paper
          </button>
          <button
            type="button"
            onClick={clearAnswers}
            className="rounded-xl border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-soma-dark"
          >
            Clear answers
          </button>
        </div>
      </div>

      {/* Score summary, after checking */}
      {checked && score && (
        <div className="mt-6 rounded-2xl border-2 border-soma-green bg-white p-5">
          <h2 className="font-display text-xl font-bold text-soma-dark">
            Checked — {score.correct} of {score.total} auto-marked answers right
          </h2>
          <ul className="mt-3 space-y-1 text-sm">
            {paper.parts.map((part) =>
              isAutoScored(part) ? (
                <li key={part.id} className="flex justify-between gap-2">
                  <span className="font-semibold text-stone-600">{part.title}</span>
                  <span className="font-bold text-soma-dark">
                    {score.perPart[part.id]?.correct ?? 0}/{score.perPart[part.id]?.total ?? 0}
                  </span>
                </li>
              ) : (
                <li key={part.id} className="flex justify-between gap-2">
                  <span className="font-semibold text-stone-600">{part.title} (written)</span>
                  <span className="font-bold text-soma-dark">Compare with the model answers below</span>
                </li>
              ),
            )}
          </ul>
        </div>
      )}

      {/* Parts */}
      {paper.parts.map((part) => (
        <section key={part.id} aria-labelledby={`${part.id}-heading`} className="mt-10">
          <h2 id={`${part.id}-heading`} className="font-display text-2xl font-bold text-soma-dark">
            {part.title}
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            {part.instruction} · {part.marks} marks
            {part.kind === "inline" && "note" in part && part.note ? ` · ${part.note}` : ""}
          </p>

          {part.kind === "mcq" && (
            <ol className="mt-4 space-y-5">
              {part.items.map((item, i) => {
                const chosen = mcq[`${part.id}:${i}`];
                return (
                  <li key={i} className="rounded-2xl border-2 border-stone-200 bg-white p-4 sm:p-5">
                    <p className="font-semibold text-soma-dark">
                      Q{i + 1}. {item.prompt}
                    </p>
                    <div className="mt-3 grid gap-2">
                      {item.options.map((opt, oi) => {
                        const isChosen = chosen === oi;
                        const isCorrect = item.correct === oi;
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => setMcq((prev) => ({ ...prev, [`${part.id}:${i}`]: oi }))}
                            aria-pressed={isChosen}
                            className={`rounded-xl border-2 px-4 py-2.5 text-left text-sm font-semibold ${
                              checked && isCorrect
                                ? "border-soma-green bg-soma-green text-white"
                                : checked && isChosen
                                  ? "border-red-700 bg-red-50 text-red-900"
                                  : isChosen
                                    ? "border-soma-dark bg-soma-cream text-soma-dark"
                                    : "border-stone-300 bg-white text-stone-700"
                            }`}
                          >
                            <span className="font-bold">{String.fromCharCode(65 + oi)}.</span> {opt}
                          </button>
                        );
                      })}
                    </div>
                    {checked && (
                      <p className="mt-3 text-sm leading-relaxed text-stone-600">
                        <span className="font-bold text-soma-dark">
                          {chosen === item.correct ? "✓ Correct. " : `✗ The answer is ${String.fromCharCode(65 + item.correct)}. `}
                        </span>
                        💡 {item.why}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          )}

          {part.kind === "model" && (
            <ol className="mt-4 space-y-5">
              {part.items.map((item, i) => {
                const key = `${part.id}:${i}`;
                return (
                  <li key={i} className="rounded-2xl border-2 border-stone-200 bg-white p-4 sm:p-5">
                    <p className="font-semibold text-soma-dark">{item.prompt}</p>
                    <label className="mt-3 block text-sm font-semibold text-stone-600">
                      Your answer
                      <textarea
                        rows={4}
                        value={typed[key] ?? ""}
                        onChange={(e) => setTyped((prev) => ({ ...prev, [key]: e.target.value }))}
                        placeholder="Write your answer here, then compare with the model answer."
                        className="mt-1 w-full rounded-xl border-2 border-stone-300 px-3 py-2 text-soma-dark"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setShown((prev) => ({ ...prev, [key]: !prev[key] }))}
                      aria-expanded={!!shown[key]}
                      className="mt-3 rounded-xl border-2 border-soma-green bg-white px-4 py-2 text-sm font-bold text-soma-dark"
                    >
                      {shown[key] ? "Hide model answer" : "Show model answer"}
                    </button>
                    {shown[key] && (
                      <p className="mt-3 whitespace-pre-line rounded-xl bg-soma-cream p-4 text-sm leading-relaxed text-stone-700">
                        <span className="font-bold text-soma-dark">Model answer ({item.marks} {item.marks === 1 ? "mark" : "marks"}): </span>
                        {item.answer}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          )}

          {part.kind === "list" && (
            <ol className="mt-4 space-y-4">
              {part.items.map((item, i) => {
                const key = `${part.id}:${i}`;
                const got = normalisePaperAnswer(typed[key] ?? "");
                const isRight = checked && got !== "" && item.answers.some((a) => normalisePaperAnswer(a) === got);
                return (
                  <li key={i} className="rounded-2xl border-2 border-stone-200 bg-white p-4 sm:p-5">
                    <p className="font-semibold text-soma-dark">{item.prompt}</p>
                    {item.choices && (
                      <p className="mt-1 text-sm text-stone-600">Choices: {item.choices}</p>
                    )}
                    <input
                      type="text"
                      value={typed[key] ?? ""}
                      onChange={(e) => setTyped((prev) => ({ ...prev, [key]: e.target.value }))}
                      placeholder="Type your answer"
                      aria-label={`Answer for ${item.prompt}`}
                      className="mt-3 w-full rounded-xl border-2 border-stone-300 px-3 py-2 text-soma-dark"
                    />
                    {checked && (
                      <p className="mt-2 text-sm font-semibold">
                        {isRight ? (
                          <span className="text-soma-green">✓ Correct</span>
                        ) : (
                          <span className="text-red-800">
                            ✗ Accepted answer{item.answers.length > 1 ? "s" : ""}: {item.answers.join(" / ")}
                          </span>
                        )}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          )}

          {part.kind === "match" && (
            <div className="mt-4">
              <h3 className="font-display text-lg font-bold text-soma-dark">Answers to match with</h3>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {part.options.map((opt) => (
                  <li key={opt.letter} className="rounded-xl border-2 border-stone-200 bg-white px-4 py-2 text-sm">
                    <span className="font-bold text-soma-dark">{opt.letter}.</span> {opt.text}
                  </li>
                ))}
              </ul>
              <ol className="mt-5 space-y-4">
                {part.questions.map((q, i) => {
                  const key = `${part.id}:${i}`;
                  const picked = (match[key] ?? "").toLowerCase();
                  const isRight = checked && picked === q.letter;
                  return (
                    <li key={i} className="rounded-2xl border-2 border-stone-200 bg-white p-4 sm:p-5">
                      <p className="font-semibold text-soma-dark">
                        {i + 1}. {q.prompt}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {part.options.map((opt) => (
                          <button
                            key={opt.letter}
                            type="button"
                            onClick={() => setMatch((prev) => ({ ...prev, [key]: opt.letter }))}
                            aria-pressed={picked === opt.letter}
                            className={`rounded-full border-2 px-3 py-1.5 text-sm font-bold ${
                              checked && opt.letter === q.letter
                                ? "border-soma-green bg-soma-green text-white"
                                : checked && picked === opt.letter
                                  ? "border-red-700 bg-red-50 text-red-900"
                                  : picked === opt.letter
                                    ? "border-soma-dark bg-soma-green text-white"
                                    : "border-stone-300 bg-white text-stone-600"
                            }`}
                          >
                            {opt.letter}
                          </button>
                        ))}
                      </div>
                      {checked && !isRight && (
                        <p className="mt-2 text-sm font-semibold text-red-800">
                          ✗ The answer is {q.letter}.
                        </p>
                      )}
                      {checked && isRight && (
                        <p className="mt-2 text-sm font-semibold text-soma-green">✓ Correct</p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {part.kind === "inline" && (
            <div className="mt-4 space-y-4">
              {part.blocks.map((block, bi) => (
                <p
                  key={bi}
                  className="rounded-2xl border-2 border-stone-200 bg-white p-4 text-base leading-loose text-soma-dark sm:p-5"
                >
                  {block.tokens.map((token, ti) => {
                    if (!isToken(token)) return <span key={ti}>{token}</span>;
                    const key = `${part.id}:${bi}:${ti}`;
                    const got = normalisePaperAnswer(typed[key] ?? "");
                    const isRight =
                      checked && got !== "" && token.answers.some((a) => normalisePaperAnswer(a) === got);
                    return (
                      <span key={ti} className="inline-flex flex-col align-middle">
                        <input
                          type="text"
                          value={typed[key] ?? ""}
                          onChange={(e) => setTyped((prev) => ({ ...prev, [key]: e.target.value }))}
                          aria-label={`Blank ${ti + 1}${token.hint ? ` (${token.hint})` : ""}`}
                          placeholder={token.hint ?? "…"}
                          className={`mx-1 w-28 rounded-lg border-2 px-2 py-1 text-sm font-semibold ${
                            checked
                              ? isRight
                                ? "border-soma-green bg-green-50 text-soma-dark"
                                : "border-red-700 bg-red-50 text-red-900"
                              : "border-soma-gold bg-white text-soma-dark"
                          }`}
                        />
                        {checked && !isRight && (
                          <span className="mt-1 text-xs font-semibold text-red-800">
                            Answer: {token.answers.join(" / ")}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </p>
              ))}
            </div>
          )}
        </section>
      ))}

      {/* Check answers */}
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setChecked(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="rounded-xl bg-soma-green px-6 py-3 font-display text-lg font-bold text-white"
        >
          Check answers
        </button>
        <p className="text-sm text-stone-600">
          {answeredCount} answer{answeredCount === 1 ? "" : "s"} given so far. Written
          answers are never auto-marked — compare them with the model answers.
        </p>
      </div>
    </div>
  );
}

export type { PaperPart };

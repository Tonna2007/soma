// /results/<attemptId> — the finished attempt, read back from this device.
// Shows the score, results by topic, full answer review, the Revenge list
// and the share dialog (§5.1, §5.2). A result that is no longer on this
// device says so honestly instead of inventing one.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import EmptyState from "@/components/EmptyState";
import LoadingState from "@/components/LoadingState";
import ShareScoreDialog from "@/components/ShareScoreDialog";
import {
  getAttempt,
  getBest,
  isAnswerCorrect,
  resultHeadline,
  type StoredAttempt,
} from "@/lib/quiz";
import { formatDate, formatDuration, formatPercent } from "@/lib/format";

export default function ResultsPage() {
  const params = useParams();
  const attemptId = String(params.attemptId ?? "");
  const [attempt, setAttempt] = useState<StoredAttempt | null | undefined>(undefined);
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    setAttempt(getAttempt(attemptId));
  }, [attemptId]);

  if (attempt === undefined) return <LoadingState />;
  if (attempt === null) {
    return (
      <div>
        <EmptyState
          title="This result is no longer on this device"
          message="Results are saved on this device for the round you just finished. Start a new round to get a fresh result — nothing was lost, because nothing was invented."
        />
        <p className="mt-4">
          <Link href="/" className="font-bold text-soma-green underline">
            ← Back home
          </Link>
        </p>
      </div>
    );
  }

  const { result, mode, courseName } = attempt;
  const percent = result.total === 0 ? 0 : Math.round((result.correct / result.total) * 100);
  const paceSec = result.total === 0 ? 0 : Math.round(attempt.timeSec / result.total);
  const best = getBest(attempt.courseSlug, mode);
  const modeName = mode === "study" ? "Study" : "Test";
  const missed = attempt.questions.filter((q) => result.missedIds.includes(q.id));
  const spec = attempt.spec;
  const retryHref = `/quiz?course=${spec.courseSlug}&mode=${spec.mode}&topics=${spec.topics
    .map(encodeURIComponent)
    .join(",")}&count=${spec.count}&sq=${spec.shuffleQuestions ? "1" : "0"}&so=${
    spec.shuffleOptions ? "1" : "0"
  }${spec.courseSlug === "mixed" ? `&courses=${spec.courses.join(",")}` : ""}`;
  const revengeHref = `/quiz?course=${spec.courseSlug}&mode=study&topics=${spec.topics
    .map(encodeURIComponent)
    .join(",")}&count=all&sq=1&so=1&revenge=1`;
  const backHref =
    spec.courseSlug === "mixed"
      ? "/programmes/pharmacy/level-200/semester-1"
      : `/programmes/pharmacy/level-200/semester-1/${spec.courseSlug}`;

  function answerText(q: StoredAttempt["questions"][number]): string {
    const a = attempt!.answers[q.id];
    if (!a) return "Not answered";
    if (q.type === "sub") return a.typed ?? "Not answered";
    return a.choice !== undefined ? `${String.fromCharCode(65 + a.choice)}. ${(q.opts ?? [])[a.choice]}` : "Not answered";
  }

  function correctText(q: StoredAttempt["questions"][number]): string {
    const key = attempt!.key[q.id];
    if (q.type === "sub") return key?.answer ?? "";
    return key?.ans !== undefined
      ? `${String.fromCharCode(65 + key.ans)}. ${(q.opts ?? [])[key.ans]}`
      : "";
  }

  async function copyQuestion(q: StoredAttempt["questions"][number]) {
    const text = `${q.q}\nCorrect answer: ${correctText(q)}\nYour answer: ${answerText(q)}\nWhy: ${attempt!.key[q.id]?.why ?? ""}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard unavailable — the review is still on the page.
    }
    setCopied(q.id);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-soma-dark">🎉 Round complete</h1>
      <p className="mt-1 text-stone-600">{resultHeadline(percent)}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="font-display text-6xl font-bold text-soma-green">{percent}%</p>
          <p className="mt-1 text-lg font-bold text-soma-dark">
            {result.correct}/{result.total} correct · {modeName} mode · {courseName}
          </p>
          <p className="text-sm text-stone-600">
            ⏱️ Time {formatDuration(attempt.timeSec)} · ⏱️ Pace {paceSec} sec per question —{" "}
            {paceSec <= 60 ? "Faster than your 60-second target." : "Slower than your 60-second target."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowShare(true)}
          className="rounded-full bg-soma-green px-5 py-3 font-display font-bold text-white"
        >
          🔗 Share score
        </button>
      </div>

      {/* How you did */}
      <section aria-labelledby="how-heading" className="mt-8">
        <h2 id="how-heading" className="font-display text-2xl font-bold text-soma-dark">How you did</h2>
        <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border-2 border-soma-dark bg-white p-4">
            <dt className="text-sm font-semibold text-stone-600">Correct</dt>
            <dd className="text-2xl font-bold text-soma-green">{result.correct}</dd>
          </div>
          <div className="rounded-2xl border-2 border-soma-dark bg-white p-4">
            <dt className="text-sm font-semibold text-stone-600">Incorrect</dt>
            <dd className="text-2xl font-bold text-red-600">{result.total - result.correct}</dd>
          </div>
          <div className="rounded-2xl border-2 border-soma-dark bg-white p-4">
            <dt className="text-sm font-semibold text-stone-600">Accuracy</dt>
            <dd className="text-2xl font-bold text-soma-dark">{formatPercent(result.correct, result.total)}</dd>
          </div>
          <div className="rounded-2xl border-2 border-soma-dark bg-white p-4">
            <dt className="text-sm font-semibold text-stone-600">Best for this subject &amp; mode</dt>
            <dd className="text-lg font-bold text-soma-dark">
              {best ? `${best.percent}% · ${best.correct}/${best.total} · ${formatDate(new Date(best.date))}` : "—"}
            </dd>
          </div>
        </dl>
      </section>

      {/* Results by topic */}
      <section aria-labelledby="topics-heading" className="mt-8">
        <h2 id="topics-heading" className="font-display text-2xl font-bold text-soma-dark">📊 Results by topic</h2>
        <p className="mt-1 text-sm text-stone-600">
          Review the explanations below — every wrong answer is a free mark next time.
        </p>
        <ul className="mt-3 space-y-2">
          {Object.entries(result.perTopic).map(([topic, t]) => (
            <li key={topic} className="flex items-center justify-between gap-3 rounded-xl border-2 border-stone-200 bg-white px-4 py-3">
              <span className="font-semibold text-soma-dark">{topic}</span>
              <span className="font-bold text-soma-green">
                {t.correct}/{t.total} ({formatPercent(t.correct, t.total)})
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Review your answers */}
      <section aria-labelledby="review-heading" className="mt-8">
        <h2 id="review-heading" className="font-display text-2xl font-bold text-soma-dark">Review your answers</h2>
        <ol className="mt-3 space-y-4">
          {attempt.questions.map((q, i) => {
            const wasCorrect = isAnswerCorrect(q, attempt.key[q.id], attempt.answers[q.id]);
            return (
              <li key={q.id} className="rounded-2xl border-2 border-soma-dark bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-soma-green">
                  Question {i + 1} · {q.topic}
                </p>
                <p className="mt-1 font-bold text-soma-dark">{q.q}</p>
                <p className="mt-2 text-sm">
                  <span className={wasCorrect ? "font-bold text-soma-green" : "font-bold text-red-600"}>
                    {wasCorrect ? "✓ Correct" : "✗ Incorrect"}
                  </span>
                  {" — "}Your answer: {answerText(q)}
                </p>
                {!wasCorrect && (
                  <p className="mt-1 text-sm">Correct answer: {correctText(q)}</p>
                )}
                <p className="mt-1 text-sm text-stone-700">
                  <strong>💡 Why:</strong> {attempt.key[q.id]?.why}
                </p>
                <button
                  type="button"
                  onClick={() => copyQuestion(q)}
                  className="mt-2 rounded-full border-2 border-stone-300 px-3 py-1 text-xs font-bold text-stone-600"
                >
                  {copied === q.id ? "Copied ✓" : "Copy"}
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Revenge list */}
      {missed.length > 0 && (
        <section aria-labelledby="revenge-heading" className="mt-8">
          <h2 id="revenge-heading" className="font-display text-2xl font-bold text-soma-dark">
            Revenge list — {missed.length} to win back
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Every missed question is kept here. Answer one correctly in a later round and it leaves the list.
          </p>
          <ul className="mt-3 space-y-2">
            {missed.map((q) => (
              <li key={q.id} className="rounded-xl border-2 border-red-200 bg-red-50 px-4 py-3">
                <p className="font-semibold text-soma-dark">{q.q}</p>
                <p className="mt-1 text-sm">Correct answer: {correctText(q)}</p>
              </li>
            ))}
          </ul>
          <Link
            href={revengeHref}
            className="mt-3 inline-block rounded-full bg-soma-green px-5 py-2 font-bold text-white"
          >
            Practise Revenge questions only
          </Link>
        </section>
      )}

      {/* Actions */}
      <div className="mt-10 flex flex-wrap gap-2">
        <Link href={retryHref} className="rounded-full bg-soma-green px-5 py-3 font-bold text-white">
          ↻ Try again
        </Link>
        <Link href={backHref} className="rounded-full border-2 border-soma-dark bg-white px-5 py-3 font-bold text-soma-dark">
          📝 New round
        </Link>
        <Link href="/" className="rounded-full border-2 border-stone-300 bg-white px-5 py-3 font-bold text-stone-600">
          🏠 Home
        </Link>
      </div>

      {showShare && (
        <ShareScoreDialog
          courseName={courseName}
          mode={mode}
          correct={result.correct}
          total={result.total}
          timeSec={attempt.timeSec}
          dateISO={attempt.dateISO}
          isNewBest={attempt.isNewBest}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  );
}

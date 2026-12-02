// /progress — My Progress (§3, §6.4). Until sign-in lands, this reads the
// progress saved ON THIS DEVICE (best scores, Revenge list, flashcard marks,
// attempts from this tab session) and says so plainly. XP is 0 here: XP is
// awarded by the server only (§7), so no XP number is invented on the
// device. When accounts land, GET /me/progress replaces this data source
// and the page does not change shape. Username only — and with no account
// yet, no name is shown at all.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import EmptyState from "@/components/EmptyState";
import LoadingState from "@/components/LoadingState";
import { topicsForCourse } from "@/lib/bank";
import { formatDate, formatPercent, xpLevel } from "@/lib/format";
import { getDeviceProgress, type DeviceProgress } from "@/lib/progress";

export default function ProgressPage() {
  const [progress, setProgress] = useState<DeviceProgress | null>(null);

  useEffect(() => {
    setProgress(getDeviceProgress());
  }, []);

  if (progress === null) return <LoadingState />;

  const xp = xpLevel(0);
  const { weakest } = progress;

  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "My progress" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">My progress</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        You are browsing as a guest. This is your progress saved on this
        device — it moves to your account when sign-in lands. Nothing here is
        shared with anyone.
      </p>

      {/* XP — 0 until the server awards it */}
      <section aria-label="Experience" className="mt-6 rounded-2xl border-2 border-soma-dark bg-white p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-soma-dark">Lv {xp.level} · 0 XP</h2>
          <span className="text-sm font-semibold text-stone-600">0 / 200 XP to next level</span>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-stone-200">
          <div className="h-full rounded-full bg-soma-gold" style={{ width: "0%" }} />
        </div>
        <p className="mt-2 text-sm text-stone-600">
          XP is awarded by the server once accounts land — rounds you play now
          count towards your best scores and Revenge list, not towards XP yet.
        </p>
      </section>

      {/* What should I revise next? */}
      <section aria-label="What to revise next" className="mt-6 rounded-2xl border-2 border-soma-gold bg-white p-5">
        <h2 className="font-display text-xl font-bold text-soma-dark">What should I revise next?</h2>
        {weakest ? (
          <div className="mt-2">
            <p className="text-stone-700">
              <strong className="text-soma-dark">{weakest.name}</strong> —{" "}
              {weakest.accuracy}% accuracy over {weakest.answered} answered
              {weakest.answered === 1 ? "" : "s"}
              {weakest.revengeCount > 0 &&
                `, with ${weakest.revengeCount} question${weakest.revengeCount === 1 ? "" : "s"} on your Revenge list`}
              .
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link
                href={`/quiz?course=${weakest.slug}&mode=study&topics=${topicsForCourse(weakest.slug).join(",")}&count=all&sq=1&so=1&revenge=1`}
                className="rounded-full bg-soma-green px-5 py-2 font-bold text-white"
              >
                Practise Revenge questions only
              </Link>
              <Link
                href={`/programmes/pharmacy/level-200/semester-1/${weakest.slug}`}
                className="rounded-full border-2 border-soma-dark px-5 py-2 font-bold text-soma-dark"
              >
                Open {weakest.name}
              </Link>
            </div>
          </div>
        ) : (
          <p className="mt-2 text-stone-600">
            No rounds finished on this device yet. Start practising and the
            weakest course — with its Revenge count — shows up here first.
          </p>
        )}
      </section>

      {/* Overview */}
      <section aria-label="Overview" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
          <p className="text-2xl font-bold text-soma-dark">{progress.totalAttempts}</p>
          <p className="text-sm text-stone-600">Rounds finished (this tab session)</p>
        </div>
        <div className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
          <p className="text-2xl font-bold text-soma-dark">
            {progress.overallAccuracy === null ? "—" : `${progress.overallAccuracy}%`}
          </p>
          <p className="text-sm text-stone-600">
            Overall accuracy ({progress.totalCorrect}/{progress.totalAnswered} correct)
          </p>
        </div>
        <div className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
          <p className="text-2xl font-bold text-soma-dark">{progress.totalRevenge}</p>
          <p className="text-sm text-stone-600">Questions on your Revenge lists</p>
        </div>
        <div className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
          <p className="text-2xl font-bold text-soma-dark">
            {progress.totalFlashGot}/{progress.totalFlashcards}
          </p>
          <p className="text-sm text-stone-600">
            Flashcards marked “Got it” ({progress.totalFlashAgain} marked “Again”)
          </p>
        </div>
      </section>

      {/* Attempts by course */}
      <section aria-labelledby="by-course-heading" className="mt-8">
        <h2 id="by-course-heading" className="font-display text-2xl font-bold text-soma-dark">
          Attempts by course
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border-2 border-soma-dark/20 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b-2 border-soma-dark/20 text-soma-dark">
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Rounds</th>
                <th className="px-4 py-3">Accuracy</th>
                <th className="px-4 py-3">Best · Study</th>
                <th className="px-4 py-3">Best · Test</th>
                <th className="px-4 py-3">Revenge</th>
              </tr>
            </thead>
            <tbody>
              {progress.courses.map((c) => (
                <tr key={c.slug} className="border-b border-soma-dark/10 last:border-0">
                  <td className="px-4 py-3 font-bold text-soma-dark">
                    <Link
                      href={`/programmes/pharmacy/level-200/semester-1/${c.slug}`}
                      className="underline-offset-2 hover:underline"
                    >
                      {c.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{c.attempts}</td>
                  <td className="px-4 py-3">{c.accuracy === null ? "—" : `${c.accuracy}%`}</td>
                  <td className="px-4 py-3">
                    {c.bestStudy ? `${c.bestStudy.percent}% (${c.bestStudy.correct}/${c.bestStudy.total})` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    {c.bestTest ? `${c.bestTest.percent}% (${c.bestTest.correct}/${c.bestTest.total})` : "—"}
                  </td>
                  <td className="px-4 py-3">{c.revengeCount === 0 ? "—" : c.revengeCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-stone-600">
          Best scores count only after rounds of 5+ questions.
        </p>
      </section>

      {/* Accuracy over time */}
      <section aria-labelledby="over-time-heading" className="mt-8">
        <h2 id="over-time-heading" className="font-display text-2xl font-bold text-soma-dark">
          Accuracy over time
        </h2>
        {progress.attempts.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No rounds yet"
              message="Rounds you finish in this tab show up here, newest first. Close the tab and the list starts over — best scores and Revenge lists are the ones that stay on this device."
            />
          </div>
        ) : (
          <ul className="mt-4 space-y-2">
            {progress.attempts.slice(0, 10).map((a) => (
              <li key={a.id} className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border-2 border-soma-dark/20 bg-white px-4 py-3 text-sm">
                <span>
                  <strong className="text-soma-dark">{a.courseName}</strong> ·{" "}
                  {a.mode === "study" ? "Study" : "Test"} · {formatDate(new Date(a.dateISO))}
                </span>
                <span className="font-bold text-soma-dark">
                  {formatPercent(a.result.correct, a.result.total)} ({a.result.correct}/{a.result.total})
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Flashcard decks still in progress */}
      <section aria-labelledby="flash-heading" className="mt-8">
        <h2 id="flash-heading" className="font-display text-2xl font-bold text-soma-dark">
          Flashcard decks still in progress
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {progress.courses
            .filter((c) => c.flashTotal > 0)
            .map((c) => {
              const remaining = c.flashTotal - c.flashGot - c.flashAgain;
              return (
                <li key={c.slug} className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
                  <p className="font-bold text-soma-dark">{c.name}</p>
                  <p className="mt-1 text-sm text-stone-600">
                    {c.flashGot} Got it · {c.flashAgain} Again · {remaining} not yet marked
                    {remaining === 0 ? " — deck finished" : ""}
                  </p>
                  <Link
                    href={`/flashcards?course=${c.slug}&count=all`}
                    className="mt-2 inline-block text-sm font-semibold text-soma-green underline-offset-2 hover:underline"
                  >
                    Continue deck →
                  </Link>
                </li>
              );
            })}
        </ul>
      </section>

      {/* Revenge lists */}
      <section aria-labelledby="revenge-heading" className="mt-8">
        <h2 id="revenge-heading" className="font-display text-2xl font-bold text-soma-dark">
          Revenge lists
        </h2>
        {progress.totalRevenge === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No missed questions yet"
              message="Every question you get wrong lands on that course's Revenge list. Answer it correctly in a later round and it leaves the list."
            />
          </div>
        ) : (
          <ul className="mt-4 space-y-2">
            {progress.courses
              .filter((c) => c.revengeCount > 0)
              .map((c) => (
                <li key={c.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-soma-dark/20 bg-white px-4 py-3">
                  <span>
                    <strong className="text-soma-dark">{c.name}</strong> — {c.revengeCount} to win back
                  </span>
                  <Link
                    href={`/quiz?course=${c.slug}&mode=study&topics=${topicsForCourse(c.slug).join(",")}&count=all&sq=1&so=1&revenge=1`}
                    className="rounded-full bg-soma-green px-4 py-1.5 text-sm font-bold text-white"
                  >
                    Practise Revenge questions only
                  </Link>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}

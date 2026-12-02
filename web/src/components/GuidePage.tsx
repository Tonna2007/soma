// Study guide — client component (reads the guide spec from the URL).
// ia-pratice behaviour (§4.4): prose study notes per topic, "Read it all,
// or jump to one topic", "All topics" / "One by one" view toggle, topic
// index with question counts, "Print all", Exit. Every topic ends with
// "Key points to remember" and "Common mix-ups" — every sentence is
// verified bank material (see src/lib/guide-data.ts). Nothing is invented:
// a course with no guide content shows an honest empty state.
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import EmptyState from "@/components/EmptyState";
import LoadingState from "@/components/LoadingState";
import { getCourse } from "@/lib/api";
import { coursesWithGuide, guideForCourse } from "@/lib/guide";

function GuideTopicSection({ name, questionCount, keyPoints, mixUps }: {
  name: string;
  questionCount: number;
  keyPoints: string[];
  mixUps: string[];
}) {
  return (
    <section aria-label={name} className="mt-8 rounded-2xl border-2 border-stone-200 bg-white p-5 sm:p-6">
      <h2 className="font-display text-2xl font-bold text-soma-dark">{name}</h2>
      <p className="mt-1 text-sm font-semibold text-stone-600">
        {questionCount} {questionCount === 1 ? "question" : "questions"} in this topic
      </p>
      <h3 className="mt-5 font-display text-lg font-bold text-soma-dark">Key points to remember</h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
        {keyPoints.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
      {mixUps.length > 0 && (
        <>
          <h3 className="mt-5 font-display text-lg font-bold text-soma-dark">Common mix-ups</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
            {mixUps.map((mixUp, i) => (
              <li key={i}>{mixUp}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function GuideInner() {
  const params = useSearchParams();
  const router = useRouter();
  const [courseName, setCourseName] = useState<string | null>(null);
  const [backHref, setBackHref] = useState("/programmes");
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<"all" | "one">("all");
  const [topicIndex, setTopicIndex] = useState(0);
  /** Plain course names for the Mixed paper course picker. */
  const [mixedNames, setMixedNames] = useState<Record<string, string>>({});

  const courseParam = params.get("course") ?? "";
  const programmeSlug = params.get("p") ?? "pharmacy";
  const levelNumber = Number(params.get("l") ?? "200") || 200;
  const semesterNumber = Number(params.get("s") ?? "1") || 1;
  const levelSlug = `level-${levelNumber}`;
  const semesterSlug = `semester-${semesterNumber}`;
  const mixed = courseParam === "mixed";

  const topics = useMemo(
    () => (mixed ? [] : guideForCourse(courseParam)),
    [mixed, courseParam],
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (mixed) {
        setCourseName("Mixed paper");
        setBackHref(`/programmes/${programmeSlug}/${levelSlug}/${semesterSlug}`);
        const names: Record<string, string> = {};
        for (const slug of coursesWithGuide()) {
          const found = await getCourse(programmeSlug, levelNumber, semesterNumber, slug);
          if (found) names[slug] = found.course.name;
        }
        if (!cancelled) setMixedNames(names);
      } else {
        const found = await getCourse(programmeSlug, levelNumber, semesterNumber, courseParam);
        if (!cancelled) {
          setCourseName(found?.course.name ?? courseParam);
          setBackHref(`/programmes/${programmeSlug}/${levelSlug}/${semesterSlug}/${courseParam}`);
        }
      }
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [mixed, courseParam, programmeSlug, levelNumber, semesterNumber, levelSlug, semesterSlug]);

  // Loading is gated on `ready` (the lookup finished) — never on
  // `courseName`. A bare /guide visit (no ?course=) resolves to an empty
  // course name, which is falsy, so the old `!ready || !courseName` gate
  // never cleared and the page sat on the loading skeleton forever. A
  // missing course is a finished lookup with nothing to read, not a load
  // in progress.
  if (!ready) return <LoadingState />;

  if (!courseName) {
    return (
      <EmptyState
        title="Pick a course first"
        message="The study guide is written per course — open a course and choose Study guide, or browse your courses to pick one."
        actionHref={`/programmes/${programmeSlug}/${levelSlug}/${semesterSlug}`}
        actionLabel="Browse courses"
      />
    );
  }

  // Mixed paper: pick a course first — the guide is per course.
  if (mixed) {
    const guided = coursesWithGuide();
    return (
      <div>
        <h1 className="font-display text-2xl font-bold text-soma-dark sm:text-3xl">
          📚 Study guide · Mixed paper
        </h1>
        <p className="mt-2 max-w-xl text-stone-600">
          Pick a course to read its guide. Guides are written per course, one
          topic at a time.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {guided.map((slug) => (
            <li key={slug}>
              <button
                type="button"
                onClick={() =>
                  router.push(
                    `/guide?course=${slug}&p=${programmeSlug}&l=${levelNumber}&s=${semesterNumber}`,
                  )
                }
                className="w-full rounded-2xl border-2 border-soma-green bg-white p-4 text-left font-display text-lg font-bold text-soma-dark"
              >
                {mixedNames[slug] ?? slug} →
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (topics.length === 0) {
    return (
      <EmptyState
        title="No study guide yet"
        message="This course has no study guide published yet. When verified notes are ready, they appear here — nothing is filled in to guess."
      />
    );
  }

  const topic = topics[Math.min(topicIndex, topics.length - 1)];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-soma-dark sm:text-3xl">
            📚 Study guide · {courseName}
          </h1>
          <p className="mt-1 text-sm font-semibold text-stone-600">
            Read it all, or jump to one topic. {topics.length}{" "}
            {topics.length === 1 ? "topic" : "topics"} ·{" "}
            {topics.reduce((n, t) => n + t.keyPoints.length, 0)} key points.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl border-2 border-soma-dark bg-white px-4 py-2 text-sm font-bold text-soma-dark"
          >
            Print all
          </button>
          <button
            type="button"
            onClick={() => router.push(backHref)}
            className="rounded-xl border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-soma-dark"
          >
            Exit
          </button>
        </div>
      </div>

      {/* View toggle */}
      <div className="mt-6 flex gap-2" role="group" aria-label="Guide view">
        <button
          type="button"
          onClick={() => setView("all")}
          aria-pressed={view === "all"}
          className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold ${
            view === "all"
              ? "border-soma-dark bg-soma-green text-white"
              : "border-stone-300 bg-white text-stone-600"
          }`}
        >
          All topics
        </button>
        <button
          type="button"
          onClick={() => setView("one")}
          aria-pressed={view === "one"}
          className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold ${
            view === "one"
              ? "border-soma-dark bg-soma-green text-white"
              : "border-stone-300 bg-white text-stone-600"
          }`}
        >
          One by one
        </button>
      </div>

      {/* Topic index */}
      <nav aria-label="Topics in this guide" className="mt-4">
        <ul className="flex flex-wrap gap-2">
          {topics.map((t, i) => (
            <li key={t.name}>
              <button
                type="button"
                onClick={() => {
                  setTopicIndex(i);
                  setView("one");
                }}
                aria-pressed={view === "one" && topicIndex === i}
                className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold ${
                  view === "one" && topicIndex === i
                    ? "border-soma-dark bg-soma-green text-white"
                    : "border-stone-300 bg-white text-stone-600"
                }`}
              >
                {t.name} · {t.questionCount}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {view === "all" ? (
        topics.map((t) => (
          <GuideTopicSection
            key={t.name}
            name={t.name}
            questionCount={t.questionCount}
            keyPoints={t.keyPoints}
            mixUps={t.mixUps}
          />
        ))
      ) : (
        <>
          <GuideTopicSection
            name={topic.name}
            questionCount={topic.questionCount}
            keyPoints={topic.keyPoints}
            mixUps={topic.mixUps}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTopicIndex((i) => Math.max(0, i - 1))}
              disabled={topicIndex === 0}
              className="rounded-xl border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-soma-dark disabled:opacity-50"
            >
              ← Previous topic
            </button>
            <button
              type="button"
              onClick={() => setTopicIndex((i) => Math.min(topics.length - 1, i + 1))}
              disabled={topicIndex >= topics.length - 1}
              className="rounded-xl border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-soma-dark disabled:opacity-50"
            >
              Next topic →
            </button>
          </div>
        </>
      )}

      <p className="mt-8 text-sm text-stone-600">
        Every point in this guide comes from verified question explanations in
        this course&apos;s bank. Nothing here is invented — a topic with no
        verified notes simply has no section.
      </p>
    </div>
  );
}

export default GuideInner;

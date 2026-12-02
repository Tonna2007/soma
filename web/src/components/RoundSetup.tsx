// Round setup — the ia-pratice flow, in order:
// 01 Choose a subject → 02 Focus your topics → 03 Select your mode →
// 04 Set the round length → sticky "YOUR ROUND" summary panel.
// Client component: the setup lives on the Course page and navigates to
// /quiz with the round spec in the URL. No question text is rendered here.
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getBest, getRevenge, type BestScore, type QuizMode } from "@/lib/quiz";
import { coursesWithBank, hasBank, poolFor, topicsForCourse, topicsForCourses } from "@/lib/bank";
import { cardsForCourses, markCounts } from "@/lib/flashcards";
import { guideForCourse, guideKeyPointCount } from "@/lib/guide";
import { formatDate } from "@/lib/format";

const MODES: Array<{ id: QuizMode | "flashcards" | "guide"; name: string; icon: string; description: string; ready: boolean }> = [
  {
    id: "study",
    name: "Study",
    icon: "📖",
    description: "Answer at your own pace. The explanation opens after every question.",
    ready: true,
  },
  {
    id: "test",
    name: "Test",
    icon: "🎯",
    description: "No feedback until the end. Answer the full paper, then get your score and review.",
    ready: true,
  },
  {
    id: "flashcards",
    name: "Flashcards",
    icon: "🃏",
    description: "Read the prompt, answer in your head, flip the card, then mark it Got it or Again.",
    ready: true,
  },
  {
    id: "guide",
    name: "Study guide",
    icon: "📚",
    description: "Every topic written up as key ideas, mix-ups and numbers. Read all at once or one by one.",
    ready: true,
  },
];

const LENGTH_PRESETS: Array<number | "all"> = [5, 10, 20, 30, 50, "all"];
const DECK_PRESETS: Array<number | "all"> = [5, 10, 20, 50, "all"];

interface RoundSetupProps {
  programmeSlug: string;
  levelSlug: string;
  semesterSlug: string;
  courseSlug: string;
  courseName: string;
  /** Every course in this semester (for the Mixed paper). */
  semesterCourses: Array<{ slug: string; name: string }>;
}

export default function RoundSetup({ programmeSlug, levelSlug, semesterSlug, courseSlug, courseName, semesterCourses }: RoundSetupProps) {
  const router = useRouter();
  const [subject, setSubject] = useState<"this" | "mixed">("this");
  const [mode, setMode] = useState<QuizMode | "flashcards" | "guide">("study");
  const [length, setLength] = useState<number | "all">(10);
  const [customLength, setCustomLength] = useState("");
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [starting, setStarting] = useState(false);
  const [best, setBest] = useState<BestScore | null>(null);
  const [revengeCount, setRevengeCount] = useState(0);

  const bankedCourses = useMemo(
    () => semesterCourses.filter((c) => coursesWithBank().includes(c.slug)),
    [semesterCourses],
  );
  const subjectCourses = subject === "this" ? [courseSlug] : bankedCourses.map((c) => c.slug);
  const subjectName = subject === "this" ? courseName : "Mixed paper";
  const courseHasBank = hasBank(courseSlug);

  const allTopics = useMemo(
    () =>
      subject === "this"
        ? topicsForCourse(courseSlug)
        : topicsForCourses(bankedCourses.map((c) => c.slug)),
    [subject, courseSlug, bankedCourses],
  );
  const [selectedTopics, setSelectedTopics] = useState<string[]>(allTopics);

  // When the subject changes, reset the topic selection to "all topics".
  useEffect(() => {
    setSelectedTopics(allTopics);
  }, [allTopics]);

  const poolSize = useMemo(
    () => poolFor(subjectCourses, selectedTopics).length,
    [subjectCourses, selectedTopics],
  );
  // Flashcards: the deck has no topic filter — cards are drawn from the
  // whole course deck (topic filtering for flashcards lands with the backend).
  const flashDeckSize = useMemo(
    () => cardsForCourses(subjectCourses).length,
    [subjectCourses],
  );
  const guideTopicCount = useMemo(
    () => subjectCourses.reduce((n, c) => n + guideForCourse(c).length, 0),
    [subjectCourses],
  );
  const guideAvailable = guideTopicCount > 0;
  const flashMarks = useMemo(
    () => markCounts(cardsForCourses(subjectCourses)),
    [subjectCourses],
  );
  const guidePoints = useMemo(
    () => subjectCourses.reduce((n, c) => n + guideKeyPointCount(c), 0),
    [subjectCourses],
  );
  const effectiveCount =
    mode === "flashcards"
      ? length === "all"
        ? flashDeckSize
        : Math.min(length, flashDeckSize)
      : length === "all"
        ? poolSize
        : Math.min(length, poolSize);
  const modeReady =
    mode === "flashcards" ? flashDeckSize > 0 : mode === "guide" ? guideAvailable : courseHasBank && poolSize > 0;
  const canStart = modeReady && !starting;

  useEffect(() => {
    if (mode === "study" || mode === "test") {
      setBest(getBest(subject === "this" ? courseSlug : "mixed", mode));
    } else {
      setBest(null);
    }
    setRevengeCount(getRevenge(courseSlug).length);
  }, [subject, courseSlug, mode]);

  function toggleTopic(topic: string) {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
  }

  function startRound(revengeOnly: boolean) {
    if (!canStart && !revengeOnly) return;
    setStarting(true);
    const params = new URLSearchParams();
    params.set("course", subject === "this" ? courseSlug : "mixed");
    params.set("p", programmeSlug);
    params.set("l", levelSlug.replace("level-", ""));
    params.set("s", semesterSlug.replace("semester-", ""));
    if (mode === "flashcards") {
      params.set("count", String(length));
      params.set("sq", shuffleQuestions ? "1" : "0");
      if (subject === "mixed") params.set("courses", bankedCourses.map((c) => c.slug).join(","));
      router.push(`/flashcards?${params.toString()}`);
      return;
    }
    if (mode === "guide") {
      router.push(`/guide?${params.toString()}`);
      return;
    }
    params.set("mode", mode === "study" || mode === "test" ? mode : "study");
    params.set("topics", selectedTopics.map(encodeURIComponent).join(","));
    params.set("count", revengeOnly ? "all" : String(length));
    params.set("sq", shuffleQuestions ? "1" : "0");
    params.set("so", shuffleOptions ? "1" : "0");
    if (subject === "mixed") params.set("courses", bankedCourses.map((c) => c.slug).join(","));
    if (revengeOnly) params.set("revenge", "1");
    router.push(`/quiz?${params.toString()}`);
  }

  const startLabel = mode === "flashcards" ? "Start cards" : mode === "guide" ? "Open study guide" : "Start round";

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
      <div>
        {/* Guest note — accounts arrive in Phase 2; until then best scores
            live on this device and are never lost by playing. */}
        <p className="rounded-xl border-2 border-soma-gold bg-soma-cream px-4 py-3 text-sm font-semibold text-soma-dark">
          Guest mode — your best scores are saved on this device for now.
          Accounts arrive with sign-in, and only your username will ever be shown.
        </p>

        {/* 01 Choose a subject */}
        <section aria-labelledby="subject-heading" className="mt-8">
          <h2 id="subject-heading" className="font-display text-2xl font-bold text-soma-dark">
            <span className="text-soma-gold">01</span> Choose a subject
          </h2>
          <p className="mt-1 text-sm text-stone-600">Pick one paper, or mix every subject for a full mock.</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setSubject("this")}
              aria-pressed={subject === "this"}
              className={`rounded-2xl border-2 p-4 text-left ${
                subject === "this"
                  ? "border-soma-dark bg-white shadow-[4px_4px_0_#0B3D26]"
                  : "border-stone-300 bg-white"
              }`}
            >
              <span className="font-display text-lg font-bold text-soma-dark">{courseName}</span>
              <span className="mt-1 block text-sm text-stone-600">
                {courseHasBank
                  ? `${poolFor([courseSlug], topicsForCourse(courseSlug)).length} questions in the bank`
                  : "Questions arrive with the backend — its questions are held on the Study backend today."}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSubject("mixed")}
              aria-pressed={subject === "mixed"}
              className={`rounded-2xl border-2 p-4 text-left ${
                subject === "mixed"
                  ? "border-soma-dark bg-white shadow-[4px_4px_0_#0B3D26]"
                  : "border-stone-300 bg-white"
              }`}
            >
              <span className="font-display text-lg font-bold text-soma-dark">Mixed paper</span>
              <span className="mt-1 block text-sm text-stone-600">
                All {bankedCourses.length} courses with questions — {poolFor(bankedCourses.map((c) => c.slug), topicsForCourses(bankedCourses.map((c) => c.slug))).length} questions in the bank
              </span>
            </button>
          </div>
        </section>

        {/* 02 Focus your topics */}
        <section aria-labelledby="topics-heading" className="mt-8">
          <h2 id="topics-heading" className="font-display text-2xl font-bold text-soma-dark">
            <span className="text-soma-gold">02</span> Focus your topics
          </h2>
          <p className="mt-1 text-sm text-stone-600">All topics are included unless you narrow them down.</p>
          {allTopics.length > 0 ? (
            <>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTopics(allTopics)}
                  className="rounded-full border-2 border-soma-green px-3 py-1 text-sm font-semibold text-soma-dark"
                >
                  Select all
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTopics([])}
                  className="rounded-full border-2 border-stone-300 px-3 py-1 text-sm font-semibold text-stone-600"
                >
                  Clear
                </button>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {allTopics.map((topic) => {
                  const selected = selectedTopics.includes(topic);
                  return (
                    <li key={topic}>
                      <button
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        aria-pressed={selected}
                        className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold ${
                          selected
                            ? "border-soma-dark bg-soma-green text-white"
                            : "border-stone-300 bg-white text-stone-600"
                        }`}
                      >
                        {topic}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="mt-3 text-sm text-stone-600">
              This course has no topic list yet — its questions are one set.
            </p>
          )}
        </section>

        {/* 03 Select your mode */}
        <section aria-labelledby="mode-heading" className="mt-8">
          <h2 id="mode-heading" className="font-display text-2xl font-bold text-soma-dark">
            <span className="text-soma-gold">03</span> Select your mode
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                aria-pressed={mode === m.id}
                className={`rounded-2xl border-2 p-4 text-left ${
                  mode === m.id
                    ? "border-soma-dark bg-white shadow-[4px_4px_0_#0B3D26]"
                    : "border-stone-300 bg-white"
                }`}
              >
                <span className="font-display text-lg font-bold text-soma-dark">
                  {m.icon} {m.name}
                </span>
                <span className="mt-1 block text-sm text-stone-600">{m.description}</span>
                {!m.ready && (
                  <span className="mt-2 inline-block rounded-full bg-stone-200 px-3 py-1 text-xs font-semibold text-stone-600">
                    Player lands in the next slice
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* 04 Set the round length / deck size — the guide replaces this
            section: it opens directly, no length to choose. */}
        {mode === "guide" ? (
          <section aria-labelledby="length-heading" className="mt-8">
            <h2 id="length-heading" className="font-display text-2xl font-bold text-soma-dark">
              <span className="text-soma-gold">04</span> Open the guide
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {guideTopicCount} {guideTopicCount === 1 ? "topic" : "topics"} · {guidePoints} key points.
              Read it all, or jump to one topic — pick how on the guide page.
            </p>
          </section>
        ) : mode === "flashcards" ? (
          <section aria-labelledby="length-heading" className="mt-8">
            <h2 id="length-heading" className="font-display text-2xl font-bold text-soma-dark">
              <span className="text-soma-gold">04</span> Set the deck size
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {flashDeckSize} cards in this deck. Cards are drawn from the whole
              course deck — topic filtering for flashcards lands with the backend.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {DECK_PRESETS.map((preset) => (
                <button
                  key={String(preset)}
                  type="button"
                  onClick={() => {
                    setLength(preset);
                    setCustomLength("");
                  }}
                  aria-pressed={length === preset && customLength === ""}
                  className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold ${
                    length === preset && customLength === ""
                      ? "border-soma-dark bg-soma-green text-white"
                      : "border-stone-300 bg-white text-stone-600"
                  }`}
                >
                  {preset === "all" ? "All" : preset}
                </button>
              ))}
              <label className="flex items-center gap-2 text-sm font-semibold text-stone-600">
                Custom
                <input
                  type="number"
                  min={1}
                  max={flashDeckSize || 1}
                  value={customLength}
                  placeholder="e.g. 25"
                  onChange={(e) => {
                    setCustomLength(e.target.value);
                    const n = Number(e.target.value);
                    if (Number.isInteger(n) && n > 0) setLength(n);
                  }}
                  className="w-24 rounded-lg border-2 border-stone-300 px-2 py-1.5 text-soma-dark"
                />
              </label>
            </div>
            {length !== "all" && flashDeckSize > 0 && length > flashDeckSize && (
              <p className="mt-2 text-sm font-semibold text-soma-green">
                Only {flashDeckSize} cards in this deck — your deck will use {flashDeckSize}.
              </p>
            )}
          </section>
        ) : (
        <section aria-labelledby="length-heading" className="mt-8">
          <h2 id="length-heading" className="font-display text-2xl font-bold text-soma-dark">
            <span className="text-soma-gold">04</span> Set the round length
          </h2>
          <p className="mt-1 text-sm text-stone-600">Choose how many questions you want this round.</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {LENGTH_PRESETS.map((preset) => (
              <button
                key={String(preset)}
                type="button"
                onClick={() => {
                  setLength(preset);
                  setCustomLength("");
                }}
                aria-pressed={length === preset && customLength === ""}
                className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold ${
                  length === preset && customLength === ""
                    ? "border-soma-dark bg-soma-green text-white"
                    : "border-stone-300 bg-white text-stone-600"
                }`}
              >
                {preset === "all" ? "All" : preset}
              </button>
            ))}
            <label className="flex items-center gap-2 text-sm font-semibold text-stone-600">
              Custom
              <input
                type="number"
                min={1}
                max={poolSize || 1}
                value={customLength}
                placeholder="e.g. 25"
                onChange={(e) => {
                  setCustomLength(e.target.value);
                  const n = Number(e.target.value);
                  if (Number.isInteger(n) && n > 0) setLength(n);
                }}
                className="w-24 rounded-lg border-2 border-stone-300 px-2 py-1.5 text-soma-dark"
              />
            </label>
          </div>
          {length !== "all" && poolSize > 0 && length > poolSize && (
            <p className="mt-2 text-sm font-semibold text-soma-green">
              Only {poolSize} questions match your topics — your round will use {poolSize}.
            </p>
          )}
        </section>
        )}
      </div>

      {/* Sticky YOUR ROUND summary panel */}
      <aside aria-label="Your round" className="lg:sticky lg:top-6 lg:self-start">
        <div className="rounded-2xl border-2 border-soma-dark bg-soma-cream p-5 shadow-[4px_4px_0_#0B3D26]">
          <h2 className="font-display text-xl font-bold text-soma-dark">🎟️ Your round</h2>
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-stone-600">Subject</dt>
              <dd className="font-bold text-soma-dark">{subjectName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-stone-600">Mode</dt>
              <dd className="font-bold text-soma-dark">{MODES.find((m) => m.id === mode)?.name}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-stone-600">
                {mode === "flashcards" ? "Cards" : mode === "guide" ? "Topics" : "Questions"}
              </dt>
              <dd className="font-bold text-soma-dark">
                {mode === "guide" ? guideTopicCount : effectiveCount}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-stone-600">Topics</dt>
              <dd className="font-bold text-soma-dark">
                {selectedTopics.length} of {allTopics.length}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-semibold text-stone-600">Pool</dt>
              <dd className="font-bold text-soma-dark">
                {mode === "flashcards"
                  ? `📚 ${flashDeckSize} cards in this deck`
                  : mode === "guide"
                    ? `📚 ${guideTopicCount} topics · ${guidePoints} key points`
                    : `📚 ${poolSize} questions match your topics`}
              </dd>
            </div>
          </dl>
          {mode !== "guide" && (
          <div className="mt-4 space-y-2 text-sm font-semibold text-soma-dark">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={shuffleQuestions}
                onChange={(e) => setShuffleQuestions(e.target.checked)}
                className="h-4 w-4 accent-[#145C38]"
              />
              {mode === "flashcards" ? "Shuffle cards — random order each deck" : "Shuffle questions — random order each round"}
            </label>
            {mode !== "flashcards" && (
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={shuffleOptions}
                onChange={(e) => setShuffleOptions(e.target.checked)}
                className="h-4 w-4 accent-[#145C38]"
              />
              Shuffle answer choices — no repeated letter patterns
            </label>
            )}
          </div>
          )}
          {mode !== "guide" && (
          <p className="mt-3 text-sm font-semibold text-soma-green">
            {mode === "flashcards"
              ? flashDeckSize > 0
                ? `✅ ${flashDeckSize} in deck · cards shuffled`
                : "No flashcards in this deck yet."
              : poolSize > 0
                ? `✅ ${poolSize} in pool · questions shuffled`
                : "No questions match yet — pick a topic above."}
          </p>
          )}
          <p className="mt-1 text-sm text-stone-600">
            Your best ·{" "}
            {mode === "flashcards"
              ? `Got it ${flashMarks.got} · Again ${flashMarks.again}`
              : mode === "guide"
                ? `${guidePoints} key points across ${guideTopicCount} topics`
                : `${mode === "study" ? "Study " : mode === "test" ? "Test " : ""}`}
            {mode !== "flashcards" && mode !== "guide" && (
              <>
                {best
                  ? `${best.percent}% · ${best.correct}/${best.total} correct · ${formatDate(new Date(best.date))}`
                  : "Not attempted yet — your best score lands here after a round of 5+ questions."}
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => startRound(false)}
            disabled={!canStart}
            className="mt-4 w-full rounded-xl bg-soma-green px-4 py-3 font-display text-lg font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {starting ? "Starting round…" : startLabel}
          </button>
          {!courseHasBank && mode !== "flashcards" && mode !== "guide" && (
            <p className="mt-2 text-sm text-stone-600">
              This course has no questions in the app yet — they arrive with the backend.
            </p>
          )}
          {mode === "flashcards" && flashDeckSize === 0 && (
            <p className="mt-2 text-sm text-stone-600">
              This course has no flashcard deck yet — one lands when a verified deck is published.
            </p>
          )}
          {mode === "guide" && !guideAvailable && (
            <p className="mt-2 text-sm text-stone-600">
              This course has no study guide yet — one lands when verified notes are ready.
            </p>
          )}
          {(mode === "study" || mode === "test") && revengeCount > 0 && (
            <button
              type="button"
              onClick={() => startRound(true)}
              className="mt-3 w-full rounded-xl border-2 border-soma-dark bg-white px-4 py-2 text-sm font-bold text-soma-dark"
            >
              Practise Revenge questions only ({revengeCount})
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}

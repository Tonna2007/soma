"use client";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { getCourse, parseLevelSlug, parseSemesterSlug } from "@/lib/api";
import { formatCount } from "@/lib/format";

type CoursePageProps = {
  params: Promise<{ programme: string; levelSlug: string; semesterSlug: string; course: string }>;
};



/** The four launch modes — Study, Test, Flashcards, Study guide. */
const MODES = [
  {
    name: "Study",
    icon: "📖",
    description: "Answer at your own pace. The explanation opens after every question.",
    tag: "No timer · +1 per correct answer",
    value: "study",
  },
  {
    name: "Test",
    icon: "🎯",
    description: "No feedback until the end. Answer the full paper, then get your score and review.",
    tag: "No feedback until the end",
    value: "test",
  },
  {
    name: "Flashcards",
    icon: "🃏",
    description: "Read the prompt, answer in your head, flip the card, then mark it Got it or Again.",
    tag: "Got it / Again — no score",
    value: "flashcards",
  },
  {
    name: "Study guide",
    icon: "📚",
    description: "Every topic written up as key ideas, mix-ups and numbers. Read all at once or one by one.",
    tag: "Prose notes, not questions",
    value: "guide",
  },
];

const ROUND_PRESETS: Array<number | "All"> = [5, 10, 20, 30, 50, "All"];

/** /programmes/pharmacy/level-200/semester-1/<course> — the heart of Soma. */
export default function CoursePage({ params }: CoursePageProps) {
  const { programme: programmeSlug, levelSlug: levelParam, semesterSlug: semesterParam, course: courseSlug } =
    use(params);
  const levelNumber = parseLevelSlug(levelParam);
  const semesterNumber = parseSemesterSlug(semesterParam);
  const baseHref = `/programmes/${programmeSlug}/${levelParam}/${semesterParam}`;

  let found = null;
  if (levelNumber !== null && semesterNumber !== null) {
    try {
      found = getCourse(programmeSlug, levelNumber, semesterNumber, courseSlug);
    } catch {
      return (
        <>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Programmes", href: "/programmes" }, { label: "Course" }]} />
          <ErrorState retryHref={`${baseHref}/${courseSlug}`} />
        </>
      );
    }
  }
  if (!found) notFound();
  const { programme, level, semester, course } = found;

  // Client-side state for the setup flow
  return (
    <CoursePageClient
      programme={programme}
      level={level}
      semester={semester}
      course={course}
      baseHref={baseHref}
    />
  );
}


interface CoursePageClientProps {
  programme: { slug: string; name: string };
  level: { level: number };
  semester: { semester: number };
  course: {
    slug: string;
    name: string;
    description: string;
    questions: number;
    flashcards: number | null;
    topics: string[];
    hasNotes: boolean;
  };
  baseHref: string;
}

function CoursePageClient({ programme, level, semester, course, baseHref }: CoursePageClientProps) {
  // Setup flow state
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedSubject, setSelectedSubject] = useState<string>(course.slug); // or "mixed"
  const [selectedTopics, setSelectedTopics] = useState<string[]>(course.topics);
  const [selectedMode, setSelectedMode] = useState<string>("study");
  const [roundLength, setRoundLength] = useState<number | "All" | "custom">(5);
  const [customLength, setCustomLength] = useState<string>("");
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);

  // Mixed paper pool size
  const totalQuestions = course.questions;
  const poolSize = selectedSubject === "mixed" ? 1140 : totalQuestions; // 1140 = sum of all 6 subjects
  const availableTopics = selectedSubject === "mixed" ? 66 : course.topics.length;

  // Computed values for YOUR ROUND panel
  const effectiveRoundLength = roundLength === "All" ? poolSize : (roundLength === "custom" ? parseInt(customLength) || 5 : roundLength);
  const yourBest = "Not attempted yet — your best score lands here after a round of 5+ questions";

  // Handle topic selection
  const toggleTopic = (topic: string) => {
    setSelectedTopics(prev => prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]);
  };

  const selectAllTopics = () => {
    const topics = selectedSubject === "mixed" 
      ? [...new Set([...course.topics, "All other course topics"])] // simplified
      : course.topics;
    setSelectedTopics(topics);
  };

  const clearTopics = () => setSelectedTopics([]);

  // Handle round length
  const handlePresetClick = (preset: number | "All") => {
    setRoundLength(preset);
    setCustomLength("");
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomLength(e.target.value);
    setRoundLength("custom");
  };

  const canStart = selectedTopics.length > 0 && effectiveRoundLength > 0 && effectiveRoundLength <= poolSize;

  // Go to quiz player
  const startRound = () => {
    if (!canStart) return;
    const params = new URLSearchParams({
      course: course.slug,
      subject: selectedSubject,
      topics: selectedTopics.join(","),
      mode: selectedMode,
      count: effectiveRoundLength.toString(),
      shuffleQ: shuffleQuestions.toString(),
      shuffleO: shuffleOptions.toString(),
    });
    window.location.href = `/quiz?${params.toString()}`;
  };

  // For Study Guide mode
  const openStudyGuide = () => {
    window.location.href = `/guide/${course.slug}`;
  };

  // For Flashcards mode
  const startCards = () => {
    const params = new URLSearchParams({
      course: course.slug,
      subject: selectedSubject,
      topics: selectedTopics.join(","),
      count: effectiveRoundLength.toString(),
      shuffleQ: shuffleQuestions.toString(),
    });
    window.location.href = `/flashcards/${course.slug}?${params.toString()}`;
  };

  const isGuideMode = selectedMode === "guide";
  const isFlashcardsMode = selectedMode === "flashcards";
  const startLabel = isGuideMode ? "Open study guide" : isFlashcardsMode ? "Start cards" : "Start round";
  const startHandler = isGuideMode ? openStudyGuide : isFlashcardsMode ? startCards : startRound;

  // Subject options for mixed paper
  const subjectOptions = [
    { value: course.slug, label: course.name, count: course.questions, topics: course.topics.length },
    { value: "mixed", label: "Mixed paper (all 6 subjects)", count: 1140, topics: 66 },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Programmes", href: "/programmes" },
          { label: programme.name, href: `/programmes/${programme.slug}` },
          { label: `Level ${level.level}`, href: `/programmes/${programme.slug}/level-${level.level}` },
          { label: `Semester ${semester.semester}`, href: baseHref },
          { label: course.name },
        ]}
      />

      {/* Course header */}
      <header className="mb-8">
        <h1 className="font-display text-3xl font-bold text-soma-dark sm:text-4xl">{course.name}</h1>
        <p className="mt-2 max-w-xl text-stone-600">{course.description}</p>
        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-soma-green">
          <div className="flex gap-1">
            <dt className="sr-only">Questions</dt>
            <dd>{formatCount(course.questions, "question")}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="sr-only">Flashcards</dt>
            <dd>
              {course.flashcards === null
                ? "Flashcards coming soon"
                : formatCount(course.flashcards, "flashcard")}
            </dd>
          </div>
          <div className="flex gap-1">
            <dt className="sr-only">Notes</dt>
            <dd>{course.hasNotes ? "Study notes included" : "Study notes coming soon"}</dd>
          </div>
        </dl>
      </header>

      {/* ===== SETUP FLOW ===== */}
      <section aria-labelledby="setup-heading" className="space-y-8">
        <h2 id="setup-heading" className="font-display text-2xl font-bold text-soma-dark">
          Set up your round
        </h2>

        {/* Step 1: Choose a subject */}
        <section aria-labelledby="step1-heading" className="rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26]">
          <h3 id="step1-heading" className="flex items-center gap-2 font-display text-xl font-bold text-soma-dark">
            <span className="rounded-full bg-soma-green text-white text-sm w-6 h-6 flex items-center justify-center">01</span>
            Choose a subject
          </h3>
          <p className="mt-1 text-sm text-stone-600">Pick one paper, or the Mixed paper for a full mock across all six subjects.</p>
          
          <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Subject">
            {subjectOptions.map((subj) => (
              <label
                key={subj.value}
                className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all ${
                  selectedSubject === subj.value
                    ? "border-soma-gold bg-yellow-50 shadow-[0_0_0_3px_#E3A857]"
                    : "border-stone-200 hover:border-soma-green"
                }`}
              >
                <input
                  type="radio"
                  name="subject"
                  value={subj.value}
                  checked={selectedSubject === subj.value}
                  onChange={() => {
                    setSelectedSubject(subj.value);
                    // Reset topics when subject changes
                    setSelectedTopics(subj.value === "mixed" ? [] : course.topics);
                  }}
                  className="sr-only"
                />
                <div className="font-semibold text-soma-dark">{subj.label}</div>
                <div className="mt-1 text-sm text-stone-600">
                  {formatCount(subj.count, "question")} · {subj.topics} topics
                </div>
                {selectedSubject === subj.value && (
                  <span className="absolute top-2 right-2 rounded-full bg-soma-gold text-soma-dark text-xs font-bold px-2 py-0.5">
                    ✓ Selected
                  </span>
                )}
              </label>
            ))}
          </div>
        </section>

        {/* Step 2: Focus your topics */}
        <section aria-labelledby="step2-heading" className="rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26]">
          <h3 id="step2-heading" className="flex items-center gap-2 font-display text-xl font-bold text-soma-dark">
            <span className="rounded-full bg-soma-green text-white text-sm w-6 h-6 flex items-center justify-center">02</span>
            Focus your topics
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            All topics are included unless you narrow them down. {availableTopics} topics available.
          </p>
          
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Topic filters">
            {selectedSubject === "mixed" ? (
              <>
                <span className="rounded-full border-2 border-soma-dark bg-white px-4 py-1.5 text-sm font-semibold text-soma-dark">
                  Mixed: 66 topics across 6 subjects
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedTopics([])}
                  className="rounded-full border-2 border-stone-300 bg-white px-3 py-1.5 text-sm font-semibold text-stone-600 hover:border-soma-green"
                  disabled={selectedTopics.length === 0}
                >
                  Clear all
                </button>
              </>
            ) : (
              <>
                {course.topics.map((topic) => (
                  <label
                    key={topic}
                    className={`cursor-pointer rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition-all ${
                      selectedTopics.includes(topic)
                        ? "border-soma-green bg-soma-green text-white"
                        : "border-stone-200 bg-white text-soma-dark hover:border-soma-green"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedTopics.includes(topic)}
                      onChange={() => toggleTopic(topic)}
                      className="sr-only"
                    />
                    {topic}
                  </label>
                ))}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={selectAllTopics}
                    className="rounded-full border-2 border-soma-dark bg-white px-3 py-1.5 text-sm font-semibold text-soma-dark hover:bg-stone-50"
                  >
                    Select all
                  </button>
                  <button
                    type="button"
                    onClick={clearTopics}
                    className="rounded-full border-2 border-stone-300 bg-white px-3 py-1.5 text-sm font-semibold text-stone-600 hover:border-soma-green"
                    disabled={selectedTopics.length === 0}
                  >
                    Clear
                  </button>
                </div>
              </>
            )}
          </div>
          
          {selectedTopics.length > 0 && (
            <p className="mt-3 text-sm font-semibold text-soma-green">
              ✓ {selectedTopics.length} topic{selectedTopics.length !== 1 ? "s" : ""} selected
            </p>
          )}
        </section>

        {/* Step 3: Select your mode */}
        <section aria-labelledby="step3-heading" className="rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26]">
          <h3 id="step3-heading" className="flex items-center gap-2 font-display text-xl font-bold text-soma-dark">
            <span className="rounded-full bg-soma-green text-white text-sm w-6 h-6 flex items-center justify-center">03</span>
            Select your mode
          </h3>
          
          <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Mode">
            {MODES.map((mode) => (
              <label
                key={mode.value}
                className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all ${
                  selectedMode === mode.value
                    ? "border-soma-gold bg-yellow-50 shadow-[0_0_0_3px_#E3A857]"
                    : "border-stone-200 hover:border-soma-green"
                }`}
              >
                <input
                  type="radio"
                  name="mode"
                  value={mode.value}
                  checked={selectedMode === mode.value}
                  onChange={() => setSelectedMode(mode.value)}
                  className="sr-only"
                />
                <div className="font-display text-lg font-bold text-soma-dark">
                  {mode.icon} {mode.name}
                </div>
                <p className="mt-1 text-sm text-stone-600">{mode.description}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-soma-green">{mode.tag}</p>
                {selectedMode === mode.value && (
                  <span className="absolute top-2 right-2 rounded-full bg-soma-gold text-soma-dark text-xs font-bold px-2 py-0.5">
                    ✓ Selected
                  </span>
                )}
              </label>
            ))}
          </div>
        </section>

        {/* Step 4: Set the round length */}
        <section aria-labelledby="step4-heading" className="rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26]">
          <h3 id="step4-heading" className="flex items-center gap-2 font-display text-xl font-bold text-soma-dark">
            <span className="rounded-full bg-soma-green text-white text-sm w-6 h-6 flex items-center justify-center">04</span>
            Set the round length
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            Question pool: <strong>{formatCount(poolSize, "question")}</strong> match your topics.
          </p>
          
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Round length presets">
            {ROUND_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all ${
                  roundLength === preset
                    ? "border-soma-gold bg-soma-gold text-soma-dark"
                    : preset === "All"
                    ? "border-stone-200 bg-white text-soma-dark hover:border-soma-green"
                    : "border-stone-200 bg-white text-soma-dark hover:border-soma-green"
                }`}
                disabled={preset !== "All" && preset > poolSize}
              >
                {preset === "All" ? "All" : preset}
              </button>
            ))}
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max={poolSize}
                value={roundLength === "custom" ? customLength : ""}
                onChange={handleCustomChange}
                onFocus={() => setRoundLength("custom")}
                placeholder="Custom"
                className="rounded-full border-2 border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-soma-dark w-24 focus:border-soma-gold focus:outline-none"
                aria-label="Custom round length"
              />
              <span className="text-sm text-stone-500">questions</span>
            </div>
          </div>
          
          {(roundLength !== "custom" && roundLength !== "All" && roundLength > poolSize) && (
            <p className="mt-3 text-sm text-red-600">
              ⚠️ Pool only has {formatCount(poolSize, "question")} — choose a smaller round or "All".
            </p>
          )}
        </section>

        {/* YOUR ROUND summary panel - STICKY */}
        <section
          aria-labelledby="your-round-heading"
          className="sticky top-4 z-10 rounded-2xl border-2 border-soma-gold bg-yellow-50 p-5 shadow-[4px_4px_0_#E3A857]"
        >
          <h3 id="your-round-heading" className="flex items-center gap-2 font-display text-xl font-bold text-soma-dark">
            🎟️ YOUR ROUND
          </h3>
          
          <dl className="mt-4 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <dt className="font-semibold text-stone-600">Subject</dt>
              <dd className="font-bold text-soma-dark">
                {selectedSubject === "mixed" ? "Mixed paper (all 6 subjects)" : course.name}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-600">Mode</dt>
              <dd className="font-bold text-soma-dark">
                {MODES.find(m => m.value === selectedMode)?.icon} {MODES.find(m => m.value === selectedMode)?.name}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-600">Questions</dt>
              <dd className="font-bold text-soma-dark">{effectiveRoundLength}</dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-600">Topics</dt>
              <dd className="font-bold text-soma-dark">{selectedTopics.length}</dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-600">Pool</dt>
              <dd className="font-bold text-soma-dark">📚 {formatCount(poolSize, "question")} questions match your topics</dd>
            </div>
            <div className="sm:col-span-2 flex flex-wrap gap-2">
              <label className="flex items-center gap-1.5 text-sm">
                <input
                  type="checkbox"
                  checked={shuffleQuestions}
                  onChange={(e) => setShuffleQuestions(e.target.checked)}
                  className="rounded border-soma-green text-soma-green focus:ring-soma-green"
                />
                Shuffle questions — Random order each round
              </label>
              <label className="flex items-center gap-1.5 text-sm">
                <input
                  type="checkbox"
                  checked={shuffleOptions}
                  onChange={(e) => setShuffleOptions(e.target.checked)}
                  className="rounded border-soma-green text-soma-green focus:ring-soma-green"
                />
                Shuffle answer choices — No repeated letter patterns
              </label>
            </div>
          </dl>

          <div className="mt-4 pt-4 border-t-2 border-soma-gold/50">
            <p className="text-sm font-semibold text-soma-dark">YOUR BEST</p>
            <p className="text-sm text-stone-600">{yourBest}</p>
          </div>

          {/* Start button */}
          <button
            type="button"
            onClick={startHandler}
            disabled={!canStart}
            className="mt-4 w-full rounded-full bg-soma-dark px-6 py-3 font-bold text-white text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-soma-deep transition-colors"
          >
            {startLabel} →
          </button>
          
          {!canStart && (
            <p className="mt-2 text-center text-sm text-stone-500">
              {selectedTopics.length === 0 ? "Select at least one topic" : "Set a valid round length"}
            </p>
          )}
        </section>
      </section>

      {/* ===== STUDY GUIDE ===== */}
      <section aria-labelledby="guide-heading" className="mt-12">
        <h2 id="guide-heading" className="font-display text-2xl font-bold text-soma-dark">Study guide</h2>
        {course.hasNotes ? (
          <div className="mt-4">
            <Link
              href={`/guide/${course.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-soma-green px-5 py-2.5 font-semibold text-white hover:bg-soma-deep transition-colors"
            >
              📚 Open study guide
            </Link>
            <p className="mt-2 max-w-xl text-stone-600">
              Verified study notes organised by topic — key points to remember and common mix-ups.
              Read it all at once or jump to one topic.
            </p>
          </div>
        ) : (
          <div className="mt-4">
            <EmptyState
              title="No study guide yet"
              message="This course has no study guide published yet. When verified notes are ready, they appear here — nothing is filled in to guess."
            />
          </div>
        )}
      </section>

      {/* ===== PAST PAPERS ===== */}
      <section aria-labelledby="past-papers-heading" className="mt-12">
        <h2 id="past-papers-heading" className="font-display text-2xl font-bold text-soma-dark">Past papers</h2>
        <div className="mt-4">
          <EmptyState
            title="No past papers yet"
            message="Real past papers for this course will appear here when verified. They are kept separate from the practice bank — fixed papers with stated marks and time, Section A MCQs plus Section B short answers with model answers."
          />
        </div>
      </section>

      {/* ===== MY RECORD ===== */}
      <section aria-labelledby="record-heading" className="mt-12">
        <h2 id="record-heading" className="font-display text-2xl font-bold text-soma-dark">
          My record in this course
        </h2>
        <div className="mt-4">
          <EmptyState
            title="Not attempted yet"
            message="Your attempts, best score and Revenge list for this course will live here once accounts arrive in Phase 2. Sign-in will be email and password only — and only your username will ever be shown."
          />
        </div>
      </section>
    </div>
  );
}

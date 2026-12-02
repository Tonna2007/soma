import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { allCoursePaths, getCourse, parseLevelSlug, parseSemesterSlug } from "@/lib/api";
import { formatCount } from "@/lib/format";

type CoursePageProps = {
  params: Promise<{ programme: string; levelSlug: string; semesterSlug: string; course: string }>;
};

export const dynamicParams = false;

/** The four launch modes — Study, Test, Flashcards, Study guide. */
const MODES = [
  {
    name: "Study",
    icon: "📖",
    description: "Answer at your own pace. The explanation opens after every question.",
    tag: "No timer · +1 per correct answer",
  },
  {
    name: "Test",
    icon: "🎯",
    description: "No feedback until the end. Answer the full paper, then get your score and review.",
    tag: "No feedback until the end",
  },
  {
    name: "Flashcards",
    icon: "🃏",
    description: "Read the prompt, answer in your head, flip the card, then mark it Got it or Again.",
    tag: "Got it / Again — no score",
  },
  {
    name: "Study guide",
    icon: "📚",
    description: "Every topic written up as key ideas, mix-ups and numbers. Read all at once or one by one.",
    tag: "Prose notes, not questions",
  },
];

/** /programmes/pharmacy/level-200/semester-1/<course> — the heart of Soma. */
export default async function CoursePage({ params }: CoursePageProps) {
  const { programme: programmeSlug, levelSlug: levelParam, semesterSlug: semesterParam, course: courseSlug } =
    await params;
  const levelNumber = parseLevelSlug(levelParam);
  const semesterNumber = parseSemesterSlug(semesterParam);
  const baseHref = `/programmes/${programmeSlug}/${levelParam}/${semesterParam}`;

  let found = null;
  if (levelNumber !== null && semesterNumber !== null) {
    try {
      found = await getCourse(programmeSlug, levelNumber, semesterNumber, courseSlug);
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

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Programmes", href: "/programmes" },
          { label: programme.name, href: `/programmes/${programme.slug}` },
          { label: `Level ${level.level}`, href: `/programmes/${programme.slug}/${levelParam}` },
          { label: `Semester ${semester.semester}`, href: baseHref },
          { label: course.name },
        ]}
      />

      {/* Course header */}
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

      {/* Mode picker — the quiz player lands in Phase 1.2; the modes are shown
          honestly as coming next, never as dead links. */}
      <h2 className="mt-10 font-display text-2xl font-bold text-soma-dark">Choose how to practise</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {MODES.map((mode) => (
          <article
            key={mode.name}
            className="rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26]"
          >
            <h3 className="font-display text-xl font-bold text-soma-dark">
              {mode.icon} {mode.name}
            </h3>
            <p className="mt-1 text-sm text-stone-600">{mode.description}</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-soma-green">
              {mode.tag}
            </p>
            <span className="mt-3 inline-block rounded-full bg-stone-200 px-3 py-1 text-sm font-semibold text-stone-600">
              Quiz player lands in Phase 1.2
            </span>
          </article>
        ))}
      </div>

      {/* Decks / topics inside this course */}
      {course.decks.length > 0 && (
        <section aria-labelledby="decks-heading" className="mt-10">
          <h2 id="decks-heading" className="font-display text-2xl font-bold text-soma-dark">
            Decks in this course
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {course.decks.map((deck) => (
              <li
                key={deck}
                className="rounded-full border-2 border-soma-green bg-white px-4 py-1.5 text-sm font-semibold text-soma-dark"
              >
                {deck}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Study guide / notes */}
      <section aria-labelledby="notes-heading" className="mt-10">
        <h2 id="notes-heading" className="font-display text-2xl font-bold text-soma-dark">
          Study guide
        </h2>
        {course.hasNotes ? (
          <p className="mt-2 max-w-xl text-stone-600">
            This course has verified study notes, organised by topic — key
            points to remember and common mix-ups. The full guide opens with
            the quiz player in Phase 1.2.
          </p>
        ) : (
          <div className="mt-4">
            <EmptyState
              title="No study guide yet"
              message="This course has no study guide published yet. When verified notes are ready, they appear here — nothing is filled in to guess."
            />
          </div>
        )}
      </section>

      {/* My record — needs an account; accounts arrive in Phase 2 */}
      <section aria-labelledby="record-heading" className="mt-10">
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

/** Every course URL the scaffold can render. */
export function generateStaticParams() {
  return allCoursePaths();
}

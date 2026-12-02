import Link from "next/link";
import ErrorState from "@/components/ErrorState";
import ProgrammeCard from "@/components/ProgrammeCard";
import SampleQuiz from "@/components/SampleQuiz";
import { COMING_SOON_PROGRAMME_COUNT } from "@/lib/data";
import { getProgrammes } from "@/lib/api";
import { PAPERS } from "@/lib/papers";
import { formatCount } from "@/lib/format";

/**
 * Home — the front door and the lobby in one.
 * Hero, signed-out guest state, Programmes section, flagship call-out.
 * (Signed-in player card and "Continue where you left off" land with
 * accounts in Phase 2 — see README.)
 */
export default async function HomePage() {
  let programmes;
  try {
    programmes = await getProgrammes();
  } catch {
    return <ErrorState retryHref="/" />;
  }

  const flagship = programmes[0];

  return (
    <div>
      {/* Hero */}
      <section className="rounded-3xl bg-soma-dark px-6 py-12 text-white sm:px-10">
        <p className="text-sm font-bold uppercase tracking-widest text-soma-gold">
          Exam practice · KAAF
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
          Every question. Every course. No surprises.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-white/85">
          Soma is the sum of what campus knows. Pick your programme, level and
          semester, then practise real question banks — Study, Test, Flashcards
          and Study guide.
        </p>
        <Link
          href="/programmes"
          className="mt-8 inline-block rounded-full bg-soma-gold px-6 py-3 font-bold text-soma-dark"
        >
          Start practising →
        </Link>
      </section>

      {/* Signed-out state — guests browse freely; accounts are email + password, straight in */}
      <section
        id="accounts"
        aria-label="Your account"
        className="mt-6 rounded-2xl border-2 border-soma-dark bg-white p-5"
      >
        <h2 className="font-display text-xl font-bold text-soma-dark">
          You&apos;re browsing as a guest
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Browse every course and see the real question counts now. With a
          free account, your XP, best scores and Revenge list follow you from
          phone to phone. Sign-in is email and password only — straight in,
          with no email confirmation step.
        </p>
        <p className="mt-3 flex flex-wrap gap-3">
          <Link
            href="/signup"
            className="rounded-full bg-soma-green px-5 py-2.5 font-bold text-white"
          >
            Create a free account
          </Link>
          <Link
            href="/signin"
            className="rounded-full border-2 border-soma-dark px-5 py-2.5 font-bold text-soma-dark"
          >
            Sign in
          </Link>
        </p>
      </section>

      {/* Guest sample quiz — 2 real questions, no account needed */}
      <SampleQuiz />

      {/* Programmes */}
      <section aria-labelledby="programmes-heading" className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="programmes-heading" className="font-display text-2xl font-bold text-soma-dark">
            Programmes
          </h2>
          <Link href="/programmes" className="text-sm font-semibold text-soma-green underline-offset-2 hover:underline">
            See all programmes →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme) => (
            <ProgrammeCard
              key={programme.slug}
              name={programme.name}
              degree={programme.degree}
              institution={programme.institution}
              description={programme.description}
              courseCount={programme.courseCount}
              questionCount={programme.questionCount}
              href={`/programmes/${programme.slug}`}
            />
          ))}
          {Array.from({ length: COMING_SOON_PROGRAMME_COUNT }).map((_, i) => (
            <ProgrammeCard
              key={`coming-soon-${i}`}
              name="More programmes coming"
              description="Soma grows programme by programme. This space is ready for the next one."
              comingSoon
            />
          ))}
        </div>
      </section>

      {/* Past papers */}
      <section aria-labelledby="papers-heading" className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="papers-heading" className="font-display text-2xl font-bold text-soma-dark">
            Past papers
          </h2>
          <Link href="/past-papers" className="text-sm font-semibold text-soma-green underline-offset-2 hover:underline">
            See all past papers →
          </Link>
        </div>
        <p className="mt-1 max-w-xl text-sm text-stone-600">
          The real papers you sat, kept apart from the practice bank. Write
          them, then check every answer.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {PAPERS.map((paper) => (
            <Link
              key={paper.id}
              href={`/past-papers/${paper.id}`}
              className="block rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26]"
            >
              <p className="font-display text-xl font-bold text-soma-dark">
                {paper.emoji} {paper.courseName} · {paper.title}
              </p>
              <p className="mt-1 text-sm text-stone-600">
                {paper.assessment} · Level {paper.level} · {paper.academicYear}
              </p>
              <p className="mt-2 text-sm font-semibold text-soma-green">
                {paper.blurb} · {paper.marks} marks · {paper.duration}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Flagship call-out */}
      {flagship && (
        <section
          aria-label="Flagship"
          className="mt-10 rounded-2xl border-2 border-soma-gold bg-white p-6"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-soma-green">
            Flagship space
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-soma-dark">
            {flagship.name} · Level 200 · Semester 2
          </h2>
          <p className="mt-2 max-w-xl text-stone-600">
            The next semester&apos;s space is open and ready. No courses are
            listed here until the real course list is confirmed — nothing is
            invented to fill it. Until then, Level 200 Semester 1 holds{" "}
            {formatCount(flagship.courseCount, "course")} with{" "}
            {formatCount(flagship.questionCount, "question")} ready to practise.
          </p>
          <Link
            href="/programmes/pharmacy/level-200/semester-2"
            className="mt-4 inline-block rounded-full bg-soma-green px-5 py-2.5 font-semibold text-white"
          >
            See the flagship space →
          </Link>
        </section>
      )}
    </div>
  );
}

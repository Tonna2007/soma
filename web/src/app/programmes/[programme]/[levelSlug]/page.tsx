import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ErrorState from "@/components/ErrorState";
import { getLevel, levelSlug, parseLevelSlug, semesterSummary } from "@/lib/api";
import { PROGRAMMES } from "@/lib/data";
import { formatCount } from "@/lib/format";

export const dynamicParams = false;

type LevelPageProps = {
  params: Promise<{ programme: string; levelSlug: string }>;
};

/** /programmes/pharmacy/level-200 — semester cards with course counts. */
export default async function LevelPage({ params }: LevelPageProps) {
  const { programme: programmeSlug, levelSlug: slug } = await params;
  const levelNumber = parseLevelSlug(slug);
  const baseHref = `/programmes/${programmeSlug}/${slug}`;

  let found = null;
  if (levelNumber !== null) {
    try {
      found = await getLevel(programmeSlug, levelNumber);
    } catch {
      return (
        <>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Programmes", href: "/programmes" }, { label: "Level" }]} />
          <ErrorState retryHref={baseHref} />
        </>
      );
    }
  }
  if (!found) notFound();
  const { programme, level } = found;

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Programmes", href: "/programmes" },
          { label: programme.name, href: `/programmes/${programme.slug}` },
          { label: `Level ${level.level}` },
        ]}
      />
      <h1 className="font-display text-3xl font-bold text-soma-dark sm:text-4xl">
        {programme.name} · Level {level.level}
      </h1>
      <p className="mt-2 max-w-xl text-stone-600">
        Choose a semester. Semesters with no content yet are shown honestly as
        empty and ready — the shape of your whole programme stays visible.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {level.semesters.map((semester) => {
          const summary = semesterSummary(semester);
          const href = `${baseHref}/semester-${semester.semester}`;
          return (
            <Link
              key={semester.semester}
              href={href}
              className="block rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26] transition-transform hover:-translate-y-0.5"
            >
              <h2 className="font-display text-xl font-bold text-soma-dark">
                Semester {semester.semester}
                {semester.isFlagship && (
                  <span className="ml-2 rounded-full bg-soma-gold px-2 py-0.5 align-middle text-xs font-sans font-bold text-soma-dark">
                    FLAGSHIP
                  </span>
                )}
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                {summary.courseCount === 0
                  ? "No courses yet — this space is ready."
                  : `${formatCount(summary.courseCount, "course")} · ${formatCount(summary.questionCount, "question")} · ${formatCount(summary.flashcardCount, "flashcard")}`}
              </p>
              <span className="mt-4 inline-block rounded-full bg-soma-gold px-3 py-1 text-sm font-bold text-soma-dark">
                Open semester →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** Every level URL the scaffold can render. */
export function generateStaticParams() {
  const params: Array<{ programme: string; levelSlug: string }> = [];
  for (const programme of PROGRAMMES) {
    if (!programme.isLive) continue;
    for (const level of programme.levels) {
      params.push({ programme: programme.slug, levelSlug: levelSlug(level.level) });
    }
  }
  return params;
}

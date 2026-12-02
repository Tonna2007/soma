import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ErrorState from "@/components/ErrorState";
import { getProgramme, levelSummary } from "@/lib/api";
import { PROGRAMMES } from "@/lib/data";
import { formatCount } from "@/lib/format";

export const dynamicParams = false;

type ProgrammePageProps = {
  params: Promise<{ programme: string }>;
};

/** /programmes/pharmacy — level cards, each with live course counts. */
export default async function ProgrammePage({ params }: ProgrammePageProps) {
  const { programme: slug } = await params;

  let programme;
  try {
    programme = await getProgramme(slug);
  } catch {
    return (
      <>
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Programmes", href: "/programmes" }, { label: "Programme" }]} />
        <ErrorState retryHref={`/programmes/${slug}`} />
      </>
    );
  }
  if (!programme) notFound();

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Programmes", href: "/programmes" },
          { label: programme.name },
        ]}
      />
      <h1 className="font-display text-3xl font-bold text-soma-dark sm:text-4xl">
        {programme.name}
      </h1>
      <p className="mt-1 text-sm font-semibold text-soma-green">
        {programme.degree} · {programme.institution}
      </p>
      <p className="mt-2 max-w-xl text-stone-600">{programme.description}</p>

      <h2 className="mt-8 font-display text-2xl font-bold text-soma-dark">Levels</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {programme.levels.map((level) => {
          const summary = levelSummary(level);
          const href = `/programmes/${programme.slug}/level-${level.level}`;
          return (
            <Link
              key={level.level}
              href={href}
              className="block rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26] transition-transform hover:-translate-y-0.5"
            >
              <h3 className="font-display text-xl font-bold text-soma-dark">
                Level {level.level}
              </h3>
              <p className="mt-2 text-sm text-stone-600">
                {summary.courseCount === 0
                  ? "No courses yet — this space is ready."
                  : `${formatCount(summary.courseCount, "course")} · ${formatCount(summary.questionCount, "question")}`}
              </p>
              <span className="mt-4 inline-block rounded-full bg-soma-gold px-3 py-1 text-sm font-bold text-soma-dark">
                Open level →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** Every programme URL the scaffold can render. */
export function generateStaticParams() {
  return PROGRAMMES.filter((p) => p.isLive).map((p) => ({ programme: p.slug }));
}

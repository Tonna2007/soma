import Breadcrumb from "@/components/Breadcrumb";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import ProgrammeCard from "@/components/ProgrammeCard";
import { COMING_SOON_PROGRAMME_COUNT } from "@/lib/data";
import { getProgrammes } from "@/lib/api";

/** /programmes — one live card (Pharmacy) + generic coming-soon slots. */
export default async function ProgrammesPage() {
  let programmes;
  try {
    programmes = await getProgrammes();
  } catch {
    return (
      <>
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Programmes" }]} />
        <ErrorState retryHref="/programmes" />
      </>
    );
  }

  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Programmes" }]} />
      <h1 className="font-display text-3xl font-bold text-soma-dark sm:text-4xl">Programmes</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        Pick the programme you study. Soma grows programme by programme — the
        spaces below are ready for what comes next.
      </p>

      {programmes.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No programmes yet"
            message="No programme is live on Soma right now. Check back soon — the first one is on its way."
            actionHref="/"
            actionLabel="Back to Home"
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
      )}
    </div>
  );
}

import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import CourseCard from "@/components/CourseCard";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import {
  getSemester,
  levelSlug,
  parseLevelSlug,
  parseSemesterSlug,
  semesterSlug,
  semesterSummary,
} from "@/lib/api";
import { PROGRAMMES } from "@/lib/data";
import { formatCount } from "@/lib/format";

export const dynamicParams = false;

type SemesterPageProps = {
  params: Promise<{ programme: string; levelSlug: string; semesterSlug: string }>;
};

/** /programmes/pharmacy/level-200/semester-1 — the semester's course cards. */
export default async function SemesterPage({ params }: SemesterPageProps) {
  const { programme: programmeSlug, levelSlug: levelParam, semesterSlug: semesterParam } =
    await params;
  const levelNumber = parseLevelSlug(levelParam);
  const semesterNumber = parseSemesterSlug(semesterParam);
  const baseHref = `/programmes/${programmeSlug}/${levelParam}/${semesterParam}`;

  let found = null;
  if (levelNumber !== null && semesterNumber !== null) {
    try {
      found = await getSemester(programmeSlug, levelNumber, semesterNumber);
    } catch {
      return (
        <>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Programmes", href: "/programmes" }, { label: "Semester" }]} />
          <ErrorState retryHref={baseHref} />
        </>
      );
    }
  }
  if (!found) notFound();
  const { programme, level, semester } = found;
  const summary = semesterSummary(semester);

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Programmes", href: "/programmes" },
          { label: programme.name, href: `/programmes/${programme.slug}` },
          { label: `Level ${level.level}`, href: `/programmes/${programme.slug}/${levelParam}` },
          { label: `Semester ${semester.semester}` },
        ]}
      />
      <h1 className="font-display text-3xl font-bold text-soma-dark sm:text-4xl">
        {programme.name} · Level {level.level} · Semester {semester.semester}
        {semester.isFlagship && (
          <span className="ml-3 rounded-full bg-soma-gold px-3 py-1 align-middle text-sm font-sans font-bold text-soma-dark">
            FLAGSHIP
          </span>
        )}
      </h1>
      <p className="mt-2 max-w-xl text-stone-600">
        {summary.courseCount === 0
          ? "This semester has no courses yet. The space is open and ready — courses appear here the moment they are confirmed and checked."
          : `${formatCount(summary.courseCount, "course")} · ${formatCount(summary.questionCount, "question")} · ${formatCount(summary.flashcardCount, "flashcard")}`}
      </p>

      {semester.courses.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={
              semester.isFlagship
                ? "The flagship space is open"
                : "No courses yet — this space is ready"
            }
            message={
              semester.isFlagship
                ? "Level 200 Semester 2 is the next semester's space. No course names are listed until the real course list is confirmed — nothing is invented to fill it."
                : "No courses live in this semester yet. When a course is checked and published, it appears here with its real question count."
            }
            actionHref={`/programmes/${programme.slug}/${levelParam}`}
            actionLabel={`Back to Level ${level.level}`}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {semester.courses.map((course) => (
            <CourseCard
              key={course.slug}
              course={course}
              href={`${baseHref}/${course.slug}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** Every semester URL the scaffold can render. */
export function generateStaticParams() {
  const params: Array<{ programme: string; levelSlug: string; semesterSlug: string }> = [];
  for (const programme of PROGRAMMES) {
    if (!programme.isLive) continue;
    for (const level of programme.levels) {
      for (const sem of level.semesters) {
        params.push({
          programme: programme.slug,
          levelSlug: levelSlug(level.level),
          semesterSlug: semesterSlug(sem.semester),
        });
      }
    }
  }
  return params;
}

import Link from "next/link";
import { formatCount } from "@/lib/format";

interface ProgrammeCardProps {
  name: string;
  degree?: string;
  institution?: string;
  description: string;
  courseCount?: number;
  questionCount?: number;
  href?: string;
  /** A slot for a programme that does not exist yet — no name is invented. */
  comingSoon?: boolean;
}

/** One programme card: name, real counts, one clear action. */
export default function ProgrammeCard({
  name,
  degree,
  institution,
  description,
  courseCount,
  questionCount,
  href,
  comingSoon = false,
}: ProgrammeCardProps) {
  if (comingSoon || !href) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-stone-300 bg-white/60 p-5">
        <h3 className="font-display text-xl font-bold text-stone-500">{name}</h3>
        <p className="mt-1 text-sm text-stone-500">{description}</p>
        <span className="mt-4 inline-block rounded-full bg-stone-200 px-3 py-1 text-sm font-semibold text-stone-600">
          Coming soon
        </span>
      </div>
    );
  }

  return (
    <Link
      href={href}
      className="block rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26] transition-transform hover:-translate-y-0.5"
    >
      <h3 className="font-display text-xl font-bold text-soma-dark">
        {name}
        {degree && institution && (
          <span className="mt-1 block text-sm font-sans font-semibold text-soma-green">
            {degree} · {institution}
          </span>
        )}
      </h3>
      <p className="mt-1 text-sm text-stone-600">{description}</p>
      <p className="mt-4 text-sm font-semibold text-soma-green">
        {courseCount !== undefined && formatCount(courseCount, "course")}
        {courseCount !== undefined && questionCount !== undefined && " · "}
        {questionCount !== undefined && formatCount(questionCount, "question")}
      </p>
      <span className="mt-4 inline-block rounded-full bg-soma-gold px-3 py-1 text-sm font-bold text-soma-dark">
        Open programme →
      </span>
    </Link>
  );
}

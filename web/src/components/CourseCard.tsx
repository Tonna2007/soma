import Link from "next/link";
import type { Course } from "@/lib/data";
import { formatCount } from "@/lib/format";

interface CourseCardProps {
  course: Course;
  href: string;
}

/** One course card: plain name only, real counts, one clear action. */
export default function CourseCard({ course, href }: CourseCardProps) {
  return (
    <Link
      href={href}
      className="block rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26] transition-transform hover:-translate-y-0.5"
    >
      <h3 className="font-display text-xl font-bold text-soma-dark">{course.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-stone-600">{course.description}</p>
      <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <div className="flex gap-1">
          <dt className="sr-only">Questions</dt>
          <dd className="font-semibold text-soma-green">
            {formatCount(course.questions, "question")}
          </dd>
        </div>
        <div className="flex gap-1">
          <dt className="sr-only">Flashcards</dt>
          <dd className="text-stone-600">
            {course.flashcards === null
              ? "Flashcards coming soon"
              : formatCount(course.flashcards, "flashcard")}
          </dd>
        </div>
        {course.hasNotes && (
          <div className="flex gap-1">
            <dt className="sr-only">Notes</dt>
            <dd className="text-stone-600">Notes included</dd>
          </div>
        )}
      </dl>
      <span className="mt-4 inline-block rounded-full bg-soma-gold px-3 py-1 text-sm font-bold text-soma-dark">
        Open course →
      </span>
    </Link>
  );
}

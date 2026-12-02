import Link from "next/link";

interface EmptyStateProps {
  title: string;
  message: string;
  /** Where the student goes next — a real page, never a dead end. */
  actionHref?: string;
  actionLabel?: string;
}

/**
 * Honest empty state, designed — never a blank page.
 * Used wherever content is missing: an empty semester, an empty level,
 * a course with no notes yet, a flagship space awaiting its courses.
 */
export default function EmptyState({ title, message, actionHref, actionLabel }: EmptyStateProps) {
  return (
    <section
      aria-label={title}
      className="rounded-2xl border-2 border-dashed border-soma-green/40 bg-white/70 px-6 py-10 text-center"
    >
      <h2 className="font-display text-2xl font-bold text-soma-dark">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-stone-600">{message}</p>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-6 inline-block rounded-full bg-soma-green px-5 py-2.5 font-semibold text-white"
        >
          {actionLabel}
        </Link>
      )}
    </section>
  );
}

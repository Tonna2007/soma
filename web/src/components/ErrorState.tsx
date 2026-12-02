import Link from "next/link";

interface ErrorStateProps {
  title?: string;
  message?: string;
  /** The page to retry — a plain link reloads it. */
  retryHref: string;
}

/**
 * Error state, in plain words, with a retry — never a blank page or a
 * stack trace. If the error keeps happening, the student is told what to do.
 */
export default function ErrorState({
  title = "Something went wrong",
  message = "This page could not be loaded. Check your connection and try again — if it keeps failing, tell us through the Help page once it is live.",
  retryHref,
}: ErrorStateProps) {
  return (
    <section
      role="alert"
      aria-label={title}
      className="rounded-2xl border-2 border-red-800/30 bg-red-50 px-6 py-10 text-center"
    >
      <h2 className="font-display text-2xl font-bold text-red-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-red-900/80">{message}</p>
      <Link
        href={retryHref}
        className="mt-6 inline-block rounded-full bg-soma-green px-5 py-2.5 font-semibold text-white"
      >
        Try again
      </Link>
    </section>
  );
}

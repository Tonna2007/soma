"use client";

import { useEffect } from "react";

/**
 * Global error boundary — catches a failed render anywhere in the app.
 * Plain words + a retry button, never a stack trace.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Logged for the team only — nothing about the student is sent anywhere.
    console.error("Soma page error:", error.message);
  }, [error]);

  return (
    <section
      role="alert"
      className="rounded-2xl border-2 border-red-800/30 bg-red-50 px-6 py-10 text-center"
    >
      <h2 className="font-display text-2xl font-bold text-red-900">Something went wrong</h2>
      <p className="mx-auto mt-2 max-w-md text-red-900/80">
        This page could not be loaded. Check your connection and try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-soma-green px-5 py-2.5 font-semibold text-white"
      >
        Try again
      </button>
    </section>
  );
}

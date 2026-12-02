import Link from "next/link";

/** 404 — routes the student back into the structure instead of dead-ending. */
export default function NotFound() {
  return (
    <section className="rounded-2xl border-2 border-dashed border-soma-green/40 bg-white/70 px-6 py-12 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-soma-green">
        Page not found
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-soma-dark">
        That page isn&apos;t on Soma
      </h1>
      <p className="mx-auto mt-2 max-w-md text-stone-600">
        The link may be mistyped, or the page may not exist yet. Head back into
        the structure — your courses are one tap away.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-soma-green px-5 py-2.5 font-semibold text-white"
        >
          Home
        </Link>
        <Link
          href="/programmes"
          className="rounded-full border-2 border-soma-green px-5 py-2.5 font-semibold text-soma-green"
        >
          Programmes
        </Link>
      </div>
    </section>
  );
}

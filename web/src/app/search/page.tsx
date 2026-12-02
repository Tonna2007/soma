import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { searchAll } from "@/lib/search";

/**
 * Search — course names, topics, guide titles, past papers.
 * Results are grouped by course and point only at real content — nothing
 * is invented. No match says so honestly (§3).
 */
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const groups = query ? searchAll(query) : [];
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Search</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        Search course names, topics, study-guide titles and past papers. Every
        result points at real content — nothing is invented.
      </p>

      <form method="get" action="/search" className="mt-6 flex gap-2" role="search">
        <label htmlFor="search-q" className="sr-only">
          Search Soma
        </label>
        <input
          id="search-q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Try “Biochemistry”, “TCA cycle”, “Mid-Semester”…"
          className="min-w-0 flex-1 rounded-full border-2 border-soma-dark bg-white px-5 py-3 text-base outline-none focus:border-soma-green"
        />
        <button
          type="submit"
          className="rounded-full bg-soma-green px-6 py-3 font-bold text-white"
        >
          Search
        </button>
      </form>

      {query === "" && (
        <div className="mt-8 rounded-2xl border-2 border-soma-dark/20 bg-white p-6">
          <h2 className="font-display text-xl font-bold text-soma-dark">Start with a word</h2>
          <p className="mt-1 text-sm text-stone-600">
            Type a course, a topic or a paper above. Or browse the structure
            instead:
          </p>
          <p className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
            <Link href="/programmes" className="text-soma-green underline-offset-2 hover:underline">
              All programmes →
            </Link>
            <Link
              href="/programmes/pharmacy/level-200/semester-1"
              className="text-soma-green underline-offset-2 hover:underline"
            >
              Level 200 · Semester 1 →
            </Link>
            <Link href="/past-papers" className="text-soma-green underline-offset-2 hover:underline">
              Past papers →
            </Link>
          </p>
        </div>
      )}

      {query !== "" && total === 0 && (
        <div className="mt-8 rounded-2xl border-2 border-soma-dark/20 bg-white p-6">
          <h2 className="font-display text-xl font-bold text-soma-dark">
            No match for “{query}”
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            No match — try the semester page instead.
          </p>
          <p className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
            <Link
              href="/programmes/pharmacy/level-200/semester-1"
              className="text-soma-green underline-offset-2 hover:underline"
            >
              Level 200 · Semester 1 →
            </Link>
            <Link href="/programmes" className="text-soma-green underline-offset-2 hover:underline">
              All programmes →
            </Link>
          </p>
        </div>
      )}

      {total > 0 && (
        <div className="mt-8">
          <p className="text-sm font-semibold text-stone-600">
            {total} {total === 1 ? "result" : "results"} for “{query}”
          </p>
          {groups.map((group) => (
            <section key={group.courseSlug} className="mt-6" aria-label={group.courseName}>
              <h2 className="font-display text-xl font-bold text-soma-dark">
                <Link href={group.courseHref} className="underline-offset-2 hover:underline">
                  {group.courseName}
                </Link>
              </h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={`${item.kind}-${item.label}`}>
                    <Link
                      href={item.href}
                      className="block rounded-2xl border-2 border-soma-dark bg-white p-4 shadow-[3px_3px_0_#0B3D26]"
                    >
                      <p className="text-xs font-bold uppercase tracking-widest text-soma-green">
                        {item.kind === "course"
                          ? "Course"
                          : item.kind === "topic"
                            ? "Topic"
                            : item.kind === "guide"
                              ? "Study guide"
                              : "Past paper"}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-soma-dark">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm text-stone-600">{item.detail}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

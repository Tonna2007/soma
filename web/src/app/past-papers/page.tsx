// /past-papers — the real papers, kept apart from the practice bank.
// Only papers with source data are listed — never an invented paper.
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import EmptyState from "@/components/EmptyState";
import { PAPERS } from "@/lib/papers";

export default function PastPapersPage() {
  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Past papers" },
        ]}
      />
      <h1 className="font-display text-3xl font-bold text-soma-dark sm:text-4xl">Past papers</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        The real papers you sat, kept apart from the practice bank. Write them,
        then check every answer.
      </p>

      {PAPERS.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No past papers yet"
            message="No past paper has been verified and published yet. When a real paper is ready, it appears here — nothing is filled in to guess."
          />
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {PAPERS.map((paper) => (
            <li key={paper.id}>
              <Link
                href={`/past-papers/${paper.id}`}
                className="block rounded-2xl border-2 border-soma-dark bg-white p-5 shadow-[4px_4px_0_#0B3D26]"
              >
                <p className="font-display text-xl font-bold text-soma-dark">
                  {paper.emoji} {paper.courseName} · {paper.title}
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  {paper.assessment} · Level {paper.level} · {paper.academicYear}
                </p>
                <p className="mt-2 text-sm font-semibold text-soma-green">
                  {paper.blurb} · {paper.marks} marks · {paper.duration}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-8 max-w-xl text-sm text-stone-600">
        Past papers are fixed exam papers — no shuffle, no mode, no lives, no
        timer, no score while you write. Section A is checked with “Check
        answers”; written answers are compared with the model answers.
      </p>
    </div>
  );
}

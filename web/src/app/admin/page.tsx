// /admin — Content Manager overview (§3, §7 👑). Not linked from any public
// page. Publishing is a deliberate button that only exists once the API
// lands — until then this is an overview of the real local content plus
// clearly-labelled draft state.
"use client";

import Link from "next/link";
import AdminNav from "@/components/AdminNav";
import Breadcrumb from "@/components/Breadcrumb";
import { PROGRAMMES, countQuestions } from "@/lib/data";
import { BANK } from "@/lib/banks";
import { FLASHCARDS } from "@/lib/flashcards-data";
import { GUIDE } from "@/lib/guide-data";
import { listDraftCourses, listReports, listSubmissions, listUnpublishFlags } from "@/lib/admin";

export default function AdminPage() {
  const programme = PROGRAMMES[0];
  const courses = programme.levels.flatMap((l) =>
    l.semesters.flatMap((s) => s.courses.map((c) => ({ ...c, level: l.level, semester: s.semester }))),
  );
  const drafts = listDraftCourses();
  const flags = listUnpublishFlags();
  const reports = listReports();
  const submissions = listSubmissions();

  const cards = [
    { href: "/admin/courses", title: "Courses", detail: `${courses.length} live in the structure · ${drafts.length} draft${drafts.length === 1 ? "" : "s"} · ${flags.length} flagged for unpublish` },
    { href: "/admin/banks", title: "Question banks", detail: `${BANK.length} questions + 24 on the Study backend · ${FLASHCARDS.length} flashcards · ${GUIDE.length} courses with a study guide` },
    { href: "/admin/reports", title: "Error reports", detail: `${reports.length} on this device · ${reports.length} awaiting review` },
    { href: "/admin/submissions", title: "Submissions", detail: `${submissions.length} queued — the student submission form lands with accounts` },
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Content Manager" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Content Manager</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        Add and check content before it reaches students. Nothing here goes
        live by accident — publishing is a deliberate step, and it only exists
        once the API lands.
      </p>
      <div className="mt-4">
        <AdminNav current="/admin" />
      </div>

      <section aria-label="Content at a glance" className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
          <p className="text-2xl font-bold text-soma-dark">{courses.length} courses</p>
          <p className="text-sm text-stone-600">
            Pharmacy, Level 200 Semester 1 — {countQuestions(programme)} questions in the structure
          </p>
        </div>
        <div className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
          <p className="text-2xl font-bold text-soma-dark">{BANK.length + 24} questions</p>
          <p className="text-sm text-stone-600">
            {BANK.length} in the working bank + 24 Basic Pharmacognosy on the Study backend
          </p>
        </div>
        <div className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
          <p className="text-2xl font-bold text-soma-dark">{FLASHCARDS.length} flashcards</p>
          <p className="text-sm text-stone-600">{GUIDE.length} courses with a study guide</p>
        </div>
        <div className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
          <p className="text-2xl font-bold text-soma-dark">All draft</p>
          <p className="text-sm text-stone-600">
            Seed status is draft until each bank passes the verification gate — counts do not
            appear on any public page until then.
          </p>
        </div>
      </section>

      <section aria-label="Manager sections" className="mt-6 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border-2 border-soma-dark bg-white p-5 hover:border-soma-green"
          >
            <h2 className="font-display text-xl font-bold text-soma-dark">{card.title} →</h2>
            <p className="mt-1 text-sm text-stone-600">{card.detail}</p>
          </Link>
        ))}
      </section>

      {flags.length > 0 && (
        <section aria-label="Flagged for unpublish" className="mt-6 rounded-2xl border-2 border-red-800 bg-white p-5">
          <h2 className="font-display text-xl font-bold text-red-800">Flagged for unpublish</h2>
          <ul className="mt-2 space-y-1 text-sm text-stone-700">
            {flags.map((f) => (
              <li key={f.courseSlug}>
                <strong className="text-soma-dark">{f.courseName}</strong> — {f.reason}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-stone-600">
            These flags take effect when the database lands. The live course pages are untouched until then.
          </p>
        </section>
      )}
    </div>
  );
}

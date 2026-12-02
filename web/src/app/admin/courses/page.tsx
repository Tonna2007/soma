// /admin/courses — the course inventory: add a programme / level / semester /
// course as a DRAFT, preview a course exactly as students see it, and flag a
// course for unpublish. Drafts live on this device only; the live structure
// (src/lib/data.ts) is untouched until the database lands.
"use client";

import { useState } from "react";
import Link from "next/link";
import AdminNav from "@/components/AdminNav";
import Breadcrumb from "@/components/Breadcrumb";
import { PROGRAMMES } from "@/lib/data";
import {
  addDraftCourse,
  clearUnpublishFlag,
  flagUnpublish,
  isFlaggedForUnpublish,
  listDraftCourses,
  listUnpublishFlags,
  removeDraftCourse,
  type DraftCourse,
} from "@/lib/admin";

const LEVELS = [100, 200, 300, 400];

export default function AdminCoursesPage() {
  const programme = PROGRAMMES[0];
  const liveCourses = programme.levels.flatMap((l) =>
    l.semesters.flatMap((s) =>
      s.courses.map((c) => ({ ...c, level: l.level, semester: s.semester })),
    ),
  );
  const [drafts, setDrafts] = useState<DraftCourse[]>(() => listDraftCourses());
  const [flags, setFlags] = useState(() => listUnpublishFlags());
  const [name, setName] = useState("");
  const [level, setLevel] = useState("200");
  const [semester, setSemester] = useState("1");
  const [formError, setFormError] = useState<string | null>(null);
  const [flagging, setFlagging] = useState<string | null>(null);
  const [flagReason, setFlagReason] = useState("");

  function refreshFlags() {
    setFlags(listUnpublishFlags());
  }

  function submitDraft(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setFormError("Give the course a plain name — at least 2 characters, no course code.");
      return;
    }
    const draft = addDraftCourse({
      name: trimmed,
      programmeSlug: programme.slug,
      level: Number(level),
      semester: Number(semester),
    });
    if (!draft) {
      setFormError("The draft could not be saved on this device (storage unavailable).");
      return;
    }
    setDrafts(listDraftCourses());
    setName("");
    setFormError(null);
  }

  function submitFlag(courseSlug: string, courseName: string) {
    if (flagReason.trim().length < 3) return;
    if (!flagUnpublish(courseSlug, courseName, flagReason)) return;
    setFlagging(null);
    setFlagReason("");
    refreshFlags();
  }

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Content Manager", href: "/admin" },
          { label: "Courses" },
        ]}
      />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Courses</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        The live structure plus your drafts. A draft is never published by
        saving it — publishing is a deliberate step once the API lands.
      </p>
      <div className="mt-4">
        <AdminNav current="/admin/courses" />
      </div>

      {/* Live structure */}
      <section aria-labelledby="live-heading" className="mt-6">
        <h2 id="live-heading" className="font-display text-2xl font-bold text-soma-dark">
          Live structure — {liveCourses.length} courses
        </h2>
        <ul className="mt-4 space-y-3">
          {liveCourses.map((c) => {
            const flagged = isFlaggedForUnpublish(c.slug);
            const href = `/programmes/pharmacy/level-${c.level}/semester-${c.semester}/${c.slug}`;
            return (
              <li key={c.slug} className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-bold text-soma-dark">
                    {c.name}{" "}
                    <span className="font-normal text-stone-600">
                      · Level {c.level} · Semester {c.semester} · {c.questions} questions
                      {c.flashcards !== null ? ` · ${c.flashcards} flashcards` : ""}
                    </span>
                  </p>
                  <span className="rounded-full bg-stone-200 px-3 py-1 text-xs font-bold text-stone-700">
                    DRAFT in seed
                  </span>
                </div>
                {flagged && (
                  <p className="mt-2 text-sm font-semibold text-red-800">
                    Flagged for unpublish — {flags.find((f) => f.courseSlug === c.slug)?.reason} (takes effect when
                    the database lands).
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link
                    href={href}
                    className="rounded-full bg-soma-green px-4 py-1.5 text-sm font-bold text-white"
                  >
                    Preview as students see it →
                  </Link>
                  {flagged ? (
                    <button
                      type="button"
                      onClick={() => {
                        clearUnpublishFlag(c.slug);
                        refreshFlags();
                      }}
                      className="rounded-full border-2 border-soma-dark px-4 py-1.5 text-sm font-bold text-soma-dark"
                    >
                      Clear unpublish flag
                    </button>
                  ) : flagging === c.slug ? (
                    <span className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={flagReason}
                        onChange={(e) => setFlagReason(e.target.value)}
                        placeholder="Why unpublish? e.g. answers wrong in topic 3"
                        aria-label="Reason for unpublish"
                        className="rounded-xl border-2 border-soma-dark/30 px-3 py-1.5 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => submitFlag(c.slug, c.name)}
                        disabled={flagReason.trim().length < 3}
                        className="rounded-full bg-red-800 px-4 py-1.5 text-sm font-bold text-white disabled:bg-stone-400"
                      >
                        Flag it
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFlagging(null);
                          setFlagReason("");
                        }}
                        className="text-sm font-semibold text-soma-green underline-offset-2 hover:underline"
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setFlagging(c.slug)}
                      className="rounded-full border-2 border-red-800 px-4 py-1.5 text-sm font-bold text-red-800"
                    >
                      Flag for unpublish
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Add a draft course */}
      <section aria-labelledby="add-heading" className="mt-8">
        <h2 id="add-heading" className="font-display text-2xl font-bold text-soma-dark">
          Add a course (draft)
        </h2>
        <form onSubmit={submitDraft} className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
          <p className="text-sm text-stone-600">
            Drafts are saved on this device only. They enter the live structure
            through the database seed once the API lands — never by saving here.
          </p>
          <div className="mt-3">
            <label htmlFor="draft-name" className="text-sm font-bold text-soma-dark">
              Course name — plain name only, no course code
            </label>
            <input
              id="draft-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g. Basic Pharmacognosy"
              className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
            />
          </div>
          <div className="mt-3 flex gap-3">
            <div className="flex-1">
              <label htmlFor="draft-level" className="text-sm font-bold text-soma-dark">
                Level
              </label>
              <select
                id="draft-level"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
              >
                {LEVELS.map((n) => (
                  <option key={n} value={n}>
                    Level {n}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label htmlFor="draft-semester" className="text-sm font-bold text-soma-dark">
                Semester
              </label>
              <select
                id="draft-semester"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
              >
                <option value="1">Semester 1</option>
                <option value="2">Semester 2</option>
              </select>
            </div>
          </div>
          <p className="mt-3 text-sm text-stone-600">Programme: Pharmacy (PharmD, KAAF) — the only live programme.</p>
          {formError && (
            <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">
              {formError}
            </p>
          )}
          <button type="submit" className="mt-4 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white">
            Save draft course
          </button>
        </form>

        {drafts.length > 0 && (
          <ul className="mt-4 space-y-2">
            {drafts.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-soma-gold bg-amber-50 px-4 py-3 text-sm">
                <span>
                  <strong className="text-soma-dark">{d.name}</strong> · Pharmacy · Level {d.level} · Semester{" "}
                  {d.semester} · <strong>DRAFT</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    removeDraftCourse(d.id);
                    setDrafts(listDraftCourses());
                  }}
                  className="font-semibold text-red-800 underline-offset-2 hover:underline"
                >
                  Discard draft
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

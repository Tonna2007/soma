"use client";

import { useEffect, useState } from "react";
import { PROGRAMMES } from "@/lib/data";

export interface StoredReport {
  id: string;
  courseSlug: string;
  courseName: string;
  reference: string;
  message: string;
  createdAt: string;
  /** Queued on this device until the backend lands — then it is sent to the Content Manager. */
  status: "queued";
}

const REPORTS_KEY = "soma.reports.v1";

function readReports(): StoredReport[] {
  try {
    const raw = window.localStorage.getItem(REPORTS_KEY);
    return raw ? (JSON.parse(raw) as StoredReport[]) : [];
  } catch {
    return [];
  }
}

/**
 * Report a wrong question. Today there is no account and no server yet, so
 * the report is saved on this device with a "queued" state and a clear note
 * that it reaches the Content Manager when the backend lands (Phase 2).
 * The form never pretends a report has reached a human before it has.
 */
export default function ReportForm() {
  const [courseSlug, setCourseSlug] = useState("");
  const [reference, setReference] = useState("");
  const [message, setMessage] = useState("");
  const [reports, setReports] = useState<StoredReport[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setReports(readReports());
  }, []);

  const courses = PROGRAMMES.flatMap((p) =>
    p.levels.flatMap((l) =>
      l.semesters.flatMap((s) => s.courses.map((c) => ({ slug: c.slug, name: c.name }))),
    ),
  );

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const course = courses.find((c) => c.slug === courseSlug);
    if (!course || !message.trim()) return;
    const report: StoredReport = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      courseSlug: course.slug,
      courseName: course.name,
      reference: reference.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
      status: "queued",
    };
    const next = [report, ...readReports()];
    try {
      window.localStorage.setItem(REPORTS_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable — the report cannot be kept; say so below.
      setSaved(false);
      return;
    }
    setReports(next);
    setCourseSlug("");
    setReference("");
    setMessage("");
    setSaved(true);
  }

  return (
    <div>
      <form onSubmit={submit} className="mt-4 rounded-2xl border-2 border-soma-dark bg-white p-5">
        <div>
          <label htmlFor="report-course" className="text-sm font-bold text-soma-dark">
            Course
          </label>
          <select
            id="report-course"
            value={courseSlug}
            onChange={(e) => setCourseSlug(e.target.value)}
            required
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          >
            <option value="">Choose a course…</option>
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-3">
          <label htmlFor="report-reference" className="text-sm font-bold text-soma-dark">
            Which question? (first few words, or its topic)
          </label>
          <input
            id="report-reference"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="e.g. The question about the TCA cycle rate-limit"
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
        </div>
        <div className="mt-3">
          <label htmlFor="report-message" className="text-sm font-bold text-soma-dark">
            What is wrong with it?
          </label>
          <textarea
            id="report-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
            placeholder="e.g. The correct answer should be isocitrate dehydrogenase, and the explanation says the opposite."
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
        </div>
        <button
          type="submit"
          className="mt-4 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white"
        >
          Send report for review
        </button>
        {saved && (
          <p className="mt-3 text-sm font-semibold text-soma-green">
            Saved on this device — queued for the Content Manager. It is sent
            for review when accounts and the backend land in Phase 2.
          </p>
        )}
      </form>

      {reports.length > 0 && (
        <div className="mt-4">
          <h3 className="font-display text-lg font-bold text-soma-dark">
            Your reports on this device
          </h3>
          <ul className="mt-2 space-y-2">
            {reports.map((r) => (
              <li key={r.id} className="rounded-xl border-2 border-soma-dark/20 bg-white p-4 text-sm">
                <p className="font-bold text-soma-dark">
                  {r.courseName}
                  {r.reference ? ` — ${r.reference}` : ""}
                </p>
                <p className="mt-1 text-stone-600">{r.message}</p>
                <p className="mt-1 text-xs font-semibold text-soma-green">
                  Queued for review · {new Date(r.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

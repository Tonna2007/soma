// /admin/reports — review student error reports (§7 POST /courses/:slug/report).
// Reports are read from the same on-device queue the Help form writes
// (soma.reports.v1). Marking one "reviewed" is stored on this device only
// until the API lands — the review reaches the Content Manager's queue
// properly in Phase 2.
"use client";

import { useState } from "react";
import AdminNav from "@/components/AdminNav";
import Breadcrumb from "@/components/Breadcrumb";
import EmptyState from "@/components/EmptyState";
import { formatDate } from "@/lib/format";
import { listReports, listReviewedReportIds, markReportReviewed } from "@/lib/admin";

export default function AdminReportsPage() {
  const [reports] = useState(() => listReports());
  const [reviewed, setReviewed] = useState<string[]>(() => listReviewedReportIds());

  const open = reports.filter((r) => !reviewed.includes(r.id));
  const done = reports.filter((r) => reviewed.includes(r.id));

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Content Manager", href: "/admin" },
          { label: "Error reports" },
        ]}
      />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Error reports</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        What students flagged as wrong. A report must reach a human — these are
        read from the queue on this device until the backend lands, and marking
        one reviewed is stored here only.
      </p>
      <div className="mt-4">
        <AdminNav current="/admin/reports" />
      </div>

      {reports.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No reports on this device yet"
            message="When a student reports a wrong question from the Help page, it lands here with a “queued for review” state. Reports from other devices arrive once the backend lands."
          />
        </div>
      ) : (
        <>
          <p className="mt-6 text-sm font-semibold text-soma-dark">
            {open.length} awaiting review · {done.length} reviewed
          </p>
          <ul className="mt-4 space-y-3">
            {reports.map((r) => {
              const isReviewed = reviewed.includes(r.id);
              return (
                <li key={r.id} className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-soma-dark">
                      {r.courseName}
                      {r.reference ? ` — ${r.reference}` : ""}
                    </p>
                    <span className="text-xs font-semibold text-stone-600">
                      {formatDate(new Date(r.createdAt))} · {isReviewed ? "Reviewed" : "Queued for review"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-stone-700">{r.message}</p>
                  {!isReviewed && (
                    <button
                      type="button"
                      onClick={() => {
                        markReportReviewed(r.id);
                        setReviewed(listReviewedReportIds());
                      }}
                      className="mt-3 rounded-full bg-soma-green px-4 py-1.5 text-sm font-bold text-white"
                    >
                      Mark reviewed
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}

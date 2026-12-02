// /admin/submissions — review student content submissions (§7 POST
// /submissions). Students submit requests and drop material for routine
// checking before it becomes questions; unchecked material never becomes
// questions. No student submission form exists yet — it lands with accounts
// — so this queue is empty until then, and the page says so instead of
// inventing submissions.
"use client";

import { useState } from "react";
import AdminNav from "@/components/AdminNav";
import Breadcrumb from "@/components/Breadcrumb";
import EmptyState from "@/components/EmptyState";
import { formatDate } from "@/lib/format";
import { listSubmissions } from "@/lib/admin";

export default function AdminSubmissionsPage() {
  const [submissions] = useState(() => listSubmissions());

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Content Manager", href: "/admin" },
          { label: "Submissions" },
        ]}
      />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Student submissions</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        Requests and material students drop for routine checking. Unchecked
        material never becomes questions — a submission sits here until an
        editor checks it against the verified material.
      </p>
      <div className="mt-4">
        <AdminNav current="/admin/submissions" />
      </div>

      {submissions.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No submissions yet"
            message="The student submission form lands with accounts (POST /submissions). When a student submits a request or drops material, it queues here with the course, the request text and the file — and stays queued until an editor checks it."
          />
          <div className="mt-4 rounded-2xl border-2 border-soma-dark/20 bg-white p-5 text-sm text-stone-700">
            <h2 className="font-display text-lg font-bold text-soma-dark">What a submission will carry</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Course (if the student picked one) and request text</li>
              <li>An optional file, through a signed upload URL — never a raw file into the API</li>
              <li>Status: queued → checked → accepted or rejected, with a note back to the student</li>
            </ul>
            <p className="mt-2">
              AI drafting is not part of this pipeline — checked material only, decided by a human.
            </p>
          </div>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {submissions.map((s) => (
            <li key={s.id} className="rounded-2xl border-2 border-soma-dark/20 bg-white p-4">
              <p className="font-bold text-soma-dark">
                {s.courseSlug ?? "No course picked"} · {formatDate(new Date(s.createdAt))} · Queued
              </p>
              <p className="mt-2 text-sm text-stone-700">{s.requestText}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

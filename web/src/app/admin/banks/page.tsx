// /admin/banks — question bank inventory + upload a bank for review.
// Uploading only validates the file and stores a summary on this device —
// it never publishes. The bank reaches students through the database seed
// once the API lands, after the verification gate. Editing a bank happens
// in its source file until then; this page shows what is in each bank.
"use client";

import { useState } from "react";
import AdminNav from "@/components/AdminNav";
import Breadcrumb from "@/components/Breadcrumb";
import { PROGRAMMES } from "@/lib/data";
import { flashcardCountForCourse } from "@/lib/flashcards";
import { questionsForCourse, topicsForCourse } from "@/lib/bank";
import { listBankUploads, saveBankUpload, type BankUploadSummary } from "@/lib/admin";

interface BankFileQuestion {
  id?: unknown;
  course?: unknown;
  topic?: unknown;
  type?: unknown;
  q?: unknown;
  opts?: unknown;
  ans?: unknown;
  answer?: unknown;
  why?: unknown;
}

function validateBankFile(
  parsed: unknown,
  courseSlug: string,
): { questions: number; flashcards: number; topics: string[]; errors: string[] } {
  const errors: string[] = [];
  if (!Array.isArray(parsed)) {
    return { questions: 0, flashcards: 0, topics: [], errors: ["The file must be a JSON array of questions."] };
  }
  const topics = new Set<string>();
  let questions = 0;
  parsed.forEach((item, index) => {
    const q = item as BankFileQuestion;
    const where = `Question ${index + 1}`;
    const before = errors.length;
    if (typeof q !== "object" || q === null) {
      errors.push(`${where}: not an object.`);
      return;
    }
    if (typeof q.id !== "string" || q.id.trim() === "") errors.push(`${where}: missing id.`);
    if (q.course !== courseSlug) errors.push(`${where}: course is not this course.`);
    if (typeof q.topic !== "string" || q.topic.trim() === "") errors.push(`${where}: missing topic.`);
    if (typeof q.q !== "string" || q.q.trim() === "") errors.push(`${where}: missing question text.`);
    if (typeof q.why !== "string" || q.why.trim() === "") errors.push(`${where}: missing explanation.`);
    if (q.type === "obj") {
      if (!Array.isArray(q.opts) || q.opts.length !== 4 || q.opts.some((o) => typeof o !== "string")) {
        errors.push(`${where}: multiple-choice questions need exactly 4 text options.`);
      }
      if (typeof q.ans !== "number" || q.ans < 0 || q.ans > 3) {
        errors.push(`${where}: correct option index must be 0–3.`);
      }
    } else if (q.type === "sub") {
      if (typeof q.answer !== "string" || q.answer.trim() === "") {
        errors.push(`${where}: typed-answer questions need an answer.`);
      }
    } else {
      errors.push(`${where}: type must be "obj" or "sub".`);
    }
    if (errors.length === before) {
      questions++;
      if (typeof q.topic === "string") topics.add(q.topic);
    }
  });
  return { questions, flashcards: 0, topics: [...topics], errors: errors.slice(0, 10) };
}

export default function AdminBanksPage() {
  const programme = PROGRAMMES[0];
  const courses = programme.levels.flatMap((l) =>
    l.semesters.flatMap((s) => s.courses),
  );
  const [uploads, setUploads] = useState<BankUploadSummary[]>(() => listBankUploads());
  const [courseSlug, setCourseSlug] = useState(courses[0]?.slug ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setMessage(null);
    setUploadErrors([]);
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      const course = courses.find((c) => c.slug === courseSlug);
      const result = validateBankFile(parsed, courseSlug);
      if (result.errors.length > 0) {
        setUploadErrors(result.errors);
        setMessage(
          `“${file.name}” did not pass validation — ${result.errors.length} problem${result.errors.length === 1 ? "" : "s"} found. Nothing was saved. Fix the file and upload it again.`,
        );
        setBusy(false);
        return;
      }
      const saved = saveBankUpload({
        fileName: file.name,
        courseSlug,
        courseName: course?.name ?? courseSlug,
        questions: result.questions,
        flashcards: 0,
        topics: result.topics,
        errors: [],
      });
      if (!saved) {
        setMessage("The upload summary could not be saved on this device (storage unavailable).");
        setBusy(false);
        return;
      }
      setUploads(listBankUploads());
      setMessage(
        `“${file.name}” passed validation: ${result.questions} questions across ${result.topics.length} topics for ${course?.name ?? courseSlug}. Saved as a draft summary — it does not publish. Hand the file to the seed process after the verification gate.`,
      );
    } catch {
      setMessage(`“${file.name}” is not valid JSON — nothing was saved.`);
    }
    setBusy(false);
  }

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Content Manager", href: "/admin" },
          { label: "Question banks" },
        ]}
      />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Question banks</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        What is in each bank today, and a way to check a new bank file before
        it goes anywhere near students. Uploading validates only — it never
        publishes.
      </p>
      <div className="mt-4">
        <AdminNav current="/admin/banks" />
      </div>

      {/* Inventory */}
      <section aria-labelledby="inventory-heading" className="mt-6">
        <h2 id="inventory-heading" className="font-display text-2xl font-bold text-soma-dark">
          Inventory — working bank
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border-2 border-soma-dark/20 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b-2 border-soma-dark/20 text-soma-dark">
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Questions</th>
                <th className="px-4 py-3">Flashcards</th>
                <th className="px-4 py-3">Topics</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => {
                const topics = topicsForCourse(c.slug);
                return (
                  <tr key={c.slug} className="border-b border-soma-dark/10 last:border-0">
                    <td className="px-4 py-3 font-bold text-soma-dark">{c.name}</td>
                    <td className="px-4 py-3">{questionsForCourse(c.slug).length}</td>
                    <td className="px-4 py-3">{flashcardCountForCourse(c.slug)}</td>
                    <td className="px-4 py-3">{topics.length === 0 ? "—" : topics.join(", ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-stone-600">
          Basic Pharmacognosy has no questions in the working bank — its 24
          live on the Study backend and arrive with the database. Edits to a
          bank happen in its source file until the API lands.
        </p>
      </section>

      {/* Upload */}
      <section aria-labelledby="upload-heading" className="mt-8">
        <h2 id="upload-heading" className="font-display text-2xl font-bold text-soma-dark">
          Check a new bank file
        </h2>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5"
        >
          <div>
            <label htmlFor="bank-course" className="text-sm font-bold text-soma-dark">
              Course this bank is for
            </label>
            <select
              id="bank-course"
              value={courseSlug}
              onChange={(e) => setCourseSlug(e.target.value)}
              className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
            >
              {courses.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-3">
            <label htmlFor="bank-file" className="text-sm font-bold text-soma-dark">
              Bank file (JSON array of questions)
            </label>
            <input
              id="bank-file"
              type="file"
              accept="application/json,.json"
              disabled={busy}
              onChange={(e) => void handleFile(e.target.files?.[0])}
              className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
            />
            <p className="mt-1 text-xs text-stone-500">
              Each question needs an id, topic, type (“obj” or “sub”), question
              text and explanation; multiple-choice needs exactly 4 options and
              a correct index 0–3; typed-answer needs an answer.
            </p>
          </div>
          {message && (
            <p role="status" className="mt-3 rounded-xl bg-soma-dark/5 p-3 text-sm font-semibold text-soma-dark">
              {message}
            </p>
          )}
          {uploadErrors.length > 0 && (
            <ul className="mt-3 space-y-1 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">
              {uploadErrors.map((err, i) => (
                <li key={i}>• {err}</li>
              ))}
            </ul>
          )}
        </form>

        {uploads.length > 0 && (
          <div className="mt-4">
            <h3 className="font-display text-lg font-bold text-soma-dark">Checked uploads (draft summaries)</h3>
            <ul className="mt-2 space-y-2">
              {uploads.map((u) => (
                <li key={u.id} className="rounded-xl border-2 border-soma-gold bg-amber-50 p-4 text-sm">
                  <p className="font-bold text-soma-dark">
                    {u.fileName} — {u.courseName}
                  </p>
                  <p className="mt-1 text-stone-700">
                    {u.questions} questions · {u.topics.length} topics · {new Date(u.uploadedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                  </p>
                  <p className="mt-1 font-semibold text-stone-700">
                    DRAFT — validated only, not published.
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

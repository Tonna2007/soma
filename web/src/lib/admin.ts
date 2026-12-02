// Content Manager — local DRAFT state until the API is wired (§7 GET /admin/*).
// Everything here is labelled DRAFT in the UI. Nothing here publishes:
// publishing is a deliberate button that only exists once the API lands, and
// saving a draft never publishes. Until then the manager works on this
// device only, and every page says so.
//
// - Draft courses: added here, kept in localStorage, NOT in the live structure.
// - Unpublish flags: a course flagged here is marked for unpublish; the flag
//   takes effect when the database lands — the live course page is untouched.
// - Bank uploads: only a summary is stored (file name, counts, errors) — the
//   file itself is re-read from the source when the database lands.
// - Error reports: read from the same key the Help form writes (soma.reports.v1);
//   marking one "reviewed" is stored on this device only.
// - Submissions: read from soma.submissions.v1. No student submission form
//   exists yet (it lands with accounts), so this queue is empty until then —
//   the page says so instead of inventing submissions.
import type { StoredReport } from "@/components/ReportForm";

const DRAFTS_KEY = "soma.admin.drafts.v1";
const UNPUBLISH_KEY = "soma.admin.unpublish.v1";
const BANK_UPLOADS_KEY = "soma.admin.bank-uploads.v1";
const REVIEWED_REPORTS_KEY = "soma.admin.reviewed-reports.v1";
const SUBMISSIONS_KEY = "soma.submissions.v1";

export interface DraftCourse {
  id: string;
  name: string;
  programmeSlug: string;
  level: number;
  semester: number;
  createdAt: string;
  status: "draft";
}

export interface UnpublishFlag {
  courseSlug: string;
  courseName: string;
  reason: string;
  flaggedAt: string;
}

export interface BankUploadSummary {
  id: string;
  fileName: string;
  courseSlug: string;
  courseName: string;
  questions: number;
  flashcards: number;
  topics: string[];
  errors: string[];
  uploadedAt: string;
}

export interface StoredSubmission {
  id: string;
  courseSlug?: string;
  requestText: string;
  createdAt: string;
  status: "queued";
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function newId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// --- Draft courses ----------------------------------------------------------

export function listDraftCourses(): DraftCourse[] {
  return readJson<DraftCourse[]>(DRAFTS_KEY, []);
}

export function addDraftCourse(course: Omit<DraftCourse, "id" | "createdAt" | "status">): DraftCourse | null {
  const draft: DraftCourse = {
    ...course,
    id: newId(),
    createdAt: new Date().toISOString(),
    status: "draft",
  };
  const next = [...listDraftCourses(), draft];
  return writeJson(DRAFTS_KEY, next) ? draft : null;
}

export function removeDraftCourse(id: string): void {
  writeJson(
    DRAFTS_KEY,
    listDraftCourses().filter((d) => d.id !== id),
  );
}

// --- Unpublish flags ----------------------------------------------------------

export function listUnpublishFlags(): UnpublishFlag[] {
  return readJson<UnpublishFlag[]>(UNPUBLISH_KEY, []);
}

export function flagUnpublish(courseSlug: string, courseName: string, reason: string): boolean {
  const flags = listUnpublishFlags().filter((f) => f.courseSlug !== courseSlug);
  flags.push({ courseSlug, courseName, reason: reason.trim(), flaggedAt: new Date().toISOString() });
  return writeJson(UNPUBLISH_KEY, flags);
}

export function clearUnpublishFlag(courseSlug: string): void {
  writeJson(
    UNPUBLISH_KEY,
    listUnpublishFlags().filter((f) => f.courseSlug !== courseSlug),
  );
}

export function isFlaggedForUnpublish(courseSlug: string): boolean {
  return listUnpublishFlags().some((f) => f.courseSlug === courseSlug);
}

// --- Bank uploads -------------------------------------------------------------

export function listBankUploads(): BankUploadSummary[] {
  return readJson<BankUploadSummary[]>(BANK_UPLOADS_KEY, []);
}

export function saveBankUpload(summary: Omit<BankUploadSummary, "id" | "uploadedAt">): BankUploadSummary | null {
  const record: BankUploadSummary = {
    ...summary,
    id: newId(),
    uploadedAt: new Date().toISOString(),
  };
  const next = [record, ...listBankUploads()];
  return writeJson(BANK_UPLOADS_KEY, next) ? record : null;
}

// --- Error reports ------------------------------------------------------------

export function listReports(): StoredReport[] {
  return readJson<StoredReport[]>("soma.reports.v1", []);
}

export function listReviewedReportIds(): string[] {
  return readJson<string[]>(REVIEWED_REPORTS_KEY, []);
}

export function markReportReviewed(id: string): void {
  const ids = listReviewedReportIds();
  if (!ids.includes(id)) writeJson(REVIEWED_REPORTS_KEY, [...ids, id]);
}

// --- Student submissions --------------------------------------------------------

export function listSubmissions(): StoredSubmission[] {
  return readJson<StoredSubmission[]>(SUBMISSIONS_KEY, []);
}

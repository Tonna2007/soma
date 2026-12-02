// Package admin — the Content Manager (/admin/*).
// Scaffolding (Phase 2): the rules are stated here; the handlers are not
// wired yet and return an honest "not yet wired" error until the content
// tables and the audit log land. Every admin write is audited (who, what,
// when — §9 #12). Publishing is a deliberate button — saving a draft never
// publishes. Preview shows a course exactly as students see it.
package admin

// AuditEntry records one admin write.
type AuditEntry struct {
	ActorID   string `json:"actorId"`
	Action    string `json:"action"` // e.g. "publish", "unpublish", "edit_question"
	Target    string `json:"target"` // e.g. "course:basic-pharmacognosy"
	CreatedAt string `json:"createdAt"`
}

// ReportStatus is the lifecycle of a student error report (§7).
type ReportStatus string

const (
	ReportOpen     ReportStatus = "open"
	ReportFixed    ReportStatus = "fixed"
	ReportRejected ReportStatus = "rejected"
)

// SubmissionStatus is the lifecycle of a student content submission (§4.2).
// Unchecked material never becomes questions.
type SubmissionStatus string

const (
	SubmissionQueued   SubmissionStatus = "queued"
	SubmissionChecking SubmissionStatus = "checking"
	SubmissionAccepted SubmissionStatus = "accepted"
	SubmissionRejected SubmissionStatus = "rejected"
)

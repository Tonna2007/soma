// Package attempts — server-owned attempts, answers, scoring, Revenge.
// Scaffolding (Phase 2): the rules are stated here and enforced server-side
// when wired (migrations 004). Handlers return an honest "not yet wired"
// error until then. The browser never scores and never awards XP — the
// finish endpoint is the only place XP is awarded (§7).
package attempts

// Mode is one of the four launch modes. No lives, no countdown, no game
// modes at launch (§4).
type Mode string

const (
	ModeStudy     Mode = "study"
	ModeTest      Mode = "test"
	ModeFlashcard Mode = "flashcards"
	ModeGuide     Mode = "guide"
)

// Attempt is a server-owned round. The server owns the question list.
type Attempt struct {
	ID        string
	UserID    string
	CourseID  string
	Mode      Mode
	Status    string // "in_progress", "finished", "abandoned"
	Score     *int
	Total     int
	Accuracy  *float64
	TimeSec   *int
	MaxCombo  int
	XPEarned  int
	StartedAt string
}

// Finish is idempotent on the attempt id: a double-tap on "Finish" must not
// award XP twice (§7). The primary key (attempt_id, question_id) on
// attempt_answers enforces one answer per attempt+question (§8.1) — a
// second submit of the same answer returns the first result, no double XP
// (§9 #7).
//
// Scoring: +1 per correct answer, 0 for a wrong answer, no negative marking.
// Correct answers are never returned for an unfinished attempt (§9 #6);
// the only exception is Study mode, per answer, after the student has
// answered that question.

// Package content — programmes, levels, semesters, courses, questions,
// flashcards, notes, past papers, search.
// Scaffolding (Phase 2): the shapes match the API in §7 and the tables in
// §8.1. Handlers are not wired yet — they return an honest "not yet wired"
// error until the content tables (migrations 001–002) are seeded.
// Plain course names only. No codes, no lecturer names, no source naming.
package content

// CourseSummary is what list endpoints return: real counts only, no codes.
type CourseSummary struct {
	Slug           string `json:"slug"`
	Name           string `json:"name"`
	QuestionCount  int    `json:"questionCount"`
	FlashcardCount int    `json:"flashcardCount"`
	HasNotes       bool   `json:"hasNotes"`
	// Best is the signed-in student's best score, or nil for guests.
	Best *BestScore `json:"best"`
}

// BestScore counts only after rounds of 5+ questions (ia-pratice rule).
type BestScore struct {
	Percent int    `json:"percent"`
	Correct int    `json:"correct"`
	Total   int    `json:"total"`
	Date    string `json:"date"`
}

// Question is what the server sends for a round. It NEVER contains the
// correct answer or an explanation for an unfinished attempt (§9 #6) —
// those travel only through the per-answer response (Study) or the finish
// response (Test).
type Question struct {
	ID      string   `json:"id"`
	Course  string   `json:"course"`
	Topic   string   `json:"topic"`
	Type    string   `json:"type"` // "mcq" or "typed"
	Prompt  string   `json:"prompt"`
	Options []string `json:"options,omitempty"`
}

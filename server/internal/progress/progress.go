// Package progress — XP, best scores, accuracy over time, Revenge lists,
// flashcard state.
// Scaffolding (Phase 2): the shapes match GET /me/progress and
// GET /me/revenge in §7. Handlers are not wired yet — they return an honest
// "not yet wired" error until the users/attempts tables (migrations 003–004)
// are live. XP level is computed, never stored: FLOOR(xp / 200) + 1 (§8.1).
package progress

// Progress is what GET /me/progress returns.
type Progress struct {
	XP         int               `json:"xp"`
	XPLevel    int               `json:"xpLevel"`
	XPToNext   int               `json:"xpToNext"`
	Attempts   []AttemptSummary  `json:"attemptsByCourse"`
	BestScores []BestScore       `json:"bestScores"`
	Revenge    map[string]int    `json:"revengeCountsByCourse"`
	Flashcards []FlashcardStatus `json:"flashcardProgress"`
}

type AttemptSummary struct {
	CourseSlug string  `json:"courseSlug"`
	Attempts   int     `json:"attempts"`
	Best       int     `json:"bestPercent"`
	Accuracy   float64 `json:"accuracy"`
}

type BestScore struct {
	CourseSlug string `json:"courseSlug"`
	Mode       string `json:"mode"`
	Percent    int    `json:"percent"`
	Correct    int    `json:"correct"`
	Total      int    `json:"total"`
	Date       string `json:"date"`
}

// FlashcardStatus tracks one deck's Got it / Again marks.
type FlashcardStatus struct {
	CourseSlug string `json:"courseSlug"`
	Known      int    `json:"known"`
	Learning   int    `json:"learning"`
	Total      int    `json:"total"`
}

// RevengeQuestion is a missed question, returned only after its attempt
// finished (GET /me/revenge). Only the server clears it, only after a
// correct answer in a later run (§4.1).
type RevengeQuestion struct {
	QuestionID string `json:"questionId"`
	CourseSlug string `json:"courseSlug"`
	Prompt     string `json:"prompt"`
}

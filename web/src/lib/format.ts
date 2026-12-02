// One formatting rule each — every page uses these, nothing formats inline.

/** "1 question" / "473 questions" / "0 courses". */
export function formatCount(count: number, singular: string, plural?: string): string {
  const word = count === 1 ? singular : (plural ?? `${singular}s`);
  return `${count} ${word}`;
}

/** XP level is computed, never stored: 200 XP = one XP level. */
export function xpLevel(xp: number): {
  level: number;
  xpIntoLevel: number;
  xpToNextLevel: number;
} {
  const safeXp = Math.max(0, Math.floor(xp));
  return {
    level: Math.floor(safeXp / 200) + 1,
    xpIntoLevel: safeXp % 200,
    xpToNextLevel: 200 - (safeXp % 200),
  };
}

/** "Dec 1" — short month + day, no year (results are always recent). */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { month: "short", day: "numeric" });
}

/** Seconds → "1:18". */
export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/** "75%" from correct / total; 0% when there is nothing to score. */
export function formatPercent(correct: number, total: number): string {
  if (total <= 0) return "0%";
  return `${Math.round((correct / total) * 100)}%`;
}

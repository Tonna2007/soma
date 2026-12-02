// Study guide helpers — reads the generated guide data (src/lib/guide-data.ts).
// TEMPORARY Phase 1 fallback: the guide lives in this file until the Go API +
// Postgres database land (Phase 2). Every sentence in the guide comes from a
// verified bank explanation or a bank question's own options — nothing is
// invented (see the header of guide-data.ts). A course with no bank questions
// has no guide topics, and its guide page says so honestly.
import { GUIDE, type GuideCourse, type GuideTopic } from "./guide-data";

export type { GuideCourse, GuideTopic };

/** Guide topics for one course, in bank order. Empty when the course has no guide. */
export function guideForCourse(courseSlug: string): GuideTopic[] {
  return GUIDE.find((g) => g.course === courseSlug)?.topics ?? [];
}

/** Whether this course has any guide content at all. */
export function hasGuide(courseSlug: string): boolean {
  return guideForCourse(courseSlug).length > 0;
}

/** Course slugs that have guide content. */
export function coursesWithGuide(): string[] {
  return GUIDE.filter((g) => g.topics.length > 0).map((g) => g.course);
}

/** Total key points in a course's guide. */
export function guideKeyPointCount(courseSlug: string): number {
  return guideForCourse(courseSlug).reduce((n, t) => n + t.keyPoints.length, 0);
}

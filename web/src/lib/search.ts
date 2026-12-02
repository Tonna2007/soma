// Search — course names, topics, guide titles, past papers.
// TEMPORARY Phase 1 fallback: searches the local bank/guide/paper data
// until the Go API + Postgres database land (Phase 2), when this becomes
// GET /search?q=… (§7). Nothing is invented: every result points at a real
// course, a real guide topic, or a real past paper. No match returns an
// empty list and the page says so honestly.
import { PROGRAMMES, type Course } from "./data";
import { GUIDE } from "./guide-data";
import { PAPERS } from "./papers-data";

export type SearchItemKind = "course" | "topic" | "guide" | "paper";

export interface SearchItem {
  kind: SearchItemKind;
  /** Short label shown in the result. */
  label: string;
  /** One line of detail (counts, topic, marks). */
  detail: string;
  href: string;
}

export interface SearchGroup {
  courseSlug: string;
  courseName: string;
  courseHref: string;
  items: SearchItem[];
}

interface CourseLocation {
  programmeSlug: string;
  level: number;
  semester: number;
  course: Course;
}

function allCourseLocations(): CourseLocation[] {
  const out: CourseLocation[] = [];
  for (const programme of PROGRAMMES) {
    for (const level of programme.levels) {
      for (const semester of level.semesters) {
        for (const course of semester.courses) {
          out.push({ programmeSlug: programme.slug, level: level.level, semester: semester.semester, course });
        }
      }
    }
  }
  return out;
}

function courseHref(loc: CourseLocation): string {
  return `/programmes/${loc.programmeSlug}/level-${loc.level}/semester-${loc.semester}/${loc.course.slug}`;
}

/** Words of the query, lower-cased. Empty query returns []. */
function queryWords(query: string): string[] {
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
}

/** Every word must appear in the haystack (plain substring match). */
function matches(haystack: string, words: string[]): boolean {
  const hay = haystack.toLowerCase();
  return words.every((w) => hay.includes(w));
}

/** Search the whole launch bank. Grouped by course, in programme order. */
export function searchAll(query: string): SearchGroup[] {
  const words = queryWords(query);
  if (words.length === 0) return [];

  const groups = new Map<string, SearchGroup>();
  const getGroup = (courseSlug: string, courseName: string, courseHref: string): SearchGroup => {
    let group = groups.get(courseSlug);
    if (!group) {
      group = { courseSlug, courseName, courseHref, items: [] };
      groups.set(courseSlug, group);
    }
    return group;
  };

  // 1. Course names, descriptions, deck/topic names.
  for (const loc of allCourseLocations()) {
    const { course } = loc;
    const href = courseHref(loc);
    const group = getGroup(course.slug, course.name, href);
    if (matches(`${course.name} ${course.description}`, words)) {
      group.items.push({
        kind: "course",
        label: course.name,
        detail: `${course.questions} questions${course.flashcards !== null ? ` · ${course.flashcards} flashcards` : ""}`,
        href,
      });
    }
    for (const deck of course.decks) {
      if (matches(deck, words)) {
        group.items.push({
          kind: "topic",
          label: deck,
          detail: `Topic in ${course.name}`,
          href,
        });
      }
    }
  }

  // 2. Guide topics (study-guide titles) — one result per matching topic.
  for (const guideCourse of GUIDE) {
    const loc = allCourseLocations().find((l) => l.course.slug === guideCourse.course);
    const courseName =
      loc?.course.name ??
      guideCourse.course
        .split("-")
        .map((w) => w[0]?.toUpperCase() + w.slice(1))
        .join(" ");
    const href = loc ? `/guide?course=${guideCourse.course}` : "/programmes";
    const group = getGroup(guideCourse.course, courseName, loc ? courseHref(loc) : href);
    for (const topic of guideCourse.topics) {
      if (matches(topic.name, words)) {
        group.items.push({
          kind: "guide",
          label: topic.name,
          detail: `Study guide · ${topic.questionCount} questions · ${courseName}`,
          href,
        });
      }
    }
  }

  // 3. Past papers — by course name and paper title.
  for (const paper of PAPERS) {
    if (!matches(`${paper.courseName} ${paper.title}`, words)) continue;
    const loc = allCourseLocations().find((l) => l.course.slug === paper.courseSlug);
    const group = getGroup(
      paper.courseSlug,
      paper.courseName,
      loc ? courseHref(loc) : `/past-papers/${paper.id}`,
    );
    group.items.push({
      kind: "paper",
      label: `${paper.courseName} · ${paper.title}`,
      detail: `${paper.marks} marks · ${paper.duration}`,
      href: `/past-papers/${paper.id}`,
    });
  }

  return [...groups.values()].filter((g) => g.items.length > 0);
}

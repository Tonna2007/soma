// Quiz page inner — client component (reads the round spec from the URL).
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import QuizPlayer from "@/components/QuizPlayer";
import EmptyState from "@/components/EmptyState";
import LoadingState from "@/components/LoadingState";
import {
  buildRound,
  getBest,
  getRevenge,
  saveAttempt,
  saveBest,
  scoreRound,
  updateRevenge,
  type QuizMode,
  type RoundSpec,
  type StoredAttempt,
  type StudentAnswer,
} from "@/lib/quiz";
import { getCourse } from "@/lib/api";
import { coursesWithBank } from "@/lib/bank";

function QuizInner() {
  const params = useSearchParams();
  const router = useRouter();
  const [courseName, setCourseName] = useState<string | null>(null);
  const [backHref, setBackHref] = useState("/programmes");
  const [ready, setReady] = useState(false);

  const courseParam = params.get("course") ?? "";
  const programmeSlug = params.get("p") ?? "pharmacy";
  const levelNumber = Number(params.get("l") ?? "200") || 200;
  const semesterNumber = Number(params.get("s") ?? "1") || 1;
  const levelSlug = `level-${levelNumber}`;
  const semesterSlug = `semester-${semesterNumber}`;
  const mode = (params.get("mode") === "test" ? "test" : "study") as QuizMode;
  const topics = useMemo(
    () =>
      (params.get("topics") ?? "")
        .split(",")
        .filter(Boolean)
        .map((t) => decodeURIComponent(t)),
    [params],
  );
  const countParam = params.get("count") ?? "10";
  const count = countParam === "all" ? "all" : Math.max(1, Number(countParam) || 10);
  const shuffleQuestions = params.get("sq") !== "0";
  const shuffleOptions = params.get("so") !== "0";
  const revenge = params.get("revenge") === "1";
  const mixed = courseParam === "mixed";

  const courses = useMemo(() => {
    if (!mixed) return [courseParam];
    const listed = (params.get("courses") ?? "").split(",").filter(Boolean);
    return listed.length > 0 ? listed : coursesWithBank();
  }, [mixed, courseParam, params]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (mixed) {
        setCourseName("Mixed paper");
        setBackHref(`/programmes/${programmeSlug}/${levelSlug}/${semesterSlug}`);
      } else {
        // Resolve the plain course name from the structure (no codes, ever).
        const found = await getCourse(programmeSlug, levelNumber, semesterNumber, courseParam);
        if (!cancelled) {
          setCourseName(found?.course.name ?? courseParam);
          setBackHref(`/programmes/${programmeSlug}/${levelSlug}/${semesterSlug}/${courseParam}`);
        }
      }
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [mixed, courseParam, programmeSlug, levelNumber, semesterNumber, levelSlug, semesterSlug]);

  const round = useMemo(() => {
    if (!ready) return null;
    const onlyIds = revenge && !mixed ? getRevenge(courseParam) : undefined;
    return buildRound({
      courses,
      topics,
      mode,
      count,
      shuffleQuestions,
      shuffleOptions,
      onlyIds,
    });
  }, [ready, courses, topics, mode, count, shuffleQuestions, shuffleOptions, revenge, mixed, courseParam]);

  function finish(answers: Record<string, StudentAnswer>, timeSec: number) {
    if (!round || !courseName) return;
    const result = scoreRound(round.questions, round.key, answers);
    const previousBest = getBest(mixed ? "mixed" : courseParam, mode);
    const best = saveBest(mixed ? "mixed" : courseParam, mode, result);
    const correctIds = round.questions
      .filter((q) => result.missedIds.indexOf(q.id) === -1)
      .map((q) => q.id);
    if (!mixed) updateRevenge(courseParam, result.missedIds, correctIds);
    const spec: RoundSpec = {
      courseSlug: courseParam,
      courses,
      topics,
      mode,
      count,
      shuffleQuestions,
      shuffleOptions,
      revenge,
    };
    const attempt: StoredAttempt = {
      id: `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
      courseSlug: courseParam,
      courseName,
      mode,
      questions: round.questions,
      key: round.key,
      answers,
      result,
      timeSec,
      dateISO: new Date().toISOString(),
      isNewBest: !!best && (!previousBest || best.percent > previousBest.percent) && result.total >= 5,
      spec,
    };
    saveAttempt(attempt);
    router.push(`/results/${attempt.id}`);
  }

  // Loading is gated on the round being built — never on `courseName`.
  // A bare /quiz visit (no ?course=) resolves to an empty course name,
  // which is falsy, so the old `!ready || !round || !courseName` gate never
  // cleared and the page sat on the loading skeleton forever. A missing
  // course is a finished lookup with nothing to play, not a load in
  // progress.
  if (!ready || !round) return <LoadingState />;

  if (!courseName) {
    return (
      <EmptyState
        title="Pick a course first"
        message="A quiz round starts from a course — open a course and choose Study or Test, or browse your courses to pick one."
        actionHref={`/programmes/${programmeSlug}/${levelSlug}/${semesterSlug}`}
        actionLabel="Browse courses"
      />
    );
  }

  if (round.questions.length === 0) {
    return (
      <EmptyState
        title="No questions match"
        message={
          revenge
            ? "Your Revenge list for this course is empty — answer a question wrong in a round and it lands here."
            : "No questions match the topics you picked. Go back and choose at least one topic."
        }
      />
    );
  }

  return (
    <QuizPlayer
      courseName={courseName}
      mode={mode}
      questions={round.questions}
      answerKey={round.key}
      onFinish={finish}
    />
  );
}

export default QuizInner;

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { NextRequest, NextResponse } from "next/server";

interface SourceQuestion {
  t: string;
  s: string;
  d: string;
  q: string;
  o?: string[];
  a?: number;
  e?: string;
}

interface SourceSubject {
  id: string;
  title: string;
  topics: string[];
  questions: SourceQuestion[];
}

const SOURCE_FILES: Record<string, string> = {
  "physical-chemistry": "ksp201.js",
  "basic-pharmacognosy": "ksp203.js",
  "biochemistry-3": "ksp205.js",
  "pharmaceutical-microbiology": "ksp208.js",
  "pathophysiology": "ksp209.js",
  "introduction-to-french": "french.js",
};

function loadSubject(slug: string): SourceSubject | null {
  const file = SOURCE_FILES[slug];
  if (!file) return null;
  const sourcePath = path.resolve(process.cwd(), "..", "data", file);
  const context: { window: { SUBJECTS?: SourceSubject[] } } = { window: {} };
  vm.runInNewContext(fs.readFileSync(sourcePath, "utf8"), context, { filename: sourcePath });
  return context.window.SUBJECTS?.[0] ?? null;
}

function shuffle<T>(items: T[], enabled: boolean): T[] {
  const copy = [...items];
  if (!enabled) return copy;
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const course = search.get("course") ?? "";
  const subject = search.get("subject") ?? course;
  const topics = (search.get("topics") ?? "").split(",").filter(Boolean);
  const count = Math.min(1000, Math.max(1, Number(search.get("count") || 5)));
  const shuffleQuestions = search.get("shuffleQ") !== "false";
  const shuffleOptions = search.get("shuffleO") !== "false";

  const slugs = subject === "mixed" ? Object.keys(SOURCE_FILES) : [course];
  const questions = slugs.flatMap((slug) => {
    const source = loadSubject(slug);
    if (!source) return [];
    return source.questions
      .filter((q) => topics.length === 0 || topics.includes(q.t))
      .map((q, index) => {
        const id = `${slug}:${source.questions.indexOf(q)}`;
        const options = shuffleOptions && q.o ? shuffle(q.o, true) : (q.o ?? []);
        const correctOption = q.o?.[q.a ?? -1];
        const correctIndex = correctOption ? options.indexOf(correctOption) : -1;
        return {
          id,
          topic: q.t,
          subject: source.title,
          prompt: q.q,
          options,
          correctIndex,
          type: "mcq" as const,
          sampleAnswer: undefined,
        };
      });
  });

  const selected = shuffle(questions, shuffleQuestions).slice(0, count);
  return NextResponse.json({
    questions: selected.map(({ correctIndex, ...question }) => question),
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const id = typeof body.questionId === "string" ? body.questionId : "";
  const answer = body.answer;
  const [slug, indexText] = id.split(":");
  const source = loadSubject(slug);
  const questionIndex = Number(indexText);
  const question = source?.questions[questionIndex];
  if (!source || !question || !question.o) {
    return NextResponse.json({ error: "Question not found", code: "QUESTION_NOT_FOUND" }, { status: 404 });
  }

  const correctIndex = question.a ?? -1;
  const correctAnswer = question.o[correctIndex] ?? null;
  const answerIndex = typeof answer === "number"
    ? answer
    : question.o.findIndex((option) => option === answer);

  return NextResponse.json({
    correct: answerIndex >= 0 && answerIndex === correctIndex,
    explanation: question.e ?? null,
    correctAnswer,
  });
}

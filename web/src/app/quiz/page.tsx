"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { formatCount } from "@/lib/format";

interface Question {
  id: string;
  topic: string;
  subject: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  type: "mcq" | "typed";
  acceptedAnswers?: string[];
  sampleAnswer?: string;
}

interface AttemptState {
  questions: Question[];
  answers: (number | string | null)[];
  currentIndex: number;
  startTime: number;
  mode: "study" | "test" | "flashcards" | "guide";
  subject: string;
  courseName: string;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  isFinished: boolean;
  showExplanation: boolean;
  lastAnswerCorrect: boolean | null;
  speechRate: number;
  elapsedSeconds: number;
}

const SPEECH_RATES = [0.8, 1.0, 1.25, 1.5];
const SPEECH_LABELS = ["Slow 0.8×", "Normal 1.0×", "Fast 1.25×", "Faster 1.5×"];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function loadQuestionsFromSource(courseSlug: string, subject: string, topics: string[], count: number, shuffleQ: boolean, shuffleO: boolean): Question[] {
  // Replaced below: the client fetches real questions from /api/questions.
  void courseSlug;
  void subject;
  void topics;
  void count;
  void shuffleQ;
  void shuffleO;
  return [];
}

export default function QuizPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Parse URL params
  const courseSlug = searchParams.get("course") || "";
  const subject = searchParams.get("subject") || "";
  const topicsParam = searchParams.get("topics") || "";
  const mode = (searchParams.get("mode") || "study") as "study" | "test" | "flashcards" | "guide";
  const countParam = searchParams.get("count") || "5";
  const shuffleQ = searchParams.get("shuffleQ") !== "false";
  const shuffleO = searchParams.get("shuffleO") !== "false";
  
  const topics = topicsParam ? topicsParam.split(",") : [];
  const totalQuestions = countParam === "All" ? 999 : parseInt(countParam, 10) || 5;
  
  // Course name mapping
  const courseNames: Record<string, string> = {
    "physical-chemistry": "Physical Chemistry",
    "basic-pharmacognosy": "Basic Pharmacognosy",
    "biochemistry-3": "Biochemistry III",
    "pharmaceutical-microbiology": "Pharmaceutical Microbiology",
    "pathophysiology": "Pathophysiology",
    "introduction-to-french": "Introduction to French",
  };
  
  const courseName = courseNames[courseSlug] || courseSlug;
  const displaySubject = subject === "mixed" ? "Mixed paper" : courseName;
  
  // State
  const [state, setState] = useState<AttemptState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [speechRateIndex, setSpeechRateIndex] = useState(1); // Normal 1.0x
  const elapsedRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  
  // Initialize attempt
  useEffect(() => {
    let cancelled = false;
    const initialize = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({
          course: courseSlug,
          subject,
          topics: topicsParam,
          count: countParam,
          shuffleQ: shuffleQ.toString(),
          shuffleO: shuffleO.toString(),
        });
        const response = await fetch(`/api/questions?${params.toString()}`);
        if (!response.ok) throw new Error("Could not load questions");
        const payload = await response.json() as { questions: Array<Omit<Question, "correctIndex" | "explanation"> & { correctIndex?: number }> };
        const questions: Question[] = payload.questions.map((question) => ({
          ...question,
          correctIndex: -1,
          explanation: undefined,
        }));
        if (cancelled) return;
        const actualCount = Math.min(totalQuestions === 999 ? questions.length : totalQuestions, questions.length);
        const selectedQuestions = questions.slice(0, actualCount);

        setState({
          questions: selectedQuestions,
          answers: new Array(selectedQuestions.length).fill(null),
          currentIndex: 0,
          startTime: Date.now(),
          mode,
          subject: displaySubject,
          courseName,
          totalQuestions: selectedQuestions.length,
          answeredCount: 0,
          correctCount: 0,
          isFinished: false,
          showExplanation: false,
          lastAnswerCorrect: null,
          speechRate: SPEECH_RATES[speechRateIndex],
          elapsedSeconds: 0,
        });
      } catch {
        setState(null);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    initialize();
    return () => { cancelled = true; };
  }, [courseSlug, subject, topicsParam, mode, countParam, totalQuestions, shuffleQ, shuffleO]);
  
  // Timer
  useEffect(() => {
    if (!state || state.isFinished) return;
    
    timerRef.current = setInterval(() => {
      setState(prev => prev ? {
        ...prev,
        elapsedSeconds: Math.floor((Date.now() - prev.startTime) / 1000)
      } : null);
    }, 1000);
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state?.isFinished]);
  
  // Speech synthesis
  const speak = useCallback((text: string) => {
    if (typeof window === "undefined") return;
    if (speechRef.current) window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = SPEECH_RATES[speechRateIndex];
    utterance.volume = 1;
    utterance.pitch = 1;
    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [speechRateIndex]);
  
  const currentQuestion = state?.questions[state.currentIndex];
  const progress = state ? ((state.currentIndex + 1) / state.totalQuestions) * 100 : 0;
  const paceTarget = state ? state.totalQuestions * 60 : 0; // 1 min per question
  const paceRemaining = paceTarget - (state?.elapsedSeconds || 0);
  
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-stone-200 rounded w-1/3 mx-auto"></div>
          <div className="h-4 bg-stone-200 rounded w-1/2 mx-auto"></div>
          <div className="h-64 bg-stone-200 rounded"></div>
        </div>
      </div>
    );
  }
  
  if (!state) return null;
  
  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (state.isFinished || state.mode === "flashcards" || state.mode === "guide") return;
      
      if (e.key >= "1" && e.key <= "4" && !state.showExplanation) {
        const idx = parseInt(e.key, 10) - 1;
        if (currentQuestion && currentQuestion.type === "mcq" && idx < currentQuestion.options.length) {
          handleAnswer(idx);
        }
      } else if (e.key === "Enter" && state.showExplanation) {
        handleNext();
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state.isFinished, state.mode, state.showExplanation, state.currentIndex]);
  
  const handleAnswer = (answerIndex: number | string) => {
    if (state.isFinished || state.showExplanation) return;

    const question = state.questions[state.currentIndex];
    if (!question) return;

    void (async () => {
      const selectedAnswer = typeof answerIndex === "number" ? question.options[answerIndex] : String(answerIndex);
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: question.id, answer: selectedAnswer }),
      });
      if (!response.ok) return;
      const result = await response.json() as { correct: boolean; explanation: string | null; correctAnswer: string | null };

      setState((prev) => {
        if (!prev) return null;
        const newAnswers = [...prev.answers];
        newAnswers[prev.currentIndex] = answerIndex;
        return {
          ...prev,
          answers: newAnswers,
          correctCount: result.correct ? prev.correctCount + (prev.answers[prev.currentIndex] === null ? 1 : 0) : prev.correctCount,
          answeredCount: prev.answers[prev.currentIndex] === null ? prev.answeredCount + 1 : prev.answeredCount,
          showExplanation: prev.mode === "study",
          lastAnswerCorrect: result.correct,
          questions: prev.questions.map((item, index) => index === prev.currentIndex
            ? { ...item, correctIndex: item.options.indexOf(result.correctAnswer ?? ""), explanation: result.explanation ?? undefined }
            : item),
        };
      });

      if (state.mode === "study") {
        setTimeout(() => speak(result.correct ? "Correct" : `The correct answer is ${result.correctAnswer ?? ""}`), 500);
      }
    })();
  };
  
  const handleNext = () => {
    if (state.currentIndex < state.totalQuestions - 1) {
      setState(prev => prev ? { ...prev, currentIndex: prev.currentIndex + 1, showExplanation: false, lastAnswerCorrect: null } : null);
    } else {
      handleFinish();
    }
  };
  
  const handlePrevious = () => {
    if (state.currentIndex > 0) {
      setState(prev => prev ? { ...prev, currentIndex: prev.currentIndex - 1, showExplanation: false, lastAnswerCorrect: null } : null);
    }
  };
  
  const handleFinish = () => {
    // Navigate to results page
    const attemptId = `attempt-${Date.now()}`;
    const params = new URLSearchParams({
      attemptId,
      course: courseSlug,
      subject,
      topics: topicsParam,
      mode,
      count: countParam,
      score: state.correctCount.toString(),
      total: state.totalQuestions.toString(),
      time: state.elapsedSeconds.toString(),
      answers: JSON.stringify(state.answers),
    });
    router.push(`/results/${attemptId}?${params.toString()}`);
  };
  
  const handleExit = () => {
    if (state.answeredCount === 0) {
      router.back();
    } else {
      setShowExitConfirm(true);
    }
  };
  
  const confirmExit = () => {
    router.back();
  };
  
  // Calculate pace guide
  const paceText = paceRemaining > 0 
    ? `${formatTime(paceRemaining)} left at 1 min per question`
    : "Over pace target";
  
  // Render based on mode
  if (state.mode === "flashcards") {
    return <FlashcardsPlayer state={state} onExit={handleExit} />;
  }
  
  if (state.mode === "guide") {
    return <StudyGuidePlayer courseSlug={courseSlug} courseName={courseName} onExit={handleExit} />;
  }
  
  // Study and Test modes
  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      {/* Header */}
      <header className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-soma-dark">
            {state.mode === "study" ? "Study round" : "Test"} · {state.subject}
          </h1>
          <p className="text-sm text-stone-600">
            Question {state.currentIndex + 1} of {state.totalQuestions}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-sm font-semibold text-soma-green">
            <span>Answered {state.answeredCount}/{state.totalQuestions}</span>
            <span className="text-stone-400">·</span>
            <span>Score {state.correctCount}/{state.totalQuestions} · {state.totalQuestions > 0 ? Math.round((state.correctCount / state.totalQuestions) * 100) : 0}%</span>
          </div>
          
          {/* Progress bar */}
          <div className="w-full sm:w-64 h-2 bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-soma-green transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          {/* Read aloud control */}
          <div className="relative">
            <button
              onClick={() => currentQuestion && speak(`${currentQuestion.prompt}. ${currentQuestion.options?.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join(". ")}`)}
              className="flex items-center gap-1.5 rounded-full border-2 border-soma-dark bg-white px-3 py-1.5 text-sm font-semibold text-soma-dark hover:bg-stone-50 transition-colors"
              aria-label="Read aloud"
            >
              <span>🔊</span>
              <span>Read aloud</span>
              <select
                value={SPEECH_RATES[speechRateIndex]}
                onChange={(e) => setSpeechRateIndex(SPEECH_RATES.indexOf(parseFloat(e.target.value)))}
                className="ml-2 text-xs border-0 bg-transparent text-soma-dark focus:outline-none"
                aria-label="Speech speed"
              >
                {SPEECH_RATES.map((rate, i) => (
                  <option key={rate} value={rate}>{SPEECH_LABELS[i]}</option>
                ))}
              </select>
            </button>
          </div>
          
          {/* Exit button */}
          <button
            onClick={handleExit}
            className="rounded-full border-2 border-stone-300 bg-white px-4 py-1.5 text-sm font-semibold text-stone-600 hover:border-red-500 hover:text-red-500 transition-colors"
          >
            Exit
          </button>
        </div>
      </header>
      
      {/* Test mode header */}
      {state.mode === "test" && (
        <div className="mb-4 p-4 rounded-xl border-2 border-amber-500 bg-amber-50">
          <p className="font-bold text-amber-800">TEST PROGRESS {state.answeredCount}/{state.totalQuestions}</p>
          <p className="text-sm text-amber-700">Answers stay hidden until the end</p>
        </div>
      )}
      
      {/* Question Card */}
      <article className="rounded-2xl border-2 border-soma-dark bg-white p-6 shadow-[4px_4px_0_#0B3D26] mb-6">
        {/* Subject/Topic tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="rounded-full bg-soma-green/10 px-3 py-1 text-sm font-semibold text-soma-green">
            {currentQuestion?.subject}
          </span>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold text-stone-700">
            {currentQuestion?.topic}
          </span>
        </div>
        
        {/* Question prompt */}
        <p className="text-xl font-medium text-soma-dark mb-6 leading-relaxed">
          {escapeHtml(currentQuestion?.prompt || "Loading...")}
        </p>
        
        {/* Options or Typed input */}
        {currentQuestion?.type === "mcq" ? (
          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Answer options">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = state.answers[state.currentIndex] === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              const showResult = state.showExplanation;
              
              let buttonClass = "relative rounded-xl border-2 p-4 text-left transition-all ";
              if (showResult) {
                if (isCorrect) {
                  buttonClass += "border-soma-green bg-soma-green/10";
                } else if (isSelected) {
                  buttonClass += "border-red-500 bg-red-50";
                } else {
                  buttonClass += "border-stone-200 bg-stone-50";
                }
              } else if (isSelected) {
                buttonClass += "border-soma-gold bg-yellow-50 shadow-[0_0_0_3px_#E3A857]";
              } else {
                buttonClass += "border-stone-200 bg-white hover:border-soma-green";
              }
              
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => !state.showExplanation && handleAnswer(idx)}
                  disabled={state.showExplanation || state.isFinished}
                  className={buttonClass}
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-current font-bold text-soma-dark mr-3 flex-shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-base font-medium text-soma-dark">{escapeHtml(option)}</span>
                  
                  {showResult && isCorrect && (
                    <span className="absolute top-2 right-2 text-soma-green font-bold">✓</span>
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <span className="absolute top-2 right-2 text-red-500 font-bold">✗</span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          // Typed answer input
          <div className="max-w-xl">
            <label className="sr-only" htmlFor="typed-answer">Type your answer</label>
            <input
              id="typed-answer"
              type="text"
              value={state.answers[state.currentIndex] as string || ""}
              onChange={(e) => handleAnswer(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !state.showExplanation && handleAnswer((e.target as HTMLInputElement).value)}
              disabled={state.showExplanation || state.isFinished}
              placeholder="Type your answer here..."
              className="w-full rounded-xl border-2 border-stone-200 bg-white px-4 py-3 text-base font-medium text-soma-dark focus:border-soma-gold focus:outline-none disabled:bg-stone-50"
              autoFocus
            />
            {state.showExplanation && (
              <p className="mt-3 text-sm text-stone-600">
                Correct answer: <span className="font-semibold text-soma-dark">{escapeHtml(currentQuestion?.sampleAnswer || "")}</span>
              </p>
            )}
          </div>
        )}
        
        {/* Explanation panel (Study mode) */}
        {state.showExplanation && state.mode === "study" && currentQuestion?.explanation && (
          <div className="mt-6 rounded-xl bg-soma-green/5 border-2 border-soma-green p-4 animate-slide-down">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">💡</span>
              <span className="font-display text-lg font-bold text-soma-dark">Why</span>
              <span className={`font-bold ${state.lastAnswerCorrect ? "text-soma-green" : "text-red-500"}`}>
                {state.lastAnswerCorrect ? "+1 point" : "0 points"}
              </span>
            </div>
            <p className="text-stone-700">{escapeHtml(currentQuestion.explanation)}</p>
          </div>
        )}
        
        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={state.currentIndex === 0 || state.showExplanation}
            className="rounded-full border-2 border-stone-300 bg-white px-5 py-2 font-semibold text-stone-600 disabled:opacity-50 hover:border-soma-green hover:text-soma-dark transition-colors"
          >
            ← Previous
          </button>
          
          <div className="flex items-center gap-4 text-sm text-stone-600">
            <kbd className="px-2 py-1 bg-stone-100 rounded border border-stone-300">1–4</kbd> to answer
            <kbd className="px-2 py-1 bg-stone-100 rounded border border-stone-300">Enter</kbd> to continue
          </div>
          
          <button
            onClick={state.showExplanation ? handleNext : () => handleAnswer(state.answers[state.currentIndex] ?? "") }
            disabled={!state.showExplanation && state.answers[state.currentIndex] === null}
            className={`rounded-full px-6 py-2.5 font-bold text-white transition-colors ${
              state.showExplanation
                ? state.currentIndex === state.totalQuestions - 1
                  ? "bg-soma-dark hover:bg-soma-deep"
                  : "bg-soma-green hover:bg-soma-deep"
                : "bg-stone-300 text-stone-500 cursor-not-allowed"
            }`}
          >
            {state.showExplanation
              ? state.currentIndex === state.totalQuestions - 1
                ? "See results →"
                : "Next →"
              : "Submit answer"}
          </button>
        </div>
      </article>
      
      {/* Sidebar - Question Map & Pace Guide (Desktop) */}
      <aside className="hidden lg:block fixed right-4 top-24 w-72 max-h-[calc(100vh-8rem)] overflow-y-auto">
        {/* Question Map */}
        <div className="rounded-2xl border-2 border-soma-dark bg-white p-4 shadow-[4px_4px_0_#0B3D26] mb-4 sticky top-24">
          <h3 className="font-display text-lg font-bold text-soma-dark mb-3">Question map</h3>
          <div className="grid grid-cols-5 gap-2">
            {state.questions.map((_, i) => {
              const isCurrent = i === state.currentIndex;
              const isAnswered = state.answers[i] !== null;
              const isCorrect = isAnswered && state.questions[i].type === "mcq" && state.answers[i] === state.questions[i].correctIndex;
              
              let btnClass = "aspect-square rounded-xl border-2 font-bold text-sm transition-all ";
              if (isCurrent) {
                btnClass += "border-soma-gold bg-yellow-50 shadow-[0_0_0_3px_#E3A857]";
              } else if (isAnswered) {
                btnClass += isCorrect ? "border-soma-green bg-soma-green text-white" : "border-red-500 bg-red-50 text-red-600";
              } else {
                btnClass += "border-stone-200 bg-white text-stone-400 hover:border-soma-green";
              }
              
              return (
                <button
                  key={i}
                  onClick={() => !state.showExplanation && setState(prev => prev ? { ...prev, currentIndex: i, showExplanation: false, lastAnswerCorrect: null } : null)}
                  disabled={state.showExplanation}
                  className={btnClass}
                  aria-label={`Question ${i + 1}${isAnswered ? isCorrect ? " correct" : " incorrect" : ""}${isCurrent ? " current" : ""}`}
                >
                  {i + 1}
                  {isAnswered && isCorrect && <span className="block text-xs">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Running Score (Study only) */}
        {state.mode === "study" && (
          <div className="rounded-2xl border-2 border-soma-dark bg-white p-4 shadow-[4px_4px_0_#0B3D26] mb-4 sticky top-24">
            <h3 className="font-display text-lg font-bold text-soma-dark mb-3">Running score</h3>
            <p className="text-3xl font-bold text-soma-green">
              {state.correctCount}/{state.answeredCount || 1}
            </p>
            <p className="text-sm text-stone-600">
              {state.answeredCount > 0 ? Math.round((state.correctCount / state.answeredCount) * 100) : 0}% so far
            </p>
            <p className="mt-2 text-xs text-stone-500">
              Keep going — your best is still in play
            </p>
          </div>
        )}
        
        {/* Pace Guide */}
        <div className="rounded-2xl border-2 border-soma-dark bg-white p-4 shadow-[4px_4px_0_#0B3D26] sticky top-24">
          <h3 className="font-display text-lg font-bold text-soma-dark mb-3 flex items-center gap-2">
            ⏱️ PACE GUIDE
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-stone-600">Elapsed</span>
              <span className="font-semibold text-soma-dark">{formatTime(state.elapsedSeconds)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Target pace</span>
              <span className="font-semibold text-soma-dark">1 min/question</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Time left at target</span>
              <span className={`font-semibold ${paceRemaining > 0 ? "text-soma-green" : "text-red-500"}`}>
                {paceText}
              </span>
            </div>
          </div>
          <div className="mt-4 p-3 rounded-xl bg-stone-50 text-xs text-stone-600">
            <p className="font-semibold text-soma-dark mb-1">HOW SCORING WORKS</p>
            <p>+1 point for each correct answer. No points lost for a wrong answer.</p>
            <p className="mt-1">Your best score for this subject and mode is saved to your account after rounds of 5+ questions.</p>
          </div>
        </div>
      </aside>
      
      {/* Exit confirmation modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="rounded-2xl border-2 border-soma-dark bg-white p-6 shadow-xl max-w-md w-full">
            <h3 className="font-display text-xl font-bold text-soma-dark mb-2">Leave this round?</h3>
            <p className="text-stone-600 mb-6">
              You have answered {state.answeredCount} of {state.totalQuestions} questions.
              {state.mode === "test" ? " This round will not be saved." : " Your progress will be lost."}
            </p>
            <div className="flex gap-3">
              <button
                onClick={confirmExit}
                className="flex-1 rounded-full border-2 border-red-500 bg-red-50 px-4 py-2.5 font-semibold text-red-600 hover:bg-red-100 transition-colors"
              >
                Leave round
              </button>
              <button
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 rounded-full border-2 border-soma-dark bg-white px-4 py-2.5 font-semibold text-soma-dark hover:bg-stone-50 transition-colors"
              >
                Keep going
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Flashcards Player Component
function FlashcardsPlayer({ state, onExit }: { state: AttemptState; onExit: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [gotItCount, setGotItCount] = useState(0);
  const [againCount, setAgainCount] = useState(0);
  const [deck, setDeck] = useState<Question[]>(state.questions);
  
  const currentCard = deck[currentIndex];
  const remaining = deck.length - currentIndex - 1;
  
  const handleFlip = () => setIsFlipped(true);
  const handleGotIt = () => {
    setGotItCount(prev => prev + 1);
    if (currentIndex < deck.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  };
  const handleAgain = () => {
    setAgainCount(prev => prev + 1);
    // Move to end of deck
    setDeck(prev => [...prev.slice(0, currentIndex), ...prev.slice(currentIndex + 1), prev[currentIndex]]);
    setIsFlipped(false);
  };
  const handleShuffle = () => {
    setDeck(shuffleArray([...deck]));
    setCurrentIndex(0);
    setIsFlipped(false);
  };
  
  return (
    <div className="max-w-2xl mx-auto px-4 py-4">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-soma-dark">🃏 Flashcards · {state.subject}</h1>
        <button onClick={onExit} className="rounded-full border-2 border-stone-300 bg-white px-4 py-1.5 text-sm font-semibold text-stone-600 hover:border-red-500 hover:text-red-500">Exit</button>
      </header>
      
      <div className="mb-4 flex items-center justify-between text-sm font-semibold text-soma-green">
        <span>Card {currentIndex + 1} of {deck.length}</span>
        <span>Got it {gotItCount} · Again {againCount} · Remaining {remaining + 1}</span>
      </div>
      
      <div className="h-96 perspective-1000" onClick={!isFlipped ? handleFlip : undefined}>
        <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? "rotate-y-180" : ""}`}>
          {/* Front */}
          <div className="absolute w-full h-full backface-hidden rounded-2xl border-2 border-soma-dark bg-white p-8 shadow-[4px_4px_0_#0B3D26] flex items-center justify-center">
            <p className="text-xl font-medium text-soma-dark text-center max-w-lg">
              {escapeHtml(currentCard?.prompt || "Loading...")}
            </p>
            {!isFlipped && (
              <div className="absolute bottom-6 text-center text-sm text-stone-500">
                Tap to flip
              </div>
            )}
          </div>
          
          {/* Back */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl border-2 border-soma-dark bg-white p-6 shadow-[4px_4px_0_#0B3D26] overflow-y-auto">
            <div className="mb-4">
              <span className="rounded-full bg-soma-green/10 px-3 py-1 text-sm font-semibold text-soma-green">
                {currentCard?.subject}
              </span>
              <span className="ml-2 rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold text-stone-700">
                {currentCard?.topic}
              </span>
            </div>
            
            <p className="text-lg font-medium text-soma-dark mb-4">{escapeHtml(currentCard?.prompt || "")}</p>
            
            {currentCard?.type === "mcq" && (
              <div className="space-y-2 mb-4">
                {currentCard.options.map((opt, i) => (
                  <div key={i} className={`rounded-xl p-3 text-sm ${i === currentCard.correctIndex ? "bg-soma-green/10 border-2 border-soma-green" : "bg-stone-50 border border-stone-200"}`}>
                    <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
                    {escapeHtml(opt)}
                    {i === currentCard.correctIndex && <span className="ml-2 text-soma-green font-bold">✓ Correct</span>}
                  </div>
                ))}
              </div>
            )}
            
            {currentCard?.explanation && (
              <div className="rounded-xl bg-soma-green/5 border-2 border-soma-green p-4">
                <p className="font-semibold text-soma-dark mb-1">💡 Why</p>
                <p className="text-stone-700">{escapeHtml(currentCard.explanation)}</p>
              </div>
            )}
            
            <div className="mt-6 flex gap-3">
              <button onClick={handleAgain} className="flex-1 rounded-full border-2 border-stone-300 bg-white px-4 py-2.5 font-semibold text-stone-600 hover:border-red-500 hover:text-red-500">↺ Again</button>
              <button onClick={handleGotIt} className="flex-1 rounded-full border-2 border-soma-green bg-soma-green px-4 py-2.5 font-semibold text-white hover:bg-soma-deep">✓ Got it</button>
            </div>
            
            <div className="mt-4 flex gap-3">
              <button onClick={() => { if (currentIndex > 0) { setCurrentIndex(prev => prev - 1); setIsFlipped(false); }} } disabled={currentIndex === 0} className="flex-1 rounded-full border-2 border-stone-300 bg-white px-4 py-2 font-semibold text-stone-600 disabled:opacity-50">← Previous</button>
              <button onClick={handleShuffle} className="flex-1 rounded-full border-2 border-soma-dark bg-white px-4 py-2 font-semibold text-soma-dark hover:bg-stone-50">🔁 Shuffle again</button>
              <button onClick={() => { if (currentIndex < deck.length - 1) { setCurrentIndex(prev => prev + 1); setIsFlipped(false); }} } disabled={currentIndex === deck.length - 1} className="flex-1 rounded-full border-2 border-stone-300 bg-white px-4 py-2 font-semibold text-stone-600 disabled:opacity-50">Next →</button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 flex gap-2 justify-center">
        <button onClick={onExit} className="rounded-full border-2 border-stone-300 bg-white px-4 py-2 font-semibold text-stone-600 hover:border-soma-green hover:text-soma-dark">Exit flashcards</button>
      </div>
    </div>
  );
}

// Study Guide Player Component
function StudyGuidePlayer({ courseSlug, courseName, onExit }: { courseSlug: string; courseName: string; onExit: () => void }) {
  const [viewMode, setViewMode] = useState<"all" | "one">("all");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  
  // No study guide is shown until verified prose notes exist.
  const guideTopics: Array<{ title: string; count: number; content: string; points: string[]; traps: string[] }> = [];
  
  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-soma-dark">📚 Study guide · {courseName}</h1>
          <p className="text-stone-600">Read it all, or jump to one topic.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setViewMode("all")} className={`rounded-full border-2 px-4 py-2 font-semibold ${viewMode === "all" ? "border-soma-gold bg-soma-gold text-soma-dark" : "border-stone-200 bg-white text-stone-600 hover:border-soma-green"}`}>All topics</button>
          <button onClick={() => setViewMode("one")} className={`rounded-full border-2 px-4 py-2 font-semibold ${viewMode === "one" ? "border-soma-gold bg-soma-gold text-soma-dark" : "border-stone-200 bg-white text-stone-600 hover:border-soma-green"}`}>One by one</button>
          <button onClick={onExit} className="rounded-full border-2 border-stone-300 bg-white px-4 py-2 font-semibold text-stone-600 hover:border-red-500 hover:text-red-500">Exit</button>
        </div>
      </header>
      
      {viewMode === "all" ? (
        <div className="space-y-6">
          {guideTopics.map((topic, i) => (
            <article key={i} className="rounded-2xl border-2 border-soma-dark bg-white p-6 shadow-[4px_4px_0_#0B3D26]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-xl font-bold text-soma-dark">{topic.title}</h2>
                <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold text-stone-700">{topic.count} questions</span>
              </div>
              <div className="prose prose-stone max-w-none text-stone-700 mb-4">
                <p>{topic.content}</p>
              </div>
              {topic.points.length > 0 && (
                <div className="rounded-xl bg-soma-green/5 border-2 border-soma-green p-4">
                  <h3 className="font-semibold text-soma-dark mb-2">Key points to remember</h3>
                  <ul className="list-disc list-inside space-y-1 text-stone-700">
                    {topic.points.map((p, j) => <li key={j}>{p}</li>)}
                  </ul>
                </div>
              )}
              {topic.traps.length > 0 && (
                <div className="mt-4 rounded-xl bg-red-50 border-2 border-red-200 p-4">
                  <h3 className="font-semibold text-red-700 mb-2">Common mix-ups</h3>
                  <ul className="list-disc list-inside space-y-1 text-red-600">
                    {topic.traps.map((t, j) => <li key={j}>{t}</li>)}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-soma-dark">Topics</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {guideTopics.map((topic, i) => (
              <button
                key={i}
                onClick={() => { setSelectedTopic(topic.title); setViewMode("all"); }}
                className="rounded-xl border-2 border-stone-200 bg-white p-4 text-left hover:border-soma-green transition-colors"
              >
                <h3 className="font-semibold text-soma-dark">{topic.title}</h3>
                <p className="text-sm text-stone-500">{topic.count} questions</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
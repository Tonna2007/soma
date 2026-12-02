// Flashcards player — client component (reads the deck spec from the URL).
// ia-pratice behaviour (§4.2): deck size picker lives on the Course page;
// here: "Card N of M", progress bar, "Got it X · Again Y · Remaining Z",
// tap-to-flip card (front: prompt only; back: answer + explanation +
// full option list where the bank backs the card), Previous / Next,
// "Shuffle again", "Got it" / "Again" self-marks, Exit. No score beyond
// the Got it / Again counts. Marks are saved on this device until
// accounts land.
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import EmptyState from "@/components/EmptyState";
import LoadingState from "@/components/LoadingState";
import { getCourse } from "@/lib/api";
import { coursesWithBank } from "@/lib/bank";
import {
  buildDeck,
  getMark,
  setMark,
  type CardMark,
  type DeckCard,
} from "@/lib/flashcards";

function FlashcardsInner() {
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
  const mixed = courseParam === "mixed";
  const countParam = params.get("count") ?? "10";
  const count = countParam === "all" ? "all" : Math.max(1, Number(countParam) || 10);
  const shuffle = params.get("sq") !== "0";

  const courses = useMemo(() => {
    if (!mixed) return [courseParam];
    const listed = (params.get("courses") ?? "").split(",").filter(Boolean);
    return listed.length > 0 ? listed : coursesWithBank();
  }, [mixed, courseParam, params]);

  const [deck, setDeck] = useState<DeckCard[]>([]);
  const [deckSize, setDeckSize] = useState(0);
  // True once the deck has been built from the URL spec. The deck is built
  // in an effect after `ready` flips, so without this the render below
  // would mistake the not-yet-built deck ([]) for a genuinely empty one.
  const [deckBuilt, setDeckBuilt] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  // Marks made in this session, seeded from saved marks.
  const [sessionMarks, setSessionMarks] = useState<Record<string, CardMark>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (mixed) {
        setCourseName("Mixed paper");
        setBackHref(`/programmes/${programmeSlug}/${levelSlug}/${semesterSlug}`);
      } else {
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

  useEffect(() => {
    if (!ready) return;
    const built = buildDeck({ courses, count, shuffle });
    setDeck(built.cards);
    setDeckSize(built.deckSize);
    setDeckBuilt(true);
    setIndex(0);
    setFlipped(false);
    const seeded: Record<string, CardMark> = {};
    for (const c of built.cards) {
      const m = getMark(c.id);
      if (m) seeded[c.id] = m;
    }
    setSessionMarks(seeded);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const card = deck[index];
  const counts = useMemo(() => {
    let got = 0;
    let again = 0;
    for (const c of deck) {
      if (sessionMarks[c.id] === "got") got++;
      else if (sessionMarks[c.id] === "again") again++;
    }
    return { got, again };
  }, [deck, sessionMarks]);
  const remaining = deck.length - counts.got - counts.again;

  function mark(markValue: CardMark) {
    if (!card) return;
    setMark(card.id, markValue);
    setSessionMarks((prev) => ({ ...prev, [card.id]: markValue }));
    goTo(index + 1);
  }

  function goTo(next: number) {
    if (next < 0 || next >= deck.length) return;
    setIndex(next);
    setFlipped(false);
  }

  function shuffleAgain() {
    const built = buildDeck({ courses, count, shuffle: true });
    setDeck(built.cards);
    setDeckSize(built.deckSize);
    setIndex(0);
    setFlipped(false);
  }

  // Keyboard: Space or Enter flips, arrows move between cards.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        goTo(index + 1);
      } else if (e.key === "ArrowLeft") {
        goTo(index - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, deck]);

  // Loading is gated on `ready` (the lookup finished) and `deckBuilt` (the
  // deck was built from it) — never on `courseName`. A bare /flashcards
  // visit (no ?course=) resolves to an empty course name, which is falsy,
  // so the old `!ready || !courseName` gate never cleared and the page sat
  // on the loading skeleton forever. A missing course is a finished
  // lookup with nothing to play, not a load in progress.
  if (!ready || !deckBuilt) return <LoadingState />;

  if (!courseName) {
    return (
      <EmptyState
        title="Pick a course first"
        message="Flashcards are played per course — open a course and choose Flashcards, or browse your courses to pick one."
        actionHref={`/programmes/${programmeSlug}/${levelSlug}/${semesterSlug}`}
        actionLabel="Browse courses"
      />
    );
  }

  if (deck.length === 0) {
    return (
      <EmptyState
        title="No flashcards here yet"
        message="This course has no flashcard deck published yet. When a verified deck is ready, it appears here — nothing is filled in to guess."
      />
    );
  }

  if (!card) return <LoadingState />;

  const progress = Math.round(((index + 1) / deck.length) * 100);
  const savedMark = sessionMarks[card.id] ?? null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-soma-dark sm:text-3xl">
            🃏 Flashcards · {courseName}
          </h1>
          <p className="mt-1 text-sm font-semibold text-stone-600">
            Card {index + 1} of {deck.length} · {deckSize} cards in the deck
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push(backHref)}
          className="rounded-xl border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-soma-dark"
        >
          Exit
        </button>
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="h-3 overflow-hidden rounded-full bg-stone-200">
          <div className="h-full rounded-full bg-soma-green" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-sm font-semibold text-soma-dark">
          Got it {counts.got} · Again {counts.again} · Remaining {remaining}
        </p>
      </div>

      {/* The card — tap to flip */}
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Show the question" : "Flip the card to see the answer"}
        className="mt-6 block min-h-64 w-full rounded-2xl border-2 border-soma-dark bg-white p-6 text-left shadow-[4px_4px_0_#0B3D26] sm:p-8"
      >
        <p className="text-xs font-bold uppercase tracking-wide text-soma-gold">
          Flashcard — tap to flip
        </p>
        {!flipped ? (
          <>
            <p className="mt-4 font-display text-xl font-bold text-soma-dark sm:text-2xl">{card.q}</p>
            <p className="mt-6 text-sm font-semibold text-stone-500">Tap to flip</p>
          </>
        ) : (
          <>
            <p className="mt-4 font-display text-xl font-bold text-soma-dark sm:text-2xl">{card.a}</p>
            {card.why && (
              <p className="mt-4 text-sm leading-relaxed text-stone-600">
                <span className="font-bold text-soma-dark">💡 Why: </span>
                {card.why}
              </p>
            )}
            {card.opts && (
              <ul className="mt-4 space-y-1 text-sm text-stone-600">
                {card.opts.map((opt, i) => (
                  <li key={i}>
                    <span className="font-bold text-soma-dark">{String.fromCharCode(65 + i)}.</span> {opt}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-sm font-semibold text-stone-500">Tap to flip back</p>
          </>
        )}
      </button>

      {/* Self-marks */}
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => mark("got")}
          className={`rounded-xl px-5 py-3 font-display text-base font-bold ${
            savedMark === "got"
              ? "bg-soma-green text-white shadow-[3px_3px_0_#0B3D26]"
              : "border-2 border-soma-green bg-white text-soma-dark"
          }`}
        >
          ✓ Got it
        </button>
        <button
          type="button"
          onClick={() => mark("again")}
          className={`rounded-xl px-5 py-3 font-display text-base font-bold ${
            savedMark === "again"
              ? "bg-soma-gold text-soma-dark shadow-[3px_3px_0_#0B3D26]"
              : "border-2 border-soma-gold bg-white text-soma-dark"
          }`}
        >
          ↺ Again
        </button>
      </div>

      {/* Navigation */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          className="rounded-xl border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-soma-dark disabled:opacity-50"
        >
          ← Previous
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index >= deck.length - 1}
          className="rounded-xl border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-soma-dark disabled:opacity-50"
        >
          Next →
        </button>
        <button
          type="button"
          onClick={shuffleAgain}
          className="rounded-xl border-2 border-soma-dark bg-white px-4 py-2 text-sm font-bold text-soma-dark"
        >
          🔁 Shuffle again
        </button>
      </div>

      <p className="mt-6 text-sm text-stone-600">
        Read the prompt, answer in your head, flip the card, then mark it Got it
        or Again. Your marks are saved on this device for now and move to your
        account when sign-in arrives.
      </p>
    </div>
  );
}

export default FlashcardsInner;

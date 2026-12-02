# Soma — web front end

**Soma — the sum of what campus knows.** Exam practice for campus: pick a
programme, a level, a semester and a course, then practise real question
banks. Free at launch. KAAF only at launch.

This is the Next.js front end of the Soma monorepo (`web/`). It deploys to
Vercel. The Go API (`server/`, deploys to Railway) and the Postgres database
(Neon) are wired in Phase 2 — this burst does not include them.

## Stack (locked — do not mix in another)

| Layer | Technology |
| --- | --- |
| Language | TypeScript 5.9.3 (strict mode) |
| Framework | React 19.3.1 + Next.js 16.4.6 (App Router) |
| Styling | Tailwind CSS 3.4.17, Soma tokens as CSS variables |
| Fonts | Fraunces (headings) + Inter (interface), via `next/font/google` |
| API | One module only: `src/lib/api.ts` — no `fetch()` anywhere else |

Design tokens: forest green `#145C38`, deep green `#0B3D26`, gold `#E3A857`.

## How to run

```bash
npm install
cp .env.local.example .env.local   # NEXT_PUBLIC_API_URL only — no secrets in web/
npm run dev                        # http://localhost:3000
npm run typecheck                  # tsc --noEmit (strict)
npm run build                      # production build
npm start                          # serve the production build
```

## What this burst built (Phase 0.4 + Phase 1.1 — quiz player, Flashcards, Study guide)

The full route skeleton, Programme → Level → Semester → Course, with real
pages at real URLs — a student can bookmark and share any course — plus the
quiz player, Results page, Share score dialog, Flashcards player and Study
guide:

| Route | Page |
| --- | --- |
| `/` | Home — hero, tagline, guest (signed-out) state, Programmes section, flagship call-out for Pharmacy Level 200 Semester 2 |
| `/programmes` | Programmes — live Pharmacy card + generic coming-soon slots (no programme named) |
| `/programmes/pharmacy` | Programme — Level 100–400 cards with live counts |
| `/programmes/pharmacy/level-200` | Level — Semester 1 and 2 cards with counts |
| `/programmes/pharmacy/level-200/semester-1` | Semester — 9 course cards with real counts |
| `/programmes/pharmacy/level-200/semester-1/<course>` | Course — round setup (subject → topics → mode → length → YOUR ROUND), decks, study-guide status, "My record" |
| `/quiz?course=<slug>&mode=study\|test&topics=…&count=…` | Quiz player — Study (explanation after each question) and Test (no feedback until the end). Question map, running score (Study only), pace guide, keyboard 1–4 + Enter, exit confirmation. No lives, no countdown, +1 correct / 0 wrong. |
| `/results/<attemptId>` | Results — big %, time, pace, "How you did", results by topic, full answer review with Copy per question, Revenge list, Try again / New round / Home / Share score |
| `/flashcards?course=<slug>&count=…` | Flashcards player — deck size picker on the Course page, "Card N of M", Got it / Again / Remaining, tap-to-flip (front: prompt only; back: answer + explanation + options where the bank backs the card), Previous / Next, Shuffle again. Marks saved on this device. |
| `/guide?course=<slug>` | Study guide — "Read it all, or jump to one topic", All topics / One by one, topic index with question counts, Print all. Every topic ends with "Key points to remember" + "Common mix-ups", all verified bank material. |
| `/past-papers` | Past papers — the real papers you sat, kept apart from the practice bank. Only papers with source data are listed. |
| `/past-papers/<paperId>` | One fixed paper — Section A MCQs (Check answers, explanations after), Section B written answers with "Show model answer", Exit paper / Clear answers. No shuffle, no mode, no lives, no timer, no score while writing. |
| any unknown URL | 404 page that routes back into the structure |

The player is data-driven: `src/lib/bank.ts` reads the bank in
`src/lib/banks.ts` (449 real questions, 8 courses — see "Launch content"
below) and `src/lib/quiz.ts` builds rounds, scores them and keeps best
scores + the Revenge list on the device. Swapping the question bank later is
a data-only change — no player code changes.

Every page has: a breadcrumb (`Home › Pharmacy › Level 200 › Semester 1 ›
Course`), a loading state (`loading.tsx` skeleton on every route), an honest
empty state where content is missing (flagship Semester 2, empty levels, a
course with no notes yet), and an error state (plain words + retry, plus a
global `error.tsx` boundary). No page loads the whole bank up front — a
semester loads its courses, a course loads its own data.

### Launch content in this burst (real counts only)

- **Level 200, Semester 1 — 9 courses, 473 questions, 267 flashcards:**
  Health Education & Promotion 127 · Organic Chemistry 106 · Medical
  Psychology 98 · Biochemistry 2 35 · Professional Development 25 · Basic
  Pharmacognosy 24 (3 decks) · Human Physiology 22 · Information Technology
  20 · Communication Skills 16.
- **Playable now — 8 courses, 449 questions:** every course above except
  Basic Pharmacognosy, whose 24 questions live on the Study backend today
  (Railway + Neon) and arrive with the backend in Phase 2. Its course page
  says so honestly and its Start button stays disabled until then. The
  Mixed paper covers the 8 courses with questions (449).
- **Working bank: Bank B** (the Arena bank, 473 questions) — the launch-bank
  decision (OPEN-LaunchBank: Bank A ia-pratice 2,204 vs Bank B 473) is still
  open with Tonna. Bank B is the working bank until he decides; if he picks
  Bank A, the bank file is swapped for Bank A data and nothing else changes.
- **Level 200, Semester 2 — flagship, empty and honest.** No invented courses.
- **Level 100, 300, 400 — empty spaces, shown honestly.**
- **Other programmes — generic coming-soon slots only.** No programme named.

### Flashcards and Study guide (slice 2 — this burst)

- **Flashcards — 267 real cards, 8 courses** (Basic Pharmacognosy has no
  deck yet — honest empty state). Deck size 5 / 10 / 20 / 50 / All + Custom,
  shuffle, Got it / Again marks saved on this device (they move to the
  account with sign-in). The flip side shows the answer; only 8 of the 267
  cards match a bank question by prompt, and only those 8 also show the
  explanation + four options — the rest show the answer only, never an
  invented explanation. Verified by `scripts/check-guide.ts`.
- **Study guide — 8 courses, 439 key points, 42 mix-ups.** Every sentence
  comes from the verified bank: key points are the bank's explanations
  (de-duplicated, source references stripped — 4 explanations dropped
  rather than rewritten); mix-ups are explanations that warn about a
  confusion, plus correct-vs-distractor pairs the bank itself tests.
  Guide topics and question topics share the same names, and every topic's
  question count matches the bank exactly. Generated by
  `/tmp/soma-guide/gen-guide.mjs` into `src/lib/guide-data.ts` (do not edit
  by hand). Basic Pharmacognosy has no guide from the bank — its prose
  notes exist in the repo (`data/notes/ksp203a.js`, `data/notes/ksp203b.js`)
  and land with the backend/bank swap, when they are transcribed; until
  then its guide page says so honestly.
- **Flashcard topic filter:** flashcards carry no topic, so the deck is
  drawn from the whole course deck and the topic picker does not narrow it
  — the Course page says so. Topic filtering for flashcards lands with
  the backend.

### Past papers (slice 3 — this burst)

- **Exactly 2 papers, both with source data — nothing invented:**
  Pharmaceutical Microbiology · Mid-Semester Paper (Section A 30 MCQs +
  Section B 4 written questions, 40 marks, 1 hour) and Introduction to
  French · Interim Assessment (Parts I–VI, 40 marks, 40 mins). Both papers
  are transcribed from the repo's exam paper files, verified by
  `scripts/check-papers.ts` (marks add up, every MCQ has 4 options + a
  valid correct index + explanation, every blank has an accepted answer).
- **Neither paper belongs to a course in the working bank** (both are Bank A
  subjects), so they live on `/past-papers` and on Home — not on a course
  page. Every course page has a Past papers section that honestly says
  "No past papers for this course yet" until a real paper for that course
  is verified. French is a Level 100 paper, Microbiology is Level 200.
- **Scoring is honest about what the source states:** Section A is
  auto-marked (x/30). Written answers are never auto-marked — the student
  compares them with the model answers. For French, per-part correct
  counts are shown (51 auto-marked answers in total); no marks total is
  computed for typed/match/inline answers, because the source does not
  state a per-blank marking scheme — inventing one would be guessing.
- **One explanation was cleaned of a source reference** ("The slides note
  that …" → the fact on its own). No course codes are stored or shown.

### Guest mode, for now

There is no account yet, so the player runs in guest mode: best scores and
the Revenge list are saved on this device only, and the course page says so
plainly. When accounts land, the guest line in the build instructions (§4.3)
applies — a full round needs an account, with a one-time import of the
scores saved on the device. Nobody's score is lost by playing now.

### Rules this scaffold already enforces

- **Plain course names only.** No course codes anywhere, no lecturer names,
  no source material named (decision A5).
- **Launch modes only:** Study, Test, Flashcards, Study guide. No lives, no
  timers, no Speed Run / Arena / Boss Fight (those are a Phase 5 option, not
  launch modes).
- **Auth is email + password only.** No OTP, no phone, no SMS, no Termii.
  Sign-up fields will be name, programme, level, email, password, username —
  and the username is the only name ever displayed.
- **No question text in the scaffold burst — but the quiz player changed
  that, on purpose and marked TEMPORARY.** `src/lib/banks.ts` (449 real
  questions, generated from the verified Arena banks) and
  `src/lib/flashcards-data.ts` (267 real flashcards) are the Phase 1
  fallback. Correct answers travel with the client bundle until the server
  scores attempts in Phase 2 — the player still never renders a correct
  answer or explanation before it is earned (Study: after answering; Test:
  after finishing), and that is verified by `scripts/check-quiz.mjs` (see
  below). Server-side scoring (§9 #6) is Phase 2 work and is NOT in force
  yet — do not claim otherwise.

### Temporary code (must be removed in Phase 2)

- `src/lib/data.ts` — marked `TEMPORARY` at the top. Local structure + counts
  so the pages could be built before the database lands.
- `src/lib/api.ts` — marked `TEMPORARY`. Reads the local file today; in
  Phase 2 each function becomes a `fetch()` against `NEXT_PUBLIC_API_URL`.
  The function signatures already match the API in
  `SOMA-BUILD-INSTRUCTIONS.md` §7, so the pages do not change — only this
  file does.
- `src/lib/banks.ts` + `src/lib/flashcards-data.ts` + `src/lib/guide-data.ts`
  + `src/lib/papers-data.ts` — marked `TEMPORARY`. Generated/transcribed
  from the verified Arena banks and exam paper files by
  `/tmp/soma-extract/extract.mjs` (banks + flashcards; not shipped),
  `/tmp/soma-guide/gen-guide.mjs` (guide; not shipped) and by hand from
  the repo's exam paper files (papers; verified by
  `scripts/check-papers.ts`). In Phase 2 the bank moves into Postgres
  (migrations 001–007) and these files are deleted; the player then reads
  questions from the API and the answer key never reaches the browser.
- `src/lib/bank.ts` + `src/lib/quiz.ts` + `src/lib/flashcards.ts` +
  `src/lib/guide.ts` + `src/lib/papers.ts` — the player logic. Data-driven,
  so they survive the Phase 2 wiring unchanged; only their data source
  changes.

## What is NOT built yet (what the team picks up next)

In build order (see `SOMA-BUILD-INSTRUCTIONS.md` §12):

1. **Next — Search, About, Help, Privacy, Terms, and the offline state.**
   Past papers, Flashcards and the Study guide are done; the remaining
   Phase 1 pages are the ones above.
2. **Phase 1.2 — modes wired to the temporary local fallback**, clearly
   marked `TEMPORARY — remove in Phase 2`. Even the fallback must never
   expose a correct answer before an attempt finishes.
3. **Phase 2 — wiring.** Content into Postgres (migrations 001–007), real
   email-and-password sign-up / sign-in with verification and password reset,
   accounts holding progress (XP, attempts, Revenge lists, flashcard state),
   hardening (CORS allowlist, rate limits, server-side attempt rules), then
   delete `src/lib/data.ts` and the temporary fallback. The development test
   code must be gone before any public launch.
4. **Phase 3 — go-live gate + guest trust tools.** Guest sample quiz (2
   questions), share result (copy text, WhatsApp share, downloadable PNG
   card with username only), Content Manager (`/admin/*`), error-report
   review, student submission queue.
5. **Phase 4 — the flagship fills up.** Level 200 Semester 2 courses arrive
   through the content pipeline only (checked material → verification gate →
   preview → publish). No course is invented.
6. **Phase 5 — growth.** New semesters, courses, programmes as data; other
   campuses; custom domain; messenger returning.

### Auth stub (not built in this burst)

There are no `/signin`, `/signup`, `/progress` or `/profile` pages yet.
They land with Phase 2 (real email-and-password auth). The Home page says
so honestly instead of linking to pages that do not exist. Do not build a
sign-in page that accepts a shared test code — the development code is not
sign-in and must never ship.

## File map

```text
web/
├── package.json            # scripts: dev / build / start / typecheck
├── tsconfig.json           # strict: true — no exceptions
├── next.config.ts
├── tailwind.config.ts      # Soma tokens: green / dark / gold, Fraunces + Inter
├── postcss.config.js
├── .env.local.example      # NEXT_PUBLIC_API_URL only
├── README.md               # this file
└── src/
    ├── app/
    │   ├── layout.tsx      # root layout, fonts, metadata, header + footer
    │   ├── page.tsx        # Home
    │   ├── quiz/page.tsx   # quiz player route (Study / Test)
    │   ├── flashcards/page.tsx  # flashcards player route
    │   ├── guide/page.tsx  # study guide route
    │   ├── past-papers/page.tsx  # past papers list
    │   ├── past-papers/[paperId]/page.tsx  # one fixed paper
    │   ├── results/[attemptId]/page.tsx  # results + share score
    │   ├── error.tsx       # global error boundary (plain words + retry)
    │   ├── loading.tsx     # Home loading skeleton
    │   ├── not-found.tsx   # 404 — routes back into the structure
    │   └── programmes/
    │       ├── page.tsx
    │       ├── loading.tsx
    │       └── [programme]/
    │           ├── page.tsx
    │           ├── loading.tsx
    │           └── [levelSlug]/          # whole segment is the slug: "level-200"
    │               ├── page.tsx          # (App Router has no partial dynamic
    │               ├── loading.tsx       #  segments — see src/lib/api.ts)
    │               └── [semesterSlug]/   # whole segment is the slug: "semester-1"
    │                   ├── page.tsx
    │                   ├── loading.tsx
    │                   └── [course]/
    │                       ├── page.tsx
    │                       └── loading.tsx
    ├── components/
    │   ├── Breadcrumb.tsx  # Home › Pharmacy › Level 200 › Semester 1 › Course
    │   ├── CourseCard.tsx  # name, real counts, one action
    │   ├── ProgrammeCard.tsx
    │   ├── EmptyState.tsx  # honest empty state, never a blank page
    │   ├── LoadingState.tsx
    │   ├── ErrorState.tsx  # plain words + retry
    │   ├── RoundSetup.tsx  # ia-pratice setup: subject → topics → mode → length → YOUR ROUND
    │   ├── QuizPage.tsx    # quiz player (Study / Test)
    │   ├── QuizPlayer.tsx
    │   ├── ShareScoreDialog.tsx  # §5.2 share dialog
    │   ├── FlashcardsPage.tsx    # flashcards player
    │   ├── GuidePage.tsx   # study guide (All topics / One by one, Print all)
    │   └── PaperPlayer.tsx # past paper player (MCQ / written / list / match / inline)
    ├── lib/
    │   ├── api.ts          # TEMPORARY — the ONE place that calls the API
    │   ├── data.ts         # TEMPORARY — structure + counts only, no questions
    │   ├── bank.ts         # TEMPORARY — bank access (questions, topics, pools)
    │   ├── banks.ts        # TEMPORARY — generated question bank (449 questions)
    │   ├── flashcards-data.ts  # TEMPORARY — generated flashcard deck (267 cards)
    │   ├── flashcards.ts   # deck building + Got it / Again marks
    │   ├── guide-data.ts   # TEMPORARY — generated study guide (439 key points)
    │   ├── guide.ts        # guide access (topics per course)
    │   ├── papers-data.ts  # TEMPORARY — transcribed past papers (2 papers)
    │   ├── papers.ts       # paper access + scoring (never auto-marks written answers)
    │   ├── quiz.ts         # rounds, scoring (+1/0), bests, Revenge, share text
    │   └── format.ts       # counts, XP (200 XP = 1 level), dates, durations
    └── styles/
        └── globals.css     # Tailwind + Soma tokens as CSS variables
```

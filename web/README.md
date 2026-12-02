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

## What this burst built (Phase 0.4 + Phase 1.1 — quiz player)

The full route skeleton, Programme → Level → Semester → Course, with real
pages at real URLs — a student can bookmark and share any course — plus the
quiz player, Results page and Share score dialog:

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
- `src/lib/banks.ts` + `src/lib/flashcards-data.ts` — marked `TEMPORARY`.
  Generated from the verified Arena banks by `/tmp/soma-extract/extract.mjs`
  (the script is not shipped). In Phase 2 the bank moves into Postgres
  (migrations 001–007) and these files are deleted; the player then reads
  questions from the API and the answer key never reaches the browser.
- `src/lib/bank.ts` + `src/lib/quiz.ts` — the player logic. Data-driven, so
  they survive the Phase 2 wiring unchanged; only their data source changes.

## What is NOT built yet (what the team picks up next)

In build order (see `SOMA-BUILD-INSTRUCTIONS.md` §12):

1. **Next — Flashcards and Study Guide pages**, then Search, About, Help,
   Privacy, Terms, and the offline state. Flashcards (Got it / Again) and
   the Study guide (prose + key points + mix-ups) follow §4.2/§4.4. Past
   papers (§4.5) follow after that — only papers whose source data exists
   are listed, never an invented paper.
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
    │   └── ErrorState.tsx  # plain words + retry
    ├── lib/
    │   ├── api.ts          # TEMPORARY — the ONE place that calls the API
    │   ├── data.ts         # TEMPORARY — structure + counts only, no questions
    │   └── format.ts       # counts, XP (200 XP = 1 level), dates, durations
    └── styles/
        └── globals.css     # Tailwind + Soma tokens as CSS variables
```

# Soma — web front end

**Soma — the sum of what campus knows.** Exam practice for campus: pick a
programme, a level, a semester and a course, then practise real question
banks. Free at launch. KAAF only at launch.

This is the Next.js front end of the Soma monorepo (`web/`). It deploys to
Vercel. The Go API (`server/`, deploys to Railway) and the Postgres database
(Neon) are wired in Phase 2.

**Identity verification is dormant (Tonna's decision, 2 Dec 2026):** no
email confirmation, no verification link, no OTP, no proving who you are.
Sign-up and sign-in ARE built: email + password, straight in. Sign-up
fields are Name, programme, email, password, username — username is the
only name ever displayed. The auth pages call the real API
(`src/lib/auth.ts`); until the API is wired to a database they show an
honest "accounts are being wired up" state and never fake a session.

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

## What this burst built (Phase 0.4 + Phase 1.1 — quiz player, Flashcards, Study guide, slice 4 pages)

The full route skeleton, Programme → Level → Semester → Course, with real
pages at real URLs — a student can bookmark and share any course — plus the
quiz player, Results page, Share score dialog, Flashcards player and Study
guide:

| Route | Page |
| --- | --- |
| `/` | Home — hero, tagline, guest (signed-out) state, guest sample quiz (2 real questions), Programmes section, flagship call-out for Pharmacy Level 200 Semester 2 |
| `/search` | Search — course names, topics, guide titles, past papers, grouped by course. No match says “No match — try the semester page instead.” |
| `/about` | About — what Soma is, who it is for, how accuracy is checked. Plain course names only. |
| `/help` | Help — how each mode works, what XP and levels mean, sign-in troubleshooting, offline note, and the “Report a wrong question” form (saved on this device, queued for the Content Manager until the backend lands). |
| `/privacy` | Privacy — plain language; the real name is never displayed, only the username. What an account holds, why, how long, how to delete it. |
| `/terms` | Terms — plain language; must exist before public sign-up opens. |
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
| `/progress` | My progress — XP (0 until the server awards it), best scores, accuracy over time, Revenge lists, flashcard decks still in progress, and "what should I revise next?" Reads the progress saved on this device until accounts land. Username only — no name shown with no account yet. |
| `/signin` | Sign in — email + password, "server waking up, first load can take up to ~40 seconds" notice, password-reset link. No OTP, no social sign-in. Honest "accounts are being wired up" state until the API answers. |
| `/signup` | Create a free account — exactly five fields in order: Name → Programme → Level → Email → Username → Password. Lands on the student's programme page. No phone number, no email confirmation. |
| `/forgot-password` | Ask for a password-reset email. Honest "not wired yet" state until the email sender lands. |
| `/reset-password` | Choose a new password with the token from the reset email (single-use, 1 hour). |
| `/profile` | Profile & settings — the five fields, username change (once per 30 days), programme/level change, password change, sign-out, two-step account deletion. Signed-out it explains what the profile holds and links to sign-in / sign-up. |
| `/admin` | Content Manager overview — content at a glance, sections, flags for unpublish. Not linked from any public page; editor sign-in gates it once the API lands. |
| `/admin/courses` | Courses — live structure with preview-as-students-see-it links, flag-for-unpublish (with reason), and add-a-course as a draft. |
| `/admin/banks` | Question banks — inventory per course, plus check-a-bank-file (validates a JSON bank file, stores a draft summary only — never publishes). |
| `/admin/reports` | Error reports — the queue from the Help form, with mark-reviewed (stored on this device until the API lands). |
| `/admin/submissions` | Student submissions — empty until the submission form lands with accounts; the queue and its rules are ready. |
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

### Slice 4 — remaining pages + guest sample quiz (this burst)

- **Search (`/search`, `src/lib/search.ts`)** — searches course names and
  descriptions, deck/topic names, study-guide titles and past papers, grouped
  by course, over the existing bank/guide/paper data only. Every result
  points at real content. No match shows exactly “No match — try the semester
  page instead.” with links into the structure.
- **About / Help / Privacy / Terms** — all live, all linked from the header
  (Search, About, Help) and the footer (Search, About, Help, Privacy,
  Terms). Privacy states clearly that the real name is never displayed —
  only the username is — and lists exactly what an account holds, why, how
  long, and how to delete it. Terms are plain language and exist before
  public sign-up opens.
- **Offline state (`src/components/OfflineBanner.tsx`)** — a real banner wired
  into the layout: when the connection drops it says plainly that flashcards
  and notes already loaded still work, while sign-in and server-scored
  quizzes need a connection.
- **Guest sample quiz (on Home, `src/components/SampleQuiz.tsx`)** — 2 real
  questions from the bank, fixed by id (Health Education & Promotion Q3 and
  Organic Chemistry Q128 — both multiple-choice with verified explanations
  that name no source). Picking an answer only highlights it; “Next” is
  disabled until an answer is chosen; no timer, no lives, no XP. After the
  second question: score bar, “You got X out of 2”, full answer review with
  the correct answer and the explanation for each question, “Try the sample
  again” and “Create a free account” (scrolls to the account section on Home,
  which says honestly that accounts arrive in Phase 2 — it does not link to
  a page that does not exist).
- **Error reporting (`src/components/ReportForm.tsx`, on Help)** — course,
  question reference and message; saved on this device under
  `soma.reports.v1` with a “queued for review” state and a clear note that it
  reaches the Content Manager when the backend lands in Phase 2. The form
  never pretends a report has reached a human before it has.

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
plainly. The Home page now carries the guest sample quiz (2 real questions).
When accounts land, the guest line in the build instructions (§4.3) applies
— a full round needs an account, with a one-time import of the scores saved
on the device. Nobody's score is lost by playing now.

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
- `src/lib/progress.ts` + `src/lib/admin.ts` (slice 5) are NOT temporary.
  In Phase 2, `progress.ts` reads GET /me/progress instead of localStorage
  and `admin.ts` reads GET /admin/* instead of its draft store; the pages do
  not change shape. `src/lib/auth.ts` (slice 5) already calls the real §7
  auth endpoints; it switches from its honest "not wired yet" state to live
  behaviour the moment the API answers, with no page changes.

### Slice 5 — Auth (built), My Progress, Profile, Content Manager, seeds

- **Auth: BUILT (pages + API handlers, DB wiring pending). Identity
  verification is DORMANT (Tonna's decision, 2 Dec 2026):** no email
  confirmation, no verification link, no OTP. Sign-up and sign-in are
  email + password, straight in (this overrides the 24-hour verification
  link in Revision 3 of the build instructions — the verify-email /
  resend-verification endpoints are dropped, not built). `/signin` (email +
  password, "server waking up, first load can take up to ~40 seconds"
  notice, password-reset link, no OTP, no social sign-in) and `/signup`
  (exactly five fields in order: Name → Programme → Level → Email →
  Username → Password; no phone number; lands on the student's programme
  page) call the real API through `src/lib/auth.ts` (sessionStorage tokens
  only, 60s timeout, one retry on sign-in). Until the API answers, both
  pages show an honest "accounts are being wired up" state — never a fake
  sign-in, never a stored fake session. `/forgot-password` and
  `/reset-password` (Suspense + `ResetPasswordForm.tsx`) are built the same
  way; password reset by email is the one flow still waiting on an email
  sender, so the API answers 501 until it lands. No email-sending code
  exists anywhere in this repo. Guest mode stays: students browse and
  practise, progress saves on-device.
- **My Progress (`/progress`)** reads the progress saved on this device
  (`src/lib/progress.ts`): best scores, accuracy over time, Revenge lists,
  flashcard decks still in progress, "what should I revise next?" (weakest
  course by accuracy, Revenge count first). XP is 0 with a plain note — XP is
  awarded by the server only, so no XP number is invented on the device.
- **Profile (`/profile`) — BUILT.** The five fields (username is the only
  name displayed; real name and email are private), username change once
  per 30 days (client + server enforced), programme/level change, password
  change, sign-out, and two-step account deletion (password + typed
  username). Signed-out it shows what the profile holds and links to
  sign-in / sign-up; with the API unwired it says so plainly instead of
  faking a session.
- **Content Manager (`/admin/*`)** works on clearly-labelled local draft
  state until the API lands: courses (add draft, preview as students see it,
  flag for unpublish), banks (inventory + validate-a-bank-file, draft summary
  only), reports (the Help-form queue, mark reviewed), submissions (empty
  until the form lands with accounts). Nothing here publishes. Not linked
  from any public page; editor sign-in gates it once the API lands.
- **Seeds (`db/migrations/006–007`) are written.** 006: Pharmacy, levels
  100/200/300/400, semesters 1+2, Level 200 Semester 2 flagship. 007:
  generated by `web/scripts/gen-seed-007.ts` — Bank B, 9 courses (all draft),
  449 questions, 267 flashcards, 3 Basic Pharmacognosy decks; Basic
  Pharmacognosy has 0 questions in the seed (24 on the Study backend).
  Counts verified against the bank (see `db/migrations/README.md`). Notes
  are not seeded — the guide ships separately. **Do not run the migrations
  anywhere from this session: no live database credentials exist here.**
- **Header/footer updated:** a "Sign in" link is back in the header; Home's
  account section links to sign-up / sign-in; the footer says sign-in is
  email + password with no confirmation.

## What is NOT built yet (what the team picks up next)

In build order (see `SOMA-BUILD-INSTRUCTIONS.md` §12):

1. **Phase 2 — wiring (scaffolding done, needs a database + secrets to run).**
   `server/` (Go skeleton) and `db/migrations/` (001–007, seeds written in
   slice 5) are in the repo: the API endpoint table from §7 as stub handlers
   that return honest "not yet wired" errors (never fake data), and the SQL
   tables from §8.1. **Auth handlers are written** (sign-up / login /
   refresh / logout / GET-PATCH-DELETE /me, bcrypt cost 12, HS256 access
   tokens, hashed rotating refresh tokens) but untested against a live
   database — run migrations 001–007 on Neon (as `soma_migrate`), set
   `DATABASE_URL` + `JWT_SECRET` on Railway, then smoke-test sign-up and
   sign-in. Identity verification stays dormant: email + password, **no
   email confirmation** (the verify-email / resend-verification endpoints
   are dropped, not built). Password reset still waits on an email sender.
   See `server/README.md` and `db/migrations/README.md` for the exact env
   vars and the order of work. The go-live gate (§13) is still open: server
   scoring, backup rehearsal, and the human smoke test all wait on the
   wiring.
2. **Phase 1.2 — modes wired to the temporary local fallback**, clearly
   marked `TEMPORARY — remove in Phase 2`. Even the fallback must never
   expose a correct answer before an attempt finishes.
3. **Phase 3 — go-live gate + guest trust tools.** Share result (copy text,
   WhatsApp share, downloadable PNG card with username only) is built in the
   Results page; the Content Manager pages exist as draft state (slice 5) and
   become live with the API; error-report review and the student submission
   queue go live with it.
4. **Phase 4 — the flagship fills up.** Level 200 Semester 2 courses arrive
   through the content pipeline only (checked material → verification gate →
   preview → publish). No course is invented.
5. **Phase 5 — growth.** New semesters, courses, programmes as data; other
   campuses; custom domain; messenger returning.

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
    │   ├── search/page.tsx # search — courses, topics, guides, papers
    │   ├── about/page.tsx  # about Soma
    │   ├── help/page.tsx   # help + report-a-wrong-question form
    │   ├── privacy/page.tsx
    │   ├── terms/page.tsx
    │   ├── quiz/page.tsx   # quiz player route (Study / Test)
    │   ├── flashcards/page.tsx  # flashcards player route
    │   ├── guide/page.tsx  # study guide route
    │   ├── past-papers/page.tsx  # past papers list
    │   ├── past-papers/[paperId]/page.tsx  # one fixed paper
    │   ├── results/[attemptId]/page.tsx  # results + share score
    │   ├── signin/page.tsx   # Sign in (email + password, 40s waking notice)
    │   ├── signup/page.tsx   # Sign up (five fields, lands on programme page)
    │   ├── forgot-password/page.tsx  # Ask for a reset email
    │   ├── reset-password/page.tsx + ResetPasswordForm.tsx  # New password with token
    │   ├── progress/page.tsx  # My progress (on-device until accounts land)
    │   ├── profile/page.tsx  # Profile & settings (five fields, username / programme / password change, sign-out, deletion)
    │   ├── admin/
    │   │   ├── page.tsx  # Content Manager overview
    │   │   ├── courses/page.tsx  # courses: drafts, preview, unpublish flags
    │   │   ├── banks/page.tsx  # banks: inventory + validate-a-bank-file
    │   │   ├── reports/page.tsx  # error reports queue, mark reviewed
    │   │   └── submissions/page.tsx  # student submissions queue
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
    │   ├── PaperPlayer.tsx # past paper player (MCQ / written / list / match / inline)
    │   ├── SampleQuiz.tsx  # guest sample quiz (2 real questions, Home)
    │   ├── ReportForm.tsx  # report a wrong question (Help; queued on-device)
    │   ├── WiringNotice.tsx  # "Accounts are being wired up" (auth pages, Profile)
    │   ├── AdminNav.tsx  # Content Manager nav + draft-state banner
    │   └── OfflineBanner.tsx  # offline banner (layout; plain words)
    ├── lib/
    │   ├── api.ts          # TEMPORARY — the ONE place that calls the API
    │   ├── auth.ts         # auth client — the real §7 auth endpoints (sessionStorage tokens only)
    │   ├── progress.ts     # My Progress aggregation (on-device until accounts land)
    │   ├── admin.ts        # Content Manager draft store (localStorage)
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

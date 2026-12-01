# Soma — Plan & Design

**Tagline:** the sum of what campus knows

**Status:** Plan only. Nothing in this document is built yet. This update records Tonna's answers to the 12 questions asked on 1 December 2026 and applies them throughout. Building starts only after the still-open questions at the end are settled.

**Product in one line:** Soma is a standalone, live exam-practice product — its own repo, its own site, its own app — where a student picks a programme, a level, a semester and a course, then practises real question banks in game modes, with flashcards, notes, XP and progress that follow their account.

This is not a demo, not a test build, and not a feature inside a messenger. It is planned here as if it goes live tomorrow, for real students, on real phones, during exam season. The must-have for go-live is exam preparation itself — the quizzes and practice working. Everything else can wait behind that.

---

## 1. What Soma is — and what it is not

Soma stands on its own:

- Its home is the separate `Tonna2007/soma` repo. The original `kaaf-exam-arena` repo and its live study site are a different thing: they stay untouched, because they are in daily use for studying. Any future work copies first, then changes the copy — never the other way round.
- The Exam Arena content is the **seed**, not the ceiling. It proves the format and fills the first live semester. Soma's structure must hold far more than it.
- The flagship space is **Pharmacy, Level 200, Semester 2**. That is the next semester's space, kept open and ready. The content we already have sits in Level 200, Semester 1 in the same structure.
- The messenger is **coming back later**. It is out of launch scope, and no chat is in the launch product, but the plan and the backend design leave room for it to return later. Result sharing in Soma at launch means download and copy, as it does today.
- Launch scope is **KAAF only**. Soma will grow to other campuses later, and nothing in the launch design should lock it to one campus forever.
- Soma uses **plain course names only** — no course codes anywhere, and no named source material in the product copy. See section 2.

## 2. Non-negotiables

These rules govern every build decision that follows from this plan:

1. **Production from the first commit.** No test decks in the live product, no development sign-in code, no placeholder courses presented as real.
2. **No invented content.** No made-up course names, exam dates, questions, answers or notes. If a slot has no real material yet, it shows as an honest empty space, ready to be filled.
3. **Verified questions only.** Every question bank is checked against its source material before it is published. Borrowed material is paraphrased, never copied word for word. Anything the source does not support is withdrawn, not guessed. Accuracy is checked internally; the product itself never names a source or a course code.
4. **No course codes, no source naming.** Course codes tie Soma to one institution, so they are removed everywhere — pages, cards, search, data and copy. Courses are named in plain language only, for example "Basic Pharmacognosy".
5. **Pages, not one page.** Every level of the structure is its own page with its own link, so a student can bookmark, share and return to an exact course.
6. **Extensible by design.** More programmes, levels, semesters and courses may be added in the future. Adding any of them is a data entry, never a redesign.
7. **$0 hosting that cannot bill.** Tonna's card holds no funds, so every service Soma uses must be on a free tier that cannot auto-charge when a limit is hit. A host that can charge is out, however good it is.
8. **Mobile first, low-end first.** Most students will use mid-range Android phones on campus networks. If Soma is slow or heavy there, it is broken, however nice it looks on a laptop.
9. **App first, wiring after.** The app is built complete with the content we have. Backend wiring follows in the order set out in section 10 — it does not block the app existing.
10. **Free at launch.** Soma is free for students at launch. Paid options may come later as Soma grows; nothing is decided about them yet, and no launch content is held back for a paid tier.

---

## 3. We launch with the materials we already have

Soma does not wait for new content. This is the verified inventory in hand today:

### Level 200, Semester 1 — 9 courses (473 questions, 267 flashcards)

| Course | Questions | Notes |
| --- | ---: | --- |
| Health Education | 127 | From the original Arena bank |
| Organic Chemistry | 106 | Includes 50 type-the-answer IUPAC drills |
| Medical Psychology | 98 | From the original Arena bank |
| Biochemistry 2 | 35 | From the original Arena bank |
| Professional Development | 25 | From the original Arena bank |
| Basic Pharmacognosy | 24 | 3 decks of 8: Anatomy & Microscopy; Plant MacroMorphology; Powders / Starch & Crystals |
| Physiology | 22 | From the original Arena bank |
| Information Technology | 20 | From the original Arena bank |
| Communication Skills | 16 | From the original Arena bank |
| **Total** | **473** | **Plus 267 flashcards and 26 Notes tabs across the 8 Arena courses** |

Basic Pharmacognosy is scored on the server, and already supports sign-in and progress history. It is the model for how every future course should work.

All 8 Arena courses belong in Level 200, Semester 1 — this corrects the earlier placement under Level 100. Together with Basic Pharmacognosy, that semester holds 9 courses at launch.

### Level 100 — no courses yet

Level 100 has no courses yet. Its semester spaces exist in the structure, empty and ready, so courses can be added there later as data.

### Level 200, Semester 2 — the flagship, currently empty

This space opens empty and ready on day one. No course names are listed until Tonna confirms the real Level 200 Semester 2 course list (see Questions — still open). The moment the list and materials arrive, courses are added as data — no rebuild needed.

### A note on audio

No audio files exist in the Arena repo — this was checked file by file. If the audios Tonna remembers live somewhere else, Soma has a place designed for them (section 5, Course page), but nothing audio ships until the real files are located (see Questions — still open).

---

## 4. Structure: Programme → Level → Semester → Course

Every student thinks in this order, so Soma is organised in exactly this order — and nothing in the design assumes Pharmacy is the only programme, Level 200 is the only level, or two is the number of semesters. The structure stays open so more semesters, courses and programmes can be added in the future.

```text
Home
└── Programmes
    ├── Pharmacy (PharmD, KAAF)
    │   ├── Level 100
    │   │   ├── Semester 1        (empty space, ready)
    │   │   └── Semester 2        (empty space, ready — no courses yet)
    │   ├── Level 200
    │   │   ├── Semester 1        (9 courses live)
    │   │   └── Semester 2        (FLAGSHIP — open, awaiting course list)
    │   ├── Level 300             (empty space, ready)
    │   └── Level 400             (empty space, ready)
    └── (coming-soon programme)   (generic slot only — no programme named yet)
```

Rules for the structure:

- Adding a programme, level, semester or course is a **data entry**, never a code change or a redesign.
- Empty levels and semesters still appear, clearly marked as having no courses yet, so the shape of a student's whole programme is visible from day one.
- Every page shows a breadcrumb (Home › Pharmacy › Level 200 › Semester 2 › Course) and a back action that lands on the correct parent page.
- Counts are always real and always visible: courses in a semester, questions and flashcards in a course. A card never claims content that is not there.
- Other programmes are **not named yet**. The plan is to grow, so the Programmes page keeps generic coming-soon slots only until a real second programme is decided.

## 5. Every page, designed

### Home page

The front door and the lobby in one. Hero with the Soma name, tagline and a single clear action: start practising. Below it, the signed-in student's player card (avatar, XP, level, progress bar to the next level) or a sign-in prompt for guests. Only the student's **username** appears here — never their real name. Then the Programmes section, a "continue where you left off" strip for returning students, and the flagship call-out for Pharmacy Level 200 Semester 2. No chat, no feed, nothing that is not study.

### Programmes page

A card for every programme on Soma. On day one that is one live card — Pharmacy (PharmD, KAAF) — with its real counts, plus generic "coming soon" programme slots with no programme named. Selecting a card opens that programme's page.

### Programme page (one per programme)

The programme's levels as cards — Level 100, 200, 300, 400 for PharmD — each showing how many semesters and courses are live inside it. A student should be able to see at a glance which parts of their programme Soma already covers.

### Level page (one per level)

The level's semesters as cards, with course and question counts per semester. Semesters with no content yet are shown honestly as empty and ready.

### Semester page (one per semester)

The semester's courses as cards: course name in plain language only (no codes), question count, flashcard count, whether Notes exist, and the student's own best result in that course if they have one. This is the page a student lives on during a semester, so it also carries an "Add a course" action for authorised content editors only — students never see editing controls.

### Course page (one per course)

The heart of Soma. Each course page has:

- **Mode picker** — Practice, Speed Run, Arena and Boss Fight (rules in section 7), each labelled with its question count and lives/timer so there are no surprises.
- **Flashcards tab** — the course's full deck: flip, previous/next, shuffle, and filter by deck or topic where decks exist.
- **Notes tabs** — the course's notes, organised by deck or topic. Notes carry only verified facts.
- **Audio section (designed, empty until files exist)** — a player slot per topic, shown only for courses that actually have audio files.
- **My record in this course** — attempts, best score, accuracy, and the Revenge list of questions to revisit.

### Quiz player page

One question at a time, built for focus: question, options (or a typed-answer box for drill questions), and a heads-up display showing XP, combo, lives and score where the mode uses them. In Practice, the answer and explanation appear after each question. A Back action lets the student revisit and change an earlier answer before finishing. A visible timer in Speed Run. Leaving mid-quiz asks for confirmation and saves the attempt state where the backend allows it.

### Results page

Shown at the end of every run: score, accuracy, time, max combo, XP earned and level progress. Below it, the **Revenge list** — every missed question with the correct answer — and one-tap actions to retry the same mode, jump to the Revenge questions, or return to the course. The result card can be downloaded as an image or copied, for sharing anywhere the student chooses. Any name on a result card is the student's username only.

### Flashcards page

Reached from a course page, and usable on its own for quick revision: full deck, flip animation, shuffle, deck/topic filter, and a "still learning / know it" mark per card so a deck can be narrowed to the cards that still need work.

### Sign in page

Email and password. A plain notice explains what happens if the server is waking up, so a slow first load never looks like a failure. There is a password-reset route by email. **OTP is ignored for now** — it is not part of launch sign-in. If OTP is ever added later, it will be via email only.

### Sign up page

A short, real registration asking for exactly:

- **Name** — collected for the account, but **never displayed**
- **Programme** — chosen from Soma's real structure
- **Email**
- **Password**
- **Username** (preferred name) — the **only name shown on display** anywhere in Soma

No phone number is asked for at sign-up. Once registered, a new student's home is personal from the first visit, and everywhere Soma shows who they are, it shows their username.

### My Progress page

The student's own record across Soma: XP and level, attempts by course, best scores, accuracy over time, Revenge lists gathered in one place, and flashcard decks still in progress. This is the page that answers "what should I revise next?" It shows the username, never the real name.

### Profile & Settings page

Username (the display name, changeable within the rules set at build time), programme (changeable when a student moves up), sign-out, and account deletion. The real name is held on the account but is not displayed on this page as a public name, and it never appears elsewhere in the product. No settings that do nothing.

### Search page

Search across course names, topics and note titles, with results grouped by course. No course codes are searched, because no codes exist in Soma. Search never invents results: if nothing matches, it says so and suggests the semester page instead.

### About page

What Soma is, who it is for, and how accuracy is checked. Written for a student deciding whether to trust it with exam revision — and for a lecturer asking the same question. It uses plain course names only and names no source material.

### Help page

How each mode works, what XP and levels mean, what to do when sign-in fails or a password-reset email does not arrive, and how to report a wrong question — with a real reporting route, because a reported error must reach a human.

### Privacy and Terms pages

Plain-language pages covering what account data Soma holds (name, email, programme, username and progress), why, how long, and how to have it deleted; and the terms students accept at sign-up. The privacy copy must be clear that the real name is never displayed — only the username is. These pages must exist before public sign-up opens, not after.

### 404 and offline pages

A 404 that routes the student back into the structure instead of dead-ending, and an offline state that says plainly what needs a connection (sign-in, server-scored quizzes) and what still works without one (already-loaded flashcards and notes).

### Admin / Content Manager pages (signed-in editors only)

Not public pages, but production needs them from the start: add a programme, level, semester or course; upload or edit a question bank; add flashcards and notes; preview a course exactly as students see it before publishing; unpublish a course with errors; review student error reports; and review **student content submissions** (section 9). Publishing is a deliberate step — nothing goes live by accident.

## 6. The journeys that must work on day one

- **First visit, no account:** Home → Pharmacy → Level 200 → Semester 1 → pick a course → try Practice → prompted to create an account to save XP and progress.
- **New sign-up:** Sign up with name, programme, email, password and username → land on their programme page → first course is one tap away.
- **Returning revision:** Sign in with email and password → Home shows "continue" and My Progress → Revenge list → retry missed questions.
- **Flagship student:** Pharmacy → Level 200 → Semester 2 → honest empty space today; real courses the moment the confirmed list and materials are added.
- **Reporting an error:** Any question → Report → editor sees it in the Content Manager → corrected bank is republished.
- **Submitting content:** Student submits a request and drops their material → it is routinely checked → only checked material becomes questions (section 9).

---

## 7. Design system

Soma should look like one product on every page — bold, campus-energy, and unmistakably green and gold.

| Element | Specification |
| --- | --- |
| Forest green | `#145C38` — primary surfaces and actions |
| Deep green | `#0B3D26` — dark surfaces, headers, depth |
| Gold | `#E3A857` — accents, XP, highlights, calls to action |
| Headings | Fraunces — character and confidence |
| Interface text | Inter — clean and readable at small sizes |
| Logo | The chosen Soma mark: dots gathering into a chat bubble, used as the study product's mark unless Tonna replaces it (still open) |
| Tagline | "the sum of what campus knows" |
| Domain at launch | The host (Vercel) domain for now; a custom domain will be bought later |

Design rules:

- **Poster energy, study clarity.** Big confident headings and gold accents, but a quiz question is never decoration — question text gets the highest contrast and the largest comfortable size on its page.
- **Cards for structure.** Programmes, levels, semesters and courses are all cards with the same anatomy: name, real counts, one clear action. A student learns the pattern once.
- **Touch targets for real phones.** Nothing tappable is small, close to its neighbour, or dependent on hover.
- **Light on data.** Pages load in pieces — a semester loads its courses, a course loads its bank — never the whole product up front. Images and animation never block a question from appearing.
- **Consistent game language.** XP, combo, lives and Revenge mean the same thing in every course and every mode, with the same icons and colours.
- **Accessible by default.** Sufficient contrast on green/gold combinations, visible focus states, text that survives 200% zoom, and no information carried by colour alone (lives and correctness always have text or icons too).
- **Empty states are designed, not blank.** An empty semester explains itself, shows the structure around it, and tells the student what will appear there.
- **Usernames only on display.** Wherever a design shows a person's name — player card, result card, progress — it is the username. The real name never appears in a design mock or a live page.

---

## 8. Game and learning design

The Arena format works, so Soma keeps it whole — with production rules written down so every course behaves identically:

| Mode | Lives | Timer | Feedback |
| --- | --- | --- | --- |
| Practice | Infinite | None | Answer and explanation after each question |
| Speed Run | — | 45 seconds per question | At the end of the run |
| Arena | 3 lives | None | At the end of the run |
| Boss Fight | 5 lives | None | Full bank, end of run |

- **Question types:** multiple choice, and type-the-answer drills (the IUPAC naming drills in Organic Chemistry are the model). Typed answers need a fair matching rule — case and spacing should never fail a correct answer.
- **XP and levels:** XP is earned per correct answer, with combo bonuses for streaks. The player card on Home and My Progress always agree, because both read the same account record once the backend is wired.
- **Revenge list:** every missed question is kept per course, and can be practised on its own. Clearing a question from the list requires answering it correctly in a later run.
- **Correct answers are never leaked early:** in server-scored courses, the correct answer is not present in the page before the attempt is finished — the current Basic Pharmacognosy backend already enforces this, and it is the standard for all wired courses.
- **Explanations are verified, not invented.** An explanation is written from the same verified material as the question. If there is no verified explanation, the question shows the correct answer without an invented one.

---

## 9. Data model and content pipeline

### Data model (what the backend holds)

- **Programme** — name, institution, description.
- **Level** — belongs to a programme (100, 200, 300, 400…).
- **Semester** — belongs to a level (Semester 1, Semester 2…).
- **Course** — belongs to a semester: plain name only (no code), description, published or draft.
- **Deck / Topic** — belongs to a course; groups questions, flashcards and notes (the three decks in Basic Pharmacognosy are the model).
- **Question** — course and deck, type, prompt, options, correct answer, explanation, internal verification reference (never displayed in the product).
- **Flashcard** — course and deck, front, back.
- **Note** — course and deck, title, body.
- **User** — name (collected, never displayed), username (preferred name — the only name displayed), email, password hash, programme, XP, level.
- **Attempt** — user, course, mode, score, accuracy, combo, XP earned, started/finished times.
- **Attempt answer** — attempt, question, given answer, correct or not.
- **Error report** — user, question, message, status.
- **Content submission** — user, course or requested course, dropped material, checking status, outcome.

The data model leaves room for the messenger to return later: users and programmes are not designed in a way that would block a future messenger being attached to the same accounts. No messenger tables or features are built at launch.

### How new content gets in

1. Material arrives in one of two ways: from Tonna / an editor directly, or from a **student submission** — a student can submit a request and just drop their slides, which then enter the checking queue.
2. Submitted and editor-supplied material is **routinely checked** before anything is drafted from it. Unchecked material never becomes questions.
3. Questions are drafted from the checked material, one course at a time.
4. Each bank passes the verification gate: checked against the checked material, borrowed wording paraphrased, unsupported items withdrawn.
5. The course is built as a draft in the Content Manager and previewed end to end — played, not just viewed.
6. An editor publishes it. Only then do counts on programme, level and semester pages change.

**AI generation is not part of this pipeline now.** It may be wired in later to help draft questions from checked material — that is a future decision, not a launch feature.

This pipeline is how Level 200 Semester 2 fills up, and how a second programme or a second campus starts without touching the app's design.

---

## 10. Backend, accounts and wiring — app first, then in this order

The existing Soma Study backend is the starting point: a Go API already running with a Postgres database, Study endpoints for sets, attempts, answers, review and history, and server-side scoring that Basic Pharmacognosy uses today. Soma's own backend grows from that pattern, in its own home, in this order:

1. **Content in the database.** The 8 Arena banks and Basic Pharmacognosy are stored as programmes, levels, semesters, courses, decks, questions, flashcards and notes (section 9) — served by the API, with the in-app banks kept only as an offline fallback.
2. **Real sign-up and sign-in — email and password.** Sign-up collects name, programme, email, password and username. Sign-in is email and password, with password reset by email. The development test code is removed before any public launch — a shared code is not sign-in. **OTP is ignored for now**; if it is ever added, it will be by email only.
3. **Accounts hold progress.** XP, attempts, Revenge lists and flashcard state move from the device to the account, so a student keeps their record on a new phone.
4. **Hardening.** Locked-down cross-origin rules (no wide-open access), rate limits on sign-in and password-reset requests, and attempt rules enforced on the server (for example, no answering the same attempt question twice).
5. **Backups and recovery.** Scheduled database backups on a free tier, and a written restore step that has actually been tested once.

Until step 2 lands, Soma can exist as a complete app with the banks in it — but it does not open public sign-up, and it is not called launched.

---

## 11. Production readiness — the go-live gate

Soma goes live only when every line here passes. The gate is weighted to the launch must-have: **exam preparation working**. This is the checklist for "live tomorrow":

- [ ] All pages in section 5 exist, are linked in the breadcrumb structure, and have designed empty, loading and error states.
- [ ] Content counts on every card match the real banks (473 questions / 267 flashcards at launch).
- [ ] No course codes and no named source material appear anywhere in the product.
- [ ] Every bank has passed the verification gate in section 9.
- [ ] Email-and-password sign-up and sign-in work end to end on a real phone; the development code is gone. Sign-up asks for name, programme, email, password and username only, and only the username is ever displayed.
- [ ] Server scoring verified: no correct answers visible in a page before an attempt finishes.
- [ ] Cold start handled honestly: first load after sleep shows a waking notice and allows generous time (the current stack can take up to ~40 seconds to wake; the 60-second timeout and retry pattern from the earlier sign-in fix is the minimum standard).
- [ ] Performance checked on a mid-range Android phone over a slow connection: first question playable quickly, pages loading in pieces, no full-product upfront load.
- [ ] Hosting confirmed $0 and unable to auto-charge, for the site, the API and the database, with free-tier limits written down and alarms understood. Launch is on the host (Vercel) domain.
- [ ] Privacy and Terms pages published; account deletion works.
- [ ] Error reporting reaches a human; Content Manager publish/unpublish tested; student submission queue works.
- [ ] Database backup taken and a restore rehearsed.
- [ ] Full smoke test played by a human: sign up, sign in, one full run in each of the four modes, flashcards, notes, Revenge retry, result download — on phone and laptop.
- [ ] Rollback known: the previous working deployment can be restored in minutes, and the original Arena study site is never part of any deploy.

---

## 12. Roadmap

- **Phase 0 — Decisions.** The 12 questions from the first plan draft have been answered (section 14A). The still-open questions in section 14B remain to be settled. No building happens until the must-answer open items are closed.
- **Phase 1 — The app.** All pages in section 5, the design system in section 7, and the launch content in section 3, working as a complete app — with exam preparation (quizzes and practice) as the priority.
- **Phase 2 — Wiring.** Backend steps in section 10, in order: content in the database, real email-and-password accounts, hardening, backups.
- **Phase 3 — Go-live gate.** Section 11 checklist, line by line, then launch to the first real students — KAAF only, free, on the host domain.
- **Phase 4 — The flagship fills up.** Level 200 Semester 2 courses added through the content pipeline as confirmed materials arrive. Student submissions begin feeding the pipeline.
- **Phase 5 — Growth.** New semesters, courses and programmes added as data; growth beyond KAAF to other campuses; a custom domain bought; paid options considered (undecided); AI-assisted question drafting considered (not now); audio added if the files are found; and the messenger returning — each as growth, not a redesign.

## 13. Risks and honest gaps

- **The flagship course list is unknown.** Level 200 Semester 2 cannot be populated until the real courses are confirmed. The space is designed; the content cannot be invented. *(Still open — section 14B.)*
- **The audios have not been located.** No audio files are in the repo, and where they live is still unknown. *(Still open — section 14B.)*
- **Free tiers have ceilings.** Database size, compute hours and cold starts are real limits. Soma's design (small pages, server scoring, waking notices) assumes them rather than pretending they are not there.
- **One editor is a bottleneck.** If only Tonna can check submissions, verify and publish banks, content speed is Tonna's speed. Editor roles are still to be decided. *(Still open — section 14B.)*
- **Student submissions need checking capacity.** The drop-and-check plan only works if submissions are actually checked routinely. If the queue grows faster than it is checked, submissions must be paused honestly rather than left unreviewed.
- **Exam-season timing.** Students are revising now. Any change that touches a tool students already use to study repeats the Arena disruption — which is why Soma is separate, and why launches happen between, not during, peak revision where possible.

---

## 14. Questions for Tonna

### 14A. Answered — decisions locked (1 December 2026)

These 12 answers are now applied throughout this plan:

- **A1. Structure stays extensible — ANSWERED.** Keep space for all of it: more semesters, courses and programmes may be added in the future. Adding them is data, not a redesign. *(Sections 2, 4, 12.)*
- **A2. Sign-in and sign-up — ANSWERED.** Sign-in uses email and password. Sign-up asks for Name, programme, email, password and username (preferred name). The username is the **only** name shown on display; the real name is collected but never displayed. *(Sections 5, 9, 10, 11.)*
- **A3. OTP — ANSWERED.** Ignore OTP for now. Even if OTP is decided on later, it would be via email only. No phone-based sign-in is planned. *(Sections 5, 10.)*
- **A4. Semester placement corrected — ANSWERED.** All 8 Arena courses are for **Level 200, First Semester** — not Level 100, Semester 2. Level 200 Semester 1 now holds 9 courses (the 8 Arena courses plus Basic Pharmacognosy). Level 100 has no courses yet. Level 200 Semester 2 remains the open flagship space for the next semester. *(Sections 1, 3, 4, 6.)*
- **A5. No codes, no source naming — ANSWERED.** Remove **all** course codes everywhere — codes tie Soma to KAAF. Remove **all** references to source material by name from the product copy and this plan. Use plain course names only, for example "Basic Pharmacognosy". Accuracy is still checked internally. *(Sections 2, 3, 5, 9, 11.)*
- **A6. Other programmes — ANSWERED.** No specific programmes yet — "we have a plan to grow." Keep generic coming-soon programme slots only; do not name a future programme. *(Sections 4, 5.)*
- **A7. Student submissions — ANSWERED.** Students can submit a request, and the plan is that they can just drop their slides, which then get routinely checked before becoming questions. AI generation may be wired in later — not now. *(Sections 5, 6, 9.)*
- **A8. Price — ANSWERED.** Free at launch; Soma will grow from there. Paid options are undecided and for later. *(Sections 2, 12.)*
- **A9. Domain — ANSWERED.** The host domain for now (the Vercel domain). A custom domain will be bought later. *(Sections 7, 11, 12.)*
- **A10. Launch must-have — ANSWERED.** The must-have for go-live is exam preparation itself — the quizzes and practice working. Other things can wait. *(Sections 11, 12.)*
- **A11. Messenger — ANSWERED.** The messenger is coming back later. It is out of launch scope, but the plan leaves room for it. *(Sections 1, 9, 12.)*
- **A12. Campus scope — ANSWERED.** On launch, KAAF only — but Soma will grow to other campuses later. *(Sections 1, 12.)*

### 14B. Still open — not yet answered

Nothing below has been decided. They stay open until Tonna answers them, and the must-answer group still blocks a full build of the affected parts.

**Must answer before any build of the affected part**

- **OPEN — Flagship courses:** What are the real Level 200, Semester 2 courses, in plain names only? And what materials do we have for each?
- **OPEN — Audios:** Where are the audios — Drive, phone, WhatsApp, somewhere else? What are they recordings of, and which courses do they belong to?
- **OPEN — Guest practice:** Must a student have an account to practise at all, or can guests play with XP saved only after sign-up?

**Decide during the build**

- **OPEN — Name, tagline and logo final?** Is the current Soma name, tagline ("the sum of what campus knows") and dots-into-a-bubble logo final for launch, or do any of them change first?
- **OPEN — Levels in full:** How far does each programme's structure run (for example, does PharmD continue beyond Level 400), and is it two semesters per level throughout? The structure is extensible either way (A1), but the empty spaces shown on day one need a shape.
- **OPEN — Empty spaces:** For Level 100 and Levels 300/400, show them as empty spaces from day one (the current plan's approach, so the shape is visible), or hide a level/semester until it has a course?
- **OPEN — Leaderboards:** None, per-course, per-semester, or overall? If any, they would show usernames only. Public, opt-in, or classmates only?
- **OPEN — Offline:** Should already-opened courses, flashcards and notes keep working with no connection, and should offline Practice results sync when the student reconnects?
- **OPEN — Result cards:** Keep download + copy only, or add direct share buttons for specific apps? (Any name on a card is the username — A2.)
- **OPEN — Editors:** Who besides Tonna can add and publish content, and who checks student submissions when the material is not from Tonna's own course?
- **OPEN — Speed Run timing:** Is 45 seconds per question right for every course, or should timing vary by course (for example, longer for calculation-heavy courses)?
- **OPEN — Moving up:** Should a student's programme/level/semester update automatically each semester, be changed manually in Settings, or be confirmed with a prompt at the start of a new semester?
- **OPEN — Error reports:** Should a student be told when a question they reported is fixed? And should corrected questions be re-served to students who already attempted them?

**Decide before growth (Phase 4–5)**

- **OPEN — Second programme and second campus:** Which programme is second, and which campus is first after KAAF? (A6 and A12 confirm growth is planned, but name neither.)
- **OPEN — Shared or separate spaces:** Will other programmes and campuses share one Soma, or could one ever need its own separate space with its own editors?
- **OPEN — Audio design:** If audio is found, should it live inside course pages topic by topic, or get its own listening page per course?
- **OPEN — Web or app:** Should Soma stay web-only for now, or is a phone app (installable from the web, or a real app-store app) part of the plan after launch?
- **OPEN — Paid options:** What, if anything, becomes paid as Soma grows? (A8 settles launch only: free.)
- **OPEN — AI drafting:** When, if ever, is AI wired into the content pipeline, and what checking would its drafts need? (A7: not now.)
- **OPEN — Messenger return:** When does the messenger come back, and how does it sit alongside Soma when it does? (A11 settles that it returns later, not how or when.)
- **OPEN — Custom domain:** Which custom domain will be bought, and when? (A9: later, host domain for now.)
- **OPEN — Success:** What does success look like one semester after launch — how many students, which courses, and what would make Tonna say Soma worked?

---

*End of plan. Next step: Tonna answers the still-open questions in section 14B, starting with the flagship Level 200 Semester 2 course list and the audios. Building begins after that, and not before.*

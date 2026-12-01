# Soma — Plan & Design

**Tagline:** the sum of what campus knows

**Status:** Plan only. Nothing in this document is built yet. Building starts only after the questions at the end are answered.

**Product in one line:** Soma is a standalone, live exam-practice product — its own repo, its own site, its own app — where a student picks a programme, a level, a semester and a course, then practises real question banks in game modes, with flashcards, notes, XP and progress that follow their account.

This is not a demo, not a test build, and not a feature inside a messenger. It is planned here as if it goes live tomorrow, for real students, on real phones, during exam season.

---

## 1. What Soma is — and what it is not

Soma stands on its own:

- Its home is the separate `Tonna2007/soma` repo. The original `kaaf-exam-arena` repo and its live study site are a different thing: they stay untouched, because they are in daily use for studying. Any future work copies first, then changes the copy — never the other way round.
- The Exam Arena content is the **seed**, not the ceiling. It proves the format and fills the first semester. Soma's structure must hold far more than it.
- The flagship space is **Pharmacy, Level 200, Semester 2**. That is the semester Soma is being built for. Earlier content sits underneath it in the same structure.
- The messenger/chat product is out of scope for Soma. No chat tabs, no chat sharing, no dependency on it. Result sharing in Soma means download and copy, as it does today.

## 2. Non-negotiables

These rules govern every build decision that follows from this plan:

1. **Production from the first commit.** No test decks in the live product, no dev sign-in code, no placeholder courses presented as real.
2. **No invented content.** No made-up course names, exam dates, questions, answers or notes. If a slot has no real material yet, it shows as an honest empty space, ready to be filled.
3. **Verified questions only.** Every question bank is checked against its source material — lecturer slides first. Borrowed material is paraphrased, never copied word for word. Anything the source does not support is withdrawn, not guessed.
4. **Pages, not one page.** Every level of the structure is its own page with its own link, so a student can bookmark, share and return to an exact course.
5. **$0 hosting that cannot bill.** Tonna's card holds no funds, so every service Soma uses must be on a free tier that cannot auto-charge when a limit is hit. A host that can charge is out, however good it is.
6. **Mobile first, low-end first.** Most students will use mid-range Android phones on campus networks. If Soma is slow or heavy there, it is broken, however nice it looks on a laptop.
7. **App first, wiring after.** The app is built complete with the content we have. Backend wiring follows in the order set out in section 10 — it does not block the app existing.

---

## 3. We launch with the materials we already have

Soma does not wait for new content. This is the verified inventory in hand today:

### Level 100, Semester 2 — the Arena seed (449 questions, 267 flashcards)

| Course | Questions | Notes |
| --- | ---: | --- |
| Health Education | 127 | From the original Arena bank |
| Organic Chemistry | 106 | Includes 50 type-the-answer IUPAC drills |
| Medical Psychology | 98 | From the original Arena bank |
| Biochemistry 2 | 35 | From the original Arena bank |
| Physiology | 22 | From the original Arena bank |
| Information Technology | 20 | From the original Arena bank |
| Communication Skills | 16 | From the original Arena bank |
| Professional Development | 25 | From the original Arena bank |
| **Total** | **449** | **Plus 267 flashcards and 26 Notes tabs across the 8 courses** |

### Level 200, Semester 1 — live via the API (24 questions)

| Course | Questions | Decks |
| --- | ---: | --- |
| KSP 203 Basic Pharmacognosy | 24 | 3 decks of 8: Anatomy & Microscopy; Plant MacroMorphology; Powders / Starch & Crystals |

KSP 203 is seeded from Dr Daniel Anokwah's lecturer slides, is scored on the server, and already supports sign-in and progress history. It is the model for how every future course should work.

### Level 200, Semester 2 — the flagship, currently empty

This space opens empty and ready on day one. No course names are listed until Tonna confirms the real Level 200 Semester 2 course list (see Questions, Q6). The moment the list and materials arrive, courses are added as data — no rebuild needed.

### A note on audio

No audio files exist in the Arena repo — this was checked file by file. If the audios Tonna remembers live somewhere else, Soma has a place designed for them (section 5, Course page), but nothing audio ships until the real files are located (see Questions, Q7).

---

## 4. Structure: Programme → Level → Semester → Course

Every student thinks in this order, so Soma is organised in exactly this order — and nothing in the design assumes Pharmacy is the only programme, Level 200 is the only level, or two is the number of semesters.

```text
Home
└── Programmes
    └── Pharmacy (PharmD, KAAF)
        ├── Level 100
        │   ├── Semester 1        (empty space, ready)
        │   └── Semester 2        (8 courses live — the Arena seed)
        ├── Level 200
        │   ├── Semester 1        (KSP 203 live)
        │   └── Semester 2        (FLAGSHIP — open, awaiting course list)
        ├── Level 300             (empty space, ready)
        └── Level 400             (empty space, ready)
    └── (next programme)          (added as data when it exists)
```

Rules for the structure:

- Adding a programme, level, semester or course is a **data entry**, never a code change or a redesign.
- Empty levels and semesters still appear, clearly marked as having no courses yet, so the shape of a student's whole programme is visible from day one.
- Every page shows a breadcrumb (Home › Pharmacy › Level 200 › Semester 2 › Course) and a back action that lands on the correct parent page.
- Counts are always real and always visible: courses in a semester, questions and flashcards in a course. A card never claims content that is not there.

## 5. Every page, designed

### Home page

The front door and the lobby in one. Hero with the Soma name, tagline and a single clear action: start practising. Below it, the signed-in student's player card (avatar, XP, level, progress bar to the next level) or a sign-in prompt for guests. Then the Programmes section, a "continue where you left off" strip for returning students, and the flagship call-out for Pharmacy Level 200 Semester 2. No chat, no feed, nothing that is not study.

### Programmes page

A card for every programme on Soma. On day one that is one live card — Pharmacy (PharmD, KAAF) — with its real counts, plus clearly marked "coming soon" spaces only if Tonna approves naming future programmes before they exist (see Questions, Q8). Selecting a card opens that programme's page.

### Programme page (one per programme)

The programme's levels as cards — Level 100, 200, 300, 400 for PharmD — each showing how many semesters and courses are live inside it. A student should be able to see at a glance which parts of their programme Soma already covers.

### Level page (one per level)

The level's semesters as cards, with course and question counts per semester. Semesters with no content yet are shown honestly as empty and ready.

### Semester page (one per semester)

The semester's courses as cards: course name and code, question count, flashcard count, whether Notes exist, and the student's own best result in that course if they have one. This is the page a student lives on during a semester, so it also carries an "Add a course" action for authorised content editors only — students never see editing controls.

### Course page (one per course)

The heart of Soma. Each course page has:

- **Mode picker** — Practice, Speed Run, Arena and Boss Fight (rules in section 7), each labelled with its question count and lives/timer so there are no surprises.
- **Flashcards tab** — the course's full deck: flip, previous/next, shuffle, and filter by deck or topic where decks exist.
- **Notes tabs** — the course's notes, organised exactly as the source material organises them. Notes carry only facts already in the verified source material.
- **Audio section (designed, empty until files exist)** — a player slot per topic, shown only for courses that actually have audio files.
- **My record in this course** — attempts, best score, accuracy, and the Revenge list of questions to revisit.

### Quiz player page

One question at a time, built for focus: question, options (or a typed-answer box for drill questions), and a heads-up display showing XP, combo, lives and score where the mode uses them. In Practice, the answer and explanation appear after each question. A Back action lets the student revisit and change an earlier answer before finishing. A visible timer in Speed Run. Leaving mid-quiz asks for confirmation and saves the attempt state where the backend allows it.

### Results page

Shown at the end of every run: score, accuracy, time, max combo, XP earned and level progress. Below it, the **Revenge list** — every missed question with the correct answer — and one-tap actions to retry the same mode, jump to the Revenge questions, or return to the course. The result card can be downloaded as an image or copied, for sharing anywhere the student chooses.

### Flashcards page

Reached from a course page, and usable on its own for quick revision: full deck, flip animation, shuffle, deck/topic filter, and a "still learning / know it" mark per card so a deck can be narrowed to the cards that still need work.

### Sign in page

Phone number and a one-time code, matching the sign-in students already use for KSP 203 — but production-grade: real codes from a real SMS provider, sensible expiry, retry and resend, and a plain notice of what happens if the server is waking up, so a slow first load never looks like a failure.

### Sign up page

A short, real registration: name, phone number, programme, level and semester, with the one-time code confirming the phone belongs to them. Programme, level and semester are chosen from Soma's real structure, so a new student's home and semester pages are personal from the first visit. The exact fields are a decision for Tonna (see Questions, Q11–Q13).

### My Progress page

The student's own record across Soma: XP and level, attempts by course, best scores, accuracy over time, Revenge lists gathered in one place, and flashcard decks still in progress. This is the page that answers "what should I revise next?"

### Profile & Settings page

Display name, programme/level/semester (changeable when a student moves up), sign-out, and account deletion. No settings that do nothing.

### Search page

Search across course names, codes, topics and note titles, with results grouped by course. Search never invents results: if nothing matches, it says so and suggests the semester page instead.

### About page

What Soma is, who it is for, where the questions come from, and how accuracy is checked. Written for a student deciding whether to trust it with exam revision — and for a lecturer asking the same question.

### Help page

How each mode works, what XP and levels mean, what to do when a code does not arrive, and how to report a wrong question — with a real reporting route, because a reported error must reach a human.

### Privacy and Terms pages

Plain-language pages covering what account data Soma holds (name, phone, progress), why, how long, and how to have it deleted; and the terms students accept at sign-up. These must exist before public sign-up opens, not after.

### 404 and offline pages

A 404 that routes the student back into the structure instead of dead-ending, and an offline state that says plainly what needs a connection (sign-in, server-scored quizzes) and what still works without one (already-loaded flashcards and notes).

### Admin / Content Manager pages (signed-in editors only)

Not public pages, but production needs them from the start: add a programme, level, semester or course; upload or edit a question bank; add flashcards and notes; preview a course exactly as students see it before publishing; unpublish a course with errors; and review student error reports. Publishing is a deliberate step — nothing goes live by accident.

---

## 6. The journeys that must work on day one

- **First visit, no account:** Home → Pharmacy → Level 100 → Semester 2 → pick a course → try Practice → prompted to create an account to save XP and progress.
- **New sign-up:** Sign up → confirm phone → land on their own programme/level/semester page → first course is one tap away.
- **Returning revision:** Sign in → Home shows "continue" and My Progress → Revenge list → retry missed questions.
- **Flagship student:** Pharmacy → Level 200 → Semester 2 → honest empty space today; real courses the moment the confirmed list and materials are added.
- **Reporting an error:** Any question → Report → editor sees it in the Content Manager → corrected bank is republished.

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
| Logo | The chosen Soma mark: dots gathering into a chat bubble, used as the study product's mark unless Tonna replaces it (Q3) |
| Tagline | "the sum of what campus knows" |

Design rules:

- **Poster energy, study clarity.** Big confident headings and gold accents, but a quiz question is never decoration — question text gets the highest contrast and the largest comfortable size on its page.
- **Cards for structure.** Programmes, levels, semesters and courses are all cards with the same anatomy: name, real counts, one clear action. A student learns the pattern once.
- **Touch targets for real phones.** Nothing tappable is small, close to its neighbour, or dependent on hover.
- **Light on data.** Pages load in pieces — a semester loads its courses, a course loads its bank — never the whole product up front. Images and animation never block a question from appearing.
- **Consistent game language.** XP, combo, lives and Revenge mean the same thing in every course and every mode, with the same icons and colours.
- **Accessible by default.** Sufficient contrast on green/gold combinations, visible focus states, text that survives 200% zoom, and no information carried by colour alone (lives and correctness always have text or icons too).
- **Empty states are designed, not blank.** An empty semester explains itself, shows the structure around it, and tells the student what will appear there.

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
- **Correct answers are never leaked early:** in server-scored courses, the correct answer is not present in the page before the attempt is finished — the KSP 203 backend already enforces this, and it is the standard for all wired courses.
- **Explanations come from the source.** An explanation is written from the same verified material as the question. If there is no sourced explanation, the question shows the correct answer without an invented one.

---

## 9. Data model and content pipeline

### Data model (what the backend holds)

- **Programme** — name, institution, description.
- **Level** — belongs to a programme (100, 200, 300, 400…).
- **Semester** — belongs to a level (Semester 1, Semester 2…).
- **Course** — belongs to a semester: name, code, description, published or draft.
- **Deck / Topic** — belongs to a course; groups questions, flashcards and notes (KSP 203's three decks are the model).
- **Question** — course and deck, type, prompt, options, correct answer, explanation, source reference.
- **Flashcard** — course and deck, front, back.
- **Note** — course and deck, title, body.
- **User** — name, phone, programme, level, semester, XP, level.
- **Attempt** — user, course, mode, score, accuracy, combo, XP earned, started/finished times.
- **Attempt answer** — attempt, question, given answer, correct or not.
- **Error report** — user, question, message, status.

### How new content gets in

1. Source material arrives — lecturer slides first, other material clearly labelled as such.
2. Questions are drafted from the source, one course at a time.
3. Each bank passes the verification gate: checked against the slides, borrowed wording paraphrased, unsupported items withdrawn.
4. The course is built as a draft in the Content Manager and previewed end to end — played, not just viewed.
5. An editor publishes it. Only then do counts on programme, level and semester pages change.

This pipeline is how Level 200 Semester 2 fills up, and how a second programme starts without touching the app's design.

---

## 10. Backend, accounts and wiring — app first, then in this order

The existing Soma Study backend is the starting point: a Go API already running with a Postgres database, Study endpoints for sets, attempts, answers, review and history, and server-side scoring that KSP 203 uses today. Soma's own backend grows from that pattern, in its own home, in this order:

1. **Content in the database.** The 8 Arena banks and KSP 203 are stored as programmes, levels, semesters, courses, decks, questions, flashcards and notes (section 9) — served by the API, with the in-app banks kept only as an offline fallback.
2. **Real sign-up and sign-in.** Phone plus one-time code from a real SMS provider. The development test code is removed before any public launch — a shared code is not sign-in.
3. **Accounts hold progress.** XP, attempts, Revenge lists and flashcard state move from the device to the account, so a student keeps their record on a new phone.
4. **Hardening.** Locked-down cross-origin rules (no wide-open access), rate limits on sign-in and code requests, and attempt rules enforced on the server (for example, no answering the same attempt question twice).
5. **Backups and recovery.** Scheduled database backups on a free tier, and a written restore step that has actually been tested once.

Until step 2 lands, Soma can exist as a complete app with the banks in it — but it does not open public sign-up, and it is not called launched.

## 11. Production readiness — the go-live gate

Soma goes live only when every line here passes. This is the checklist for "live tomorrow":

- [ ] All pages in section 5 exist, are linked in the breadcrumb structure, and have designed empty, loading and error states.
- [ ] Content counts on every card match the real banks (449 / 267 / 24 at launch).
- [ ] Every bank has passed the verification gate in section 9.
- [ ] Real SMS sign-up/sign-in works end to end on a real phone; the dev code is gone.
- [ ] Server scoring verified: no correct answers visible in a page before an attempt finishes.
- [ ] Cold start handled honestly: first load after sleep shows a waking notice and allows generous time (the current stack can take up to ~40 seconds to wake; the 60-second timeout and retry pattern from the KSP 203 fix is the minimum standard).
- [ ] Performance checked on a mid-range Android phone over a slow connection: first question playable quickly, pages loading in pieces, no full-product upfront load.
- [ ] Hosting confirmed $0 and unable to auto-charge, for the site, the API and the database, with free-tier limits written down and alarms understood.
- [ ] Privacy and Terms pages published; account deletion works.
- [ ] Error reporting reaches a human; Content Manager publish/unpublish tested.
- [ ] Database backup taken and a restore rehearsed.
- [ ] Full smoke test played by a human: sign up, sign in, one full run in each of the four modes, flashcards, notes, Revenge retry, result download — on phone and laptop.
- [ ] Rollback known: the previous working deployment can be restored in minutes, and the original Arena study site is never part of any deploy.

---

## 12. Roadmap

- **Phase 0 — Decisions (now).** Tonna answers the questions in section 14. No building happens in this phase.
- **Phase 1 — The app.** All pages in section 5, the design system in section 7, and the launch content in section 3, working as a complete app.
- **Phase 2 — Wiring.** Backend steps in section 10, in order: content in the database, real accounts, hardening, backups.
- **Phase 3 — Go-live gate.** Section 11 checklist, line by line, then launch to the first real students.
- **Phase 4 — The flagship fills up.** Level 200 Semester 2 courses added through the content pipeline as confirmed materials arrive.
- **Phase 5 — Growth.** New semesters, then a second programme outside Pharmacy, then audio if the files are found — each as data and content, not redesigns.

## 13. Risks and honest gaps

- **The flagship course list is unknown.** Level 200 Semester 2 cannot be populated until the real courses are confirmed. The space is designed; the content cannot be invented.
- **SMS costs money.** Real one-time codes need an SMS provider. Whether a genuinely $0 route exists at launch volume is an open question (Q12) — if not, launch scope or sign-in method must change, not the budget rule.
- **Free tiers have ceilings.** Database size, compute hours and cold starts are real limits. Soma's design (small pages, server scoring, waking notices) assumes them rather than pretending they are not there.
- **One editor is a bottleneck.** If only Tonna can verify and publish banks, content speed is Tonna's speed. Editor roles are a decision (Q17).
- **Exam-season timing.** Students are revising now. Any change that touches a tool students already use to study repeats the Arena disruption — which is why Soma is separate, and why launches happen between, not during, peak revision where possible.

---

## 14. Questions for Tonna — every question I need answered

Nothing gets built until the **Must answer before any build** group is settled. Please answer by number.

### Must answer before any build

**Product and home**

- Q1. Launch audience: KAAF Pharmacy students only at first, or open to anyone who finds the link?
- Q2. Where does Soma live on the web — its own domain name, a free subdomain, or the GitHub Pages address from the `soma` repo? Do you own, or want, a domain for Soma?
- Q3. Is the current Soma name, tagline ("the sum of what campus knows") and dots-into-a-bubble logo final for launch, or do any of them change first?
- Q4. Is Soma free for students at launch? If it ever charges, what would be paid — and is any part of launch content held back for that?

**Structure and content**

- Q5. Which levels exist for PharmD at KAAF — 100 to 400, or further (500, 600)? And is it two semesters per level throughout?
- Q6. **The big one:** what are the real Level 200, Semester 2 courses — names and codes, exactly as KAAF lists them? And what materials do we have for each (slides, past questions, notes)?
- Q7. The audios you mentioned: where are they — Drive, your phone, WhatsApp, somewhere else? What are they recordings of, and which courses do they belong to?
- Q8. Should the Programmes page name future programmes as "coming soon", or show only Pharmacy until a second programme has real content? If naming them, which programmes?
- Q9. For Level 100 Semester 1 and Levels 300/400: show them as empty spaces from day one (my recommendation, so the shape is visible), or hide a level/semester until it has a course?

**Accounts**

- Q10. Must a student have an account to practise at all, or can guests play with XP saved only after sign-up?
- Q11. Sign-up fields: is name + phone + programme + level + semester right? Anything else (email, student ID, username for leaderboards)? Anything there you do *not* want collected?
- Q12. Sign-in method for launch: phone + SMS code (needs a provider — Termii was the parked candidate — and may cost money), email + code/link, Google sign-in, or username + password? Which one, given the $0 rule?
- Q13. Should usernames be public anywhere (leaderboards, shared result cards), or is Soma fully private — a student only ever sees their own record?

### Decide during the build

- Q14. Leaderboards: none, per-course, per-semester, or overall? Public, opt-in, or classmates only?
- Q15. Offline: should already-opened courses, flashcards and notes keep working with no connection (my recommendation), and should offline Practice results sync when the student reconnects?
- Q16. Result cards: keep download + copy only, or add direct share buttons for specific apps? Whose name/username appears on a card?
- Q17. Who besides you can add and publish content? Named editors with their own sign-ins, or you alone for launch?
- Q18. Who verifies new question banks against slides when the source is not your own course — you personally, or can a trusted coursemate's checked work enter the pipeline?
- Q19. Speed Run timing: is 45 seconds per question right for every course, or should timing vary by course (for example, longer for calculation-heavy courses)?
- Q20. Should a student's programme/level/semester update automatically each semester, be changed manually in Settings, or be confirmed with a prompt at the start of a new semester?
- Q21. Error reports: should a student be told when a question they reported is fixed? And should corrected questions be re-served to students who already attempted them?

### Decide before growth (Phase 4–5)

- Q22. After Pharmacy, which programme is second — and is it still KAAF only, or other schools too?
- Q23. Will other programmes share one Soma, or could a programme ever need its own separate space with its own editors?
- Q24. If audio is found: should audio live inside course pages topic by topic, or get its own listening page per course?
- Q25. Do you want Soma to stay web-only for now, or is a phone app (installable from the web, or a real app-store app) part of the plan after launch?
- Q26. What does success look like one semester after launch — how many students, which courses, and what would make you say Soma worked?

---

*End of plan. Next step: Tonna answers section 14, starting with Q6, Q7 and Q12 — the course list, the audios, and the sign-in method. Building begins after that, and not before.*

# Soma — Build Instructions (to the very T)

**Status: APPROVED — Revision 3, approved by Tonna and pushed to GitHub 2 Dec 2026. This is the live plan for Tonna and his team to follow.**
**Date:** 1 December 2026 (Revision 2, ~23:55); Revision 3, 2 December 2026 (~00:28)
**Repo:** `Tonna2007/soma` (public, `main`)
**Owner:** Tonna (Eme Tochukwu Emmanuel) — this document is for Tonna and his team to follow, step by step.
**Product:** Soma — "the sum of what campus knows". A standalone, live exam-practice product for KAAF PharmD students. Free at launch. KAAF only at launch.

**REVISION 2 — correction, read this first:** Revision 1 of this document was written after checking the wrong URL — `ia-practice.netlify.app` (with a "c"), which is dead. The URL Tonna actually gave is `ia-pratice.netlify.app` (spelled PRATICE, no "c"), and **that site is live**. It was inspected live on 1 Dec 2026, 23:48–23:51 GMT, including a full 5-question Study round, Flashcards, the Study Guide, and a past paper. Everything in this revision about ia-pratice comes from that live inspection. Where Revision 1 said "ia-practice could not be inspected", that is withdrawn — it was the wrong spelling, not a dead site. The rest of Revision 1 (Rimbly, the Soma repo state, the locked decisions A1–A12, the language stack, the backend/SQL, the profile, the security checklist) stands, except where this revision explicitly changes it — chiefly the modes (§4), the content bank (§0.6), the share dialog (§5), and the new Past Papers section (§3, §4.5).

**REVISION 3 — correction, read this first:** §2 listed the route folders as `level-[level]/` and `semester-[semester]/`. Next.js App Router does not support partial dynamic segments — a folder name must be entirely `[slug]` or entirely static, so those folders build as literal static routes and the real pages 404. The working form, already built and verified in the `web/` scaffold (Phase 0.4), is whole-segment slugs: `[levelSlug]/` and `[semesterSlug]/` (the slug is the whole segment, e.g. `level-200`, `semester-1`, parsed in `src/lib/api.ts`). **The URLs are unchanged** — `/programmes/pharmacy/level-200/semester-1/basic-pharmacognosy` is exactly as specified. Only the folder names in §2 changed.

**How to use this document:** Follow it in order. Do not skip a phase. After every phase, run its "Check" list. If a check fails, stop and fix it — do not start the next phase. Anything marked **OPEN** is a question only Tonna can answer; do not guess it.

---

## 0. What was actually checked before writing this

### 0.1 ia-pratice — `https://ia-pratice.netlify.app` — LIVE (spelled PRATICE, no "c")

Checked live on 1 Dec 2026, 23:48–23:51 GMT, in the cloud browser, read-only except for one 5-question Study round played with no sign-in (no account created, no form submitted). This is the real reference site. Soma must run and work like **this**.

- **Title:** "Exam Practice · KAAF PharmD Level 200". Eyebrow: "🎯 EXAM PRACTICE · SEMESTER 1." Heading: "Every question. Every subject. No surprises."
- **Intro (paraphrased):** lecturer-style multiple-choice questions built from the Semester 1 notes for five courses plus French, with explanations, flashcards, and real past papers.
- **Stats (verified by the inspection — subject totals sum to the headline): 2,204 questions, 6 subjects, 66 topics.**
- **Structure: it is a single-page app at one URL.** The address never changes while using home setup, quiz player, results, flashcards, study guide, or past papers. There are no separate routes. The only link on the page is "Exam Practice home." Header: a "K" logo/title, a "⚡ Works offline" badge ("Runs entirely on this device"), and a light/dark theme toggle. **No sign-in, no sign-up, no profile, no account, no search box, no contact, no about, no pricing, no footer links anywhere.**
- **Home is one long page, in order:** hero + stats; "Your progress"; 01 Choose a subject; 02 Focus your topics; 03 Select your mode; 04 Set the round length; a sticky "🎟️ YOUR ROUND" summary panel; Past papers; "🛠️ HOW IT WORKS — Built for the way you revise" (3 cards); footer.
- **Design:** light theme default — warm cream/beige page, white rounded cards with soft shadows, dark-green header/logo, dark-green serif headings, gold/amber accents (the "YOUR ROUND" panel), green for correct/answered, red for incorrect, emoji throughout. Dark theme: dark charcoal background, cream cards, mint-green accents, orange progress bar. Single column, centred, max-width ~1150 px. No photos or illustrations — text and emoji only. This is the same warm academic palette as `css/ia.css` in the Soma repo.
- **Footer disclaimer (paraphrased):** an unofficial, student-made practice resource, not an official school product, not affiliated with or endorsed by KAAF University College. Soma needs its own equivalent plain-language About/Disclaimer — do not copy this wording word for word.
- **The "ia-practice" spelling (with a "c") is a different, dead URL:** `https://ia-practice.netlify.app` returns Netlify "Site not found" (checked twice, 23:31–23:35 GMT). Do not use it. The correct URL is `ia-pratice.netlify.app`.

#### The 6 subjects (ia-pratice, Level 200 Semester 1)

| Subject (plain name) | Lecturer (as shown on ia-pratice — see A5 note below) | Questions | Topics |
| --- | --- | ---: | ---: |
| Physical Chemistry | Mr. Otabil | 163 | 5 |
| Basic Pharmacognosy | Dr. Daniel Anokwah | 569 | 16 |
| Biochemistry III | Mr. Otabil | 262 | 8 |
| Pharmaceutical Microbiology | Dr. Dickson Ocansey | 557 | 15 |
| Pathophysiology | Prof. Rajesh K. Sharma | 366 | 12 |
| Introduction to French | French Department | 287 | 10 |
| **Mixed paper (all six)** | — | **2,204** | **66** |

Topic counts per subject (from the live topic picker — all topics selected by default, with "Select all" / "Clear"): Physical Chemistry 5 topics (Acids, bases & pH 27; Buffers & Henderson–Hasselbalch 32; Conductance & EMF 39; Bioinorganic chemistry 33; Polarimetry 32). Basic Pharmacognosy 16 topics (13 topics at 38 each — plant kingdom, alkaloids, glycosides, saponins, flavonoids, volatile oils, tannins, resins & balsams, vitamins, drugs of animal origin, organised drugs, crude drugs, drug evaluation — plus steroids & cardiac glycosides 25, pharmacognosy of antibiotics 25, carbohydrates 25). Biochemistry III 8 topics (20–46 each). Pharmaceutical Microbiology 15 topics (mostly 38 each; protozoa 30, fungi 30). Pathophysiology 12 topics (mostly 30 each; neoplasia 33, neoplasia of the immune system 33). French 10 topics (10–44 each). Mixed paper shows all 66 topics in one picker.

**⚠️ A5 conflict — read before building:** ia-pratice shows course codes and lecturer names everywhere, and names its source material. Soma decision A5 forbids all of that in the product: **no course codes, no lecturer names, no source naming on any Soma page, card, search result, or share card.** The codes and lecturer names above are recorded here only so the team can map the ia-pratice bank to Soma's plain-name courses during migration. In Soma, "Basic Pharmacognosy" is the course name, and the code/lecturer live only as an internal verification reference in the database (`questions.verify_ref`, §8.1), never displayed.

#### The 4 modes (ia-pratice — these replace the Arena modes at launch)

There are **no lives, no countdown timer, no streaks, and no XP on ia-pratice** — in setup or in either quiz player. Scoring is **+1 per correct answer, 0 for a wrong answer, no negative marking**. The only timing is a count-up "Elapsed" clock and a "Pace guide" ("05:00 left at 1 min per question" for a 5-question round — i.e. 1 minute per question as a pace, not a countdown that ends the round).

| Mode | What it does (ia-pratice, verified by playing it) |
| --- | --- |
| 📖 **Study** | Answer at your own pace. The explanation opens after every question. |
| 🎯 **Test** | No feedback until the end. Answer the full paper, then get your score and review. |
| 🃏 **Flashcards** | Read the prompt, answer in your head, flip the card, then mark it "Got it" or "Again". |
| 📚 **Study guide** | Every topic written up as key ideas, mix-ups and numbers. Read all at once or one by one. |

**Consequence for Soma (this changes Revision 1, §4):** Soma launches with **these four modes**, working exactly as described in §4 (revised). The Arena game modes from Revision 1 — Practice with infinite lives, Speed Run (45s/question), Arena (3 lives), Boss Fight (5 lives), XP/combo bonuses — are **NOT launch modes**. They are kept as a named Phase 5 option only, so Soma does not ship two different mode systems that confuse students. XP and levels still exist on the account (progress, §6–§8), but they are not lives, and they never end a round.

#### Round setup (ia-pratice, verified)

- **01 Choose a subject:** one paper, or Mixed paper (all six subjects) for a full mock.
- **02 Focus your topics:** topic buttons, all selected by default; "Select all" / "Clear"; "All topics are included unless you narrow them down."
- **03 Select your mode:** the four modes above, as radio cards.
- **04 Set the round length:** preset buttons 5, 10, 20, 30, 50, All, plus a CUSTOM number field (e.g. 25). (The 5 preset did not appear in every view; presets shown varied — build all six presets plus Custom on every subject view, and test each one.)
- **Sticky "🎟️ YOUR ROUND" summary panel:** subject name, lecturer (ia-pratice shows it — Soma does not, A5), question pool ("📚 2204 questions match your topics"), Mode, Questions, Topics, two checkboxes checked by default — "Shuffle questions — Random order each round" and "Shuffle answer choices — No repeated letter patterns" — plus the start button ("Start round" / "Start cards" / "Open study guide" depending on mode) and a "YOUR BEST" line ("✅ 2204 in pool · questions shuffled").
- **Quirk observed (do not copy it — fix it):** in one Study setup, the first click on "Start round" did not start the round; a second click did. Soma's start button must work on the first tap, every time, and show a loading state while the round is being created.

#### Quiz player (ia-pratice Study mode, 5-question round actually played)

- Header: "Study round · [subject]", question pill "Question 1 of 5", "Answered 0/5", "Score 0/5 · 0%", progress bar, "Exit", and **"Read aloud"** (speech-speed menu: Slow 0.8×, Normal 1.0×, Fast 1.25×, Faster 1.5×).
- Each question: subject/topic tags, the question, options A–D as large buttons, "Use keys 1–4 to answer, Enter to continue."
- After answering (Study): "✓ Correct" or the correct answer, "+1 point", a "💡 Why" explanation, and a Next button. Last question's button becomes "See results →".
- Sidebar (desktop): **Question map** 1–5 (answered = green ✓, current outlined), **Running score** ("1/1 · 100%" after Q1, "Keep going — your best is still in play"), **⏱️ PACE GUIDE** ("Elapsed 00:03 · 04:57 left at 1 min per question"), and "HOW SCORING WORKS — +1 point for each correct answer. No points lost for a wrong answer. Your best score for this subject and mode is saved on this device after rounds of 5+ questions."
- **Test mode player differs:** header "TEST PROGRESS 0/5" and "Answers stay hidden until the end", no running score, no Correct/Incorrect feedback, no explanation panel. Elapsed clock and pace guide are the same. Exiting mid-round asks "Leave this round? You have not answered anything yet. This round will not be saved." with "Leave round" / "Keep going".
- **In Soma, "saved on this device" becomes "saved to your account"** (§4.3, §6–§8). Everything else about the player — question map, running score (Study only), pace guide, Read aloud, keyboard shortcuts, exit confirmation — is copied as specified in §4.

#### Results screen (ia-pratice, 5/5 round)

- "🎉 Round complete", "Excellent work — a perfect round." Big "100%", "5/5 correct", "⏱️ Time 1:18", "⏱️ Pace 16 sec per question — Faster than your 60-second target."
- "How you did" table: Correct 5, Incorrect 0, Accuracy 100%, Best for this subject & mode 100% · 5/5 · Dec 1.
- **"📊 Results by topic":** e.g. Polarimetry 2/2 (100%), Buffers & Henderson–Hasselbalch 2/2 (100%), Bioinorganic chemistry 1/1 (100%), with "Review the explanations below — every wrong answer is a free mark next time."
- **"Review your answers":** all questions with the correct answer, the student's answer, and the explanation, plus a "Copy" button per question.
- Buttons: "↻ Try again", "📝 New round", "🏠 Home", and "🔗 Share score". No grade letter, certificate, or account shown. Soma adds the Revenge list and the account record to this screen (§5) — ia-pratice has no Revenge list; Soma keeps it from the Arena, because it is the revision tool, not a game mode.

#### Share score dialog (ia-pratice — Soma copies the dialog, not the name field)

- Opens "🎉 Share your score" with a preview card: "Exam Practice · KAAF PharmD · Level 200 — [subject] — Score 100% · 5/5 correct · Study mode · Dec 1" (with a "NEW BEST" badge where applicable).
- Editable fields: **"Your name (optional)"** (blank) and **"Message (optional)"** (default: "I just scored 100% (5/5) in [subject] on Exam Practice. Can you beat it?").
- Style buttons: Modern (selected), Dark, Fresh, Pink; "Background" swatches: Green/Forest, Mint, Navy, Black. Buttons: "Copy score", "Download card", "Copy message", "Close". Note: "Your best score appears here after a round of 5+ questions."
- **Soma change (A2):** the "Your name (optional)" free-text box is **removed**. Soma's card carries the **username only**, filled in automatically from the account — never typed freehand, never the real name. Everything else — styles, backgrounds, Copy score / Download card / Copy message — is copied as specified in §5.

#### Flashcards (ia-pratice, Mixed, 5 cards tried)

- Setup relabels §04 as "Set the deck size" ("2204 cards match your topics", "Cards 5", button "Start cards").
- Player: "🃏 Flashcards · Mixed paper", "Card 1 of 5", progress bar, "Got it 0 · Again 0 · Remaining 5", "Exit", large card "Flashcard — tap to flip". Front shows only the question + "Tap to flip". Flipping shows the answer plus explanation and the full 4-option list, with "← Previous", "Next →", "🔁 Shuffle again", and self-mark buttons "✓ Got it" / "↺ Again". No score is kept beyond the Got it/Again counts.

#### Study guide (ia-pratice, French tried)

- "Open study guide" replaces the round-length section; the button is per-subject. Header: "📚 Study guide · [subject] — Read it all, or jump to one topic." Controls: "Exit", "Print all", "All topics" / "One by one" view toggle, topic index (each topic with a question count).
- Content is **prose study notes, not questions**: e.g. French articles (definite/indefinite/partitive, contractions), verb tables, tenses, numbers 0–100, telling time, greetings, family, daily life, professions. Each topic ends with **"Key points to remember"** and **"Common mix-ups"** bullets. Soma's Study Guide (§4) must follow this shape — prose + key points + mix-ups — for every subject, not a list of questions.

#### Past papers (ia-pratice — separate from the practice bank)

- Heading: "Past papers — The real papers you sat, kept apart from the practice bank. Write them, then check every answer."
- On first load, six papers were listed: five "Mid-Semester Paper — Section A: 30 MCQs · Section B: 10 marks" (one per subject except French) plus "French · Interim Assessment — Parts I–VI · 40 marks · 40 mins."
- **Unverified inconsistency — do not copy blindly:** after the inspector opened one paper and reloaded, the same section listed only two papers (Microbiology + French). The page itself gave no explanation. Soma must verify its own past-paper list against its real source files before publishing any paper, and must never show a paper that disappears on reload. Record this as OPEN-PastPapers (§15).
- A paper opened (no sign-in): "[Subject] · Mid-Semester Paper", "KAAF University College · PharmD · Level 200 · Semester 1", "30 marks · 30 MCQs", "Section A: Multiple choice — 30 marks — Answer all questions", Q1–Q30 with A–D options; then "Section B: Short-answer questions — 10 marks — Write your answers, then compare with the model answers" (e.g. B1 "List four routes by which a pathogen can enter the body", 2 marks, with a textbox and a "Show model answer" button). Top buttons: "Exit paper", "Clear answers". Bottom: "Check answers" (not clicked in the inspection).
- **Difference from the practice bank:** past papers are fixed, exam-style papers (30 MCQs + written short answers with model answers, stated marks/time, no shuffle, no mode/lives/timer/score, no explanations per MCQ on the paper page), kept separate from the shuffled practice bank. Soma copies this separation (§4.5).

### 0.2 Rimbly — `https://rimbly.vercel.app` — LIVE, inspected as a guest (no sign-in, no form submitted)

Rimbly is a Nigerian-university past-question / quiz app: "Practice. Battle. Climb." — "Real past questions and focused practice, powered by your university's academic community." All content seen is for one university only (Benson Idahosa University). What Soma takes from it — and what it does NOT take — is listed in §0.3.

What was actually seen:

- **Landing page `/`:** split-screen hero (deep purple `#6C2BD9`-ish panel, huge display type, "Climb." in yellow), white content panel, pill badges ("BUILT FOR STUDENTS", "REVIEWED QUIZ", "VERIFIED LISTING", "QUIZ READY"). Buttons: "I already have an account", "Create a free account", "Explore courses without an account", "Ambassador program", "Join our WhatsApp channel", "Calculate your CGPA", "Join and add your course materials". Then a pricing section and a 6-item FAQ. Footer: "Terms" and "Privacy" buttons (both did nothing for a guest in this session — do not copy that bug).
- **Guest catalogue `/?route=explore`:** "Find your next practice." Search box ("Search course, department, or university"), University dropdown (only "All universities" and "Benson Idahosa University"), "28 REVIEWED QUIZZES — Try a full quiz after joining" (cards: course title, university, approved-question count, "Join to practise"), then "28 COURSES — Courses in the library" (cards: "VERIFIED LISTING", university, level, "1 approved paper", "QUIZ READY"). Ends: "READY TO MAKE IT COUNT? Save your scores and build a study streak." + "Create a free account".
- **Course list `/courses`:** "Past questions and practice quizzes, course by course." 27 courses under one university heading, each with level, "1 past papers", "reviewed quiz available" where applicable.
- **Course page `/courses/benson-idahosa-university-mth-111`:** MTH 111, 100 Level, First Semester, 98 reviewed questions, 1 past paper, 1 published quiz. Shows 5 sample questions, with the note "Answers are revealed in the app after you attempt them." Buttons: "Take this quiz in the app", "Browse courses". A course with no quiz (FRN 111) shows only "This course's past papers and quizzes live in the Rimbly app. Create a free account to open them." — an honest empty state. Copy that honesty.
- **Sample quiz (the only playable quiz without an account):** 2 questions. Q1 "Solve for x: 3x − 5 = 16." (7 / 9 / 11 / 12). Q2 "40 students in a class, 25% are absent. How many are present?" (10 / 25 / 30 / 35). Behaviour: picking an answer only highlights it in purple — no immediate right/wrong. "Next question" is disabled until an answer is chosen. No timer, no lives, no XP in the sample. After Q2, "See sample score" shows "Perfect sample score", a full-width progress bar, "You got 2 out of 2 in the sample quiz", then an answer review with the correct answer and a step-by-step explanation for each question. Buttons: "Try the sample again" and "Create a free account to take a reviewed quiz".
- **CGPA calculator `/cgpa-calculator`:** fully usable without an account. "Entries stay on this device and are never uploaded or stored online." Semester tabs, CGPA scale selector (5.0 / 4.0 / 7.0, default 5.0), per-course fields (Course code, Units, Grade A–F), live summary (Total units, Total points, CGPA, Degree class), "How is my CGPA calculated?" section, grade-point tables for all three scales and degree-class bands (5.0: 4.50–5.00 First Class, 3.50–4.49 Second Class Upper, 2.50–3.49 Second Class Lower, 1.50–2.49 Third Class, 1.00–1.49 Pass, below 1.00 Fail).
- **Sign-up `/?route=signup`:** Email (required) + Password (required) + Referral code (optional). "Create account". Sign-in `/?route=login`: Email + Password only, no social sign-in. "Forgot your password?" link.
- **Pricing (Rimbly Pro — one-time, no auto-renewal, Flutterwave checkout):** Free — 5 quiz submissions/week, 5 past-paper unlocks, 3 battle invites/day, basic practice stats, standard titles. Pro — unlimited submissions and battle invites, full library while Pro is active, detailed 30-day analytics, Pro Scholar flair. Weekly ₦500 / 7 days, Monthly ₦2,500 / 1 month, Semester ₦8,000 / 4 months ("BEST VALUE"). "One-time payment per term · No automatic renewals · Access runs to the end of your paid term · Refunds within 24 hours if unused."
- **Battle / leaderboard / profile:** described only in copy ("1v1 quiz battles", "Challenge a classmate to a 1v1 battle", "See how the week's best are stacking up"). No battle screen, no live leaderboard table, no profile page is reachable as a guest — `/leaderboard`, `/ambassador`, `/?route=leaderboard`, `/?route=terms`, `/?route=contribute` all redirect a guest to the welcome screen. No XP, levels, badges or lives are mentioned anywhere on the guest pages. No flashcards and no notes section were found anywhere as a guest.
- **What makes Rimbly feel polished:** one consistent brand system, heavy display type, generous whitespace, every guest page funnels to one action (try the sample, then create a free account), the sample quiz gives instant explained feedback, the catalogue is real and specific (named courses, levels, semesters, exact question counts), free tools that work without an account (sample quiz, CGPA calculator, course browsing) build trust before sign-up, pricing is transparent (per-day costs, no auto-renewal, refund window, FAQ).

### 0.3 What Soma takes from ia-pratice and Rimbly — and what it does NOT take

**Take from ia-pratice (the primary reference — copy how it works, not its codes or names):**
1. The one-long-page setup flow, in order: hero + real stats → Your progress → 01 Choose a subject → 02 Focus your topics → 03 Select your mode → 04 Set the round length → sticky "YOUR ROUND" summary panel → Past papers → How it works → footer. Soma keeps this flow on its Course/Semester pages, and adds real routes around it (§3) so a course can be bookmarked — ia-pratice has no routes, Soma must not copy that limitation.
2. The four modes exactly as §0.1/§4: Study, Test, Flashcards, Study guide. No lives, no countdown, +1/0 scoring, pace guide (1 min/question), question map, running score (Study only), Read aloud with speed menu, keyboard 1–4 + Enter, exit confirmation.
3. Results by topic, full answer review with a Copy button per question, Try again / New round / Home / Share score.
4. The Share score dialog (§5): preview card, style choices (Modern/Dark/Fresh/Pink), background swatches, Copy score / Download card / Copy message — with Soma's username-only change (A2).
5. Flashcards as Got it / Again with flip-to-answer + explanation + full option list; Study Guide as prose + "Key points to remember" + "Common mix-ups" + Print all.
6. Past papers kept strictly separate from the practice bank (§4.5): fixed papers, stated marks/time, Section A MCQs + Section B short answers with model answers.
7. Real counts everywhere, best scores saved only after rounds of 5+ questions, honest empty states ("Not attempted yet — your best score lands here after a round of 5+ questions").

**Take from Rimbly:**
1. Real routes with real URLs for every course, like `/courses/...` — Soma does this for every level of its structure (§3).
2. A free guest sample quiz on the home page (2 questions, answer review with step-by-step explanations, then "Create a free account") — Phase 3, not launch.
3. Honest empty states, real counts, one clear action per page; sign-up is email + password only, no social sign-in at launch.
4. Transparent, plain-language pages (About, Help, Privacy, Terms) that actually open.

**Do NOT take:**
1. **No course codes, no lecturer names, no source naming in Soma** (A5) — even though ia-pratice and Rimbly both show codes everywhere. Plain course names only, everywhere.
2. **No Pro paywall.** Soma is free at launch (A8). No weekly submission limit, no paid tier, no Flutterwave, no pricing section at launch.
3. **No 1v1 battles at launch** (Rimbly). Do not build them. Leave room for them later only as a named future phase.
4. **No leaderboard at launch unless Tonna answers OPEN-Leaderboard (§15).** If one is ever added, usernames only, never real names.
5. **No lives / Arena / Boss Fight / Speed Run at launch** (the old Arena modes). They are a Phase 5 option only (§4). Do not ship two mode systems.
6. **No copied copy.** Do not copy ia-pratice's or Rimbly's wording, pricing, or ambassador programme word for word. Paraphrase the behaviour; write Soma's own words.

### 0.4 Soma repo — what is actually in `Tonna2007/soma` today (checked 1 Dec 2026)

- **One commit only:** `521f5fc HELP` (1 Dec 2026, 23:08). Single branch `main`. No other branches.
- **It is a static front end only. There is no backend, no database, no sign-in, no profile in this repo.** That is the gap this document closes.
- **Main app:** `index.html` (488 lines) + `js/app.js` (1,336 lines) + `js/engine.js` (669 lines) + `css/soma.css` (342 lines). It is **one HTML page with hidden screens**, not real pages with real URLs: Home (lobby) → Programme → Level → Semester → Course, switched by JavaScript. There is a breadcrumb and back buttons, but no route a student can bookmark or share. That must change (§3).
- **Content in the repo:** `data/arena-courses.js` (449 questions — the 8 Arena courses), plus the individual bank files `data/ksp201.js`, `data/ksp203.js`, `data/ksp205.js`, `data/ksp208.js`, `data/ksp209.js`, `data/french.js`, `data/guide.js`, `data/images.js`, `data/additions.js`, `data/extra203.js`, `data/extra208.js`, `data/extra209.js`, `data/exam-*.js`, and `data/notes/*.js` (26 Notes tabs). Plus ~200 images under `assets/images/` (named by old course code, e.g. `ksp203/`, `ksp201/`). Plus one old per-course HTML page each for Biochemistry 2, Communication Skills, Health Education, Human Physiology, IT, Medical Psychology, Organic Chemistry, Professional Development.
- **Progress today is local-only:** `js/engine.js` stores XP in `localStorage` key `kaaf_arena_v2`; `js/app.js` stores bests in `soma.bests.v1`, progress in `soma.progress.v1`, resume state in `soma.resume.v1`. There is **no `fetch()` call anywhere** in `index.html`, `js/`, or `app.js`. Nothing leaves the device. A student who changes phones loses everything.
- **No auth UI at all:** no sign-in page, no sign-up page, no profile page, no password field in this repo. `PLAN.md` (401 lines) already describes them — this document turns that plan into build steps.
- **Design tokens (keep):** forest green `#145C38`, deep green `#0B3D26`, gold `#E3A857`, headings Fraunces, interface Inter, tagline "the sum of what campus knows", logo: dots gathering into a chat bubble.
- **README.md still says "KAAF Exam Arena (StudyHub)"** and points at the old Arena URL. It must be rewritten (§10).
- **Basic Pharmacognosy — two different banks, do not confuse them.** Bank A (ia-pratice) has 569 questions across 16 topics for this course; Bank B (the Arena/Study backend) has 24 questions in 3 decks of 8. The existing Go + Postgres Study backend (Railway + Neon) is still the model for how every course must work once wired: server-scored, no correct answer leaked before the attempt finishes. Which bank Soma seeds for this course is decided by OPEN-LaunchBank (§0.6, §15).

### 0.5 Decisions already locked — do not reopen them

These are Tonna's answers of 1 Dec 2026, ~18:30 (PLAN.md §14A). They govern every step below:

- **A1** Structure stays extensible — more semesters, courses, programmes may be added later, as data, never a redesign.
- **A2** Sign-in is email + password. Sign-up asks Name, programme, email, password, username. The **username (preferred name) is the ONLY name shown on display**. Real name is collected, never displayed.
- **A3** Ignore OTP for now. If OTP ever comes, it is via email, never SMS/phone. No Termii.
- **A4** All 8 Arena courses are **Level 200, First Semester**. Level 200 Semester 1 holds **9 courses (473 questions)**. Level 100 has no courses yet. Level 200 Semester 2 is the open flagship space, empty until Tonna confirms its real course list.
- **A5** Remove **ALL course codes everywhere** and **ALL references to source material** by name. Plain course names only.
- **A6** Other programmes: no specifics yet — generic coming-soon slots only, no programme named.
- **A7** Students can submit requests / drop their material for routine checking before it becomes questions. AI generation may be wired later — **not now**.
- **A8** Free at launch; paid options undecided, for later.
- **A9** Host (Vercel) domain for now; custom domain bought later.
- **A10** Go-live must-have is exam preparation itself (quizzes/practice working).
- **A11** Messenger comes back later — out of launch scope, but leave room for it. No chat in the launch product.
- **A12** Launch campus scope is KAAF only, growing later.

### 0.6 Launch content — two banks, one decision Tonna must make (OPEN-LaunchBank, §15)

There are **two different banks in hand, and they do not match**. Do not merge them silently. Tonna must pick the launch bank before Phase 2 seeding starts.

**Bank A — ia-pratice (the reference site, Level 200 Semester 1): 2,204 questions, 6 subjects, 66 topics** (§0.1 table). This is the fuller Semester 1 bank. Its Basic Pharmacognosy alone is 569 questions across 16 topics — against 24 in Bank B.

**Bank B — the Arena / Soma repo (Level 200 Semester 1, per PLAN.md): 473 questions, 9 courses, 267 flashcards, 26 Notes tabs:**

| Course (plain name only) | Questions | Flashcards / Notes |
| --- | ---: | --- |
| Health Education | 127 | part of 267 / 26 tabs |
| Organic Chemistry | 106 | includes 50 type-the-answer drills |
| Medical Psychology | 98 | part of 267 / 26 tabs |
| Biochemistry 2 | 35 | part of 267 / 26 tabs |
| Professional Development | 25 | part of 267 / 26 tabs |
| Basic Pharmacognosy | 24 | 3 decks of 8: Anatomy & Microscopy; Plant MacroMorphology; Powders / Starch & Crystals |
| Physiology | 22 | part of 267 / 26 tabs |
| Information Technology | 20 | part of 267 / 26 tabs |
| Communication Skills | 16 | part of 267 / 26 tabs |
| **Total** | **473** | **267 flashcards, 26 Notes tabs** |

**What the team must do:** until Tonna answers OPEN-LaunchBank, build the app and the database against **Bank A as the Semester 1 structure (6 subjects, 66 topics)**, because that is the bank on the reference site Tonna asked Soma to run like — and treat Bank B's 9 courses as **additional courses whose placement must be confirmed** (they do not appear as subjects on ia-pratice; do not invent a semester for them). The seed migration (§8.2) must be written so the launch bank is a data choice, not a code change: seed Bank A first, verify its counts (2,204 / 66 topics), and add Bank B courses only when Tonna confirms where each one belongs. **Never publish a course whose bank has not passed the verification gate, and never publish a count that does not match the seeded rows.**

Level 100 — no courses yet (empty spaces, shown honestly). Level 200 Semester 2 — flagship, empty and ready (no course names until Tonna confirms the real list). No audio files exist in the repo — nothing audio ships until the real files are located (OPEN-Audio, §15).

---

## 1. The language — stated once, sharp and secured

**There is one stack. Do not mix in another language, framework, or database "for one small feature".**

| Layer | Language / technology — USE THIS | Do NOT use |
| --- | --- | --- |
| Front end (website the student sees) | **TypeScript (strict mode) + React + Next.js App Router**, styled with **Tailwind CSS**, Soma tokens as CSS variables | Plain JavaScript, no new vanilla-JS pages, no jQuery, no second framework |
| Back end (API the front end calls) | **Go** (current stable at build time — record the exact version in `go.mod`; use only the standard library plus `pgx` for Postgres) | Node/Express, Python, PHP, Firebase functions — the Go API already exists and is proven, do not rewrite it |
| Database | **PostgreSQL on Neon Free**, accessed with **SQL** (numbered migration files, §8). No ORM that hides the SQL. | MongoDB, SQLite, Firebase/Firestore, Supabase (rejected earlier as the alternative — Neon is the chosen store), any database that needs a card |
| Hosting — web | **Vercel** (host domain at launch, decision A9) | Netlify for Soma (ia-practice's Netlify site is dead — do not repeat that hosting choice without a reason) |
| Hosting — API | **Railway** (the existing Go API already runs there) | A host that can auto-charge — Fly.io ($5 cliff) and Koyeb ($29 hold / Pro default) are OUT |
| Hosting — database | **Neon Free** (existing project "Soma", AWS Europe Central 1 / Frankfurt — already proven with migrations 001–007 and a passing test chat) | Any paid tier, any host that bills when a free limit is hit |
| Email (verification + password reset only) | **One** free email sender that cannot auto-charge. Verify its free limit in writing before wiring it, record the limit in `server/README.md`, and never enter a card for it. | SMS / Termii — never (decision A3). No phone-based sign-in, ever, at launch. |

**Why this stack is "sharp":** TypeScript strict catches a wrong field name before the page ships; Go is compiled, so a broken build cannot deploy; SQL migrations are numbered and reviewable, so the team can see exactly what changed in the database; Next.js file routes give every page a real URL (Rimbly's `/courses/...` pattern) and load each page in pieces instead of loading the whole bank up front.

**Why it is "secured":** TypeScript + Go are both strongly typed; passwords are never stored, only hashes (§9); the API is the only thing that talks to the database, with a least-privilege database role; the front end never receives a correct answer before an attempt finishes (§7, §9); CORS allows only the Vercel domain and `localhost` during development — never `*` in production.

**$0 rule (non-negotiable):** Tonna's card holds no funds. Every service must be on a free tier that **cannot auto-charge** when a limit is hit. Before wiring any new service, write down its free limit and what happens at the limit (throttle / stop, never bill). If it can bill, it is out, however good it is.

**Record the exact versions:** on the day the build starts, write the exact versions into the repo — `package.json` (Next.js, React, TypeScript), `go.mod` (Go version), and `db/migrations/README.md` (Postgres version) — and do not upgrade mid-phase without a reason and a re-test.

---

## 2. Repo shape after the rebuild

The Soma repo becomes one monorepo with two deployables. One repo, so the team follows one set of instructions. Two deployables, so the web and the API deploy independently.

```text
Tonna2007/soma
├── PLAN.md                          # KEEP — the product plan (already there, 401 lines)
├── SOMA-BUILD-INSTRUCTIONS.md       # THIS FILE — pushed here only after Tonna approves on WhatsApp
├── README.md                        # REWRITE — see §10 (must say Soma, not "KAAF Exam Arena")
├── web/                             # NEW — Next.js + TypeScript front end (deploys to Vercel)
│   ├── package.json
│   ├── tsconfig.json                # strict: true — no exceptions
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── public/
│   │   ├── soma-logo.webp           # moved from assets/soma-logo.webp
│   │   └── soma-hero.webp           # moved from assets/soma-hero.webp
│   ├── src/
│   │   ├── app/                     # Next.js App Router — one folder per page (§3)
│   │   │   ├── page.tsx             # Home
│   │   │   ├── programmes/page.tsx
│   │   │   ├── programmes/[programme]/page.tsx
│   │   │   ├── programmes/[programme]/[levelSlug]/page.tsx
│   │   │   ├── programmes/[programme]/[levelSlug]/[semesterSlug]/page.tsx
│   │   │   ├── programmes/[programme]/[levelSlug]/[semesterSlug]/[course]/page.tsx
│   │   │   ├── quiz/page.tsx
│   │   │   ├── results/[attemptId]/page.tsx
│   │   │   ├── flashcards/[course]/page.tsx
│   │   │   ├── signin/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   ├── progress/page.tsx
│   │   │   ├── profile/page.tsx
│   │   │   ├── search/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── help/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   └── terms/page.tsx
│   │   ├── components/              # CourseCard, ModePicker, QuizPlayer, FlashcardDeck,
│   │   │                            # ResultCard, PlayerCard, Breadcrumb, EmptyState, etc.
│   │   ├── lib/
│   │   │   ├── api.ts               # ONE place that calls the Go API — no fetch() anywhere else
│   │   │   ├── auth.ts              # token storage (httpOnly cookie via API — never localStorage)
│   │   │   └── format.ts            # XP, dates, counts — one formatting rule each
│   │   └── styles/globals.css       # Soma tokens: #145C38 / #0B3D26 / #E3A857, Fraunces + Inter
│   └── .env.local.example           # NEXT_PUBLIC_API_URL only — NO secrets in web/
├── server/                          # NEW (moved in) — Go API (deploys to Railway)
│   ├── go.mod
│   ├── cmd/api/main.go
│   ├── internal/
│   │   ├── auth/                    # signup, login, JWT, password reset, email verify
│   │   ├── content/                 # programmes, levels, semesters, courses, questions
│   │   ├── attempts/                # attempts, answers, scoring, Revenge
│   │   ├── progress/                # XP, bests, flashcards state
│   │   ├── admin/                   # content manager (editors only)
│   │   └── db/                      # pgx pool, queries — SQL lives here, nowhere else
│   └── README.md                    # how to run it locally, env vars by NAME only
├── db/
│   └── migrations/                  # NEW — numbered SQL files, §8
│       ├── 001_create_core.sql
│       ├── 002_create_content.sql
│       ├── 003_create_users.sql
│       ├── 004_create_attempts.sql
│       ├── 005_create_reports_submissions.sql
│       ├── 006_seed_programme_pharmacy.sql
│       ├── 007_seed_level200_sem1.sql
│       └── README.md
├── content-source/                  # NEW, NOT SHIPPED — the old bank files, kept only as
│   │                                # the migration source until the DB seed is verified (§11)
│   └── (moved here from data/ — see §10, §11)
└── .github/
    └── workflows/
        ├── web.yml                  # typecheck + lint + build on every PR (must pass to merge)
        └── server.yml               # go vet + go test + go build on every PR (must pass to merge)
```

**Rules for the shape:**
- The web never talks to Neon directly. The server never serves HTML pages. The database never accepts connections from the public internet — only from Railway (Neon allowlist / pooled host).
- No file is loaded by two different systems. If a question bank is in the database, it is not also in `web/`. If an image is in `web/public/`, it is not also in `assets/`.
- Every page in §3 is a real route in `web/src/app/`. A hidden-screen single page is not acceptable in the rebuild — that was the old Arena's shape, and it is why nothing could be bookmarked or shared.

---

## 3. Every page — URL, who sees it, what it shows

Every row is a real page with a real URL. A student can bookmark it, share it, and return to it. Every page shows a breadcrumb (`Home › Pharmacy › Level 200 › Semester 1 › Course`) and a back action that lands on the correct parent page. Every page has three states designed, not blank: **loading** (skeleton, never a frozen screen), **empty** (honest words + what will appear there), **error** (plain words + a retry button + what to do if it keeps failing).

| Page | URL (example) | Who | What it must show |
| --- | --- | --- | --- |
| Home | `/` | Everyone | Hero: Soma name, tagline "the sum of what campus knows", one action "Start practising". Signed-in: player card (username only, XP, XP level, progress bar to next level, "My progress" button, "Continue where you left off" strip). Guest: sign-in prompt + guest sample quiz (Phase 3). Programmes section. Flagship call-out: Pharmacy Level 200 Semester 2. No chat, no feed, nothing that is not study. |
| Programmes | `/programmes` | Everyone | One live card: Pharmacy (PharmD, KAAF) with real counts. Plus generic "coming soon" programme slots — no programme named (A6). |
| Programme | `/programmes/pharmacy` | Everyone | Level cards: Level 100, 200, 300, 400 — each with semesters and live course counts. Empty levels shown honestly as empty. |
| Level | `/programmes/pharmacy/level-200` | Everyone | Semester cards with course and question counts per semester. Semesters with no content: "No courses yet — this space is ready." |
| Semester | `/programmes/pharmacy/level-200/semester-1` | Everyone | Course cards: plain course name only (no codes), question count, flashcard count, whether Notes exist, the signed-in student's best result in that course if they have one. "Add a course" action — **editors only**, students never see editing controls. |
| Course | `/programmes/pharmacy/level-200/semester-1/basic-pharmacognosy` | Everyone | The ia-pratice setup flow, in order: 01 Choose a subject (this course, or Mixed paper) → 02 Focus your topics → 03 Select your mode (Study, Test, Flashcards, Study guide — §4) → 04 Set the round length (5 / 10 / 20 / 30 / 50 / All / Custom) → sticky "YOUR ROUND" summary panel (pool size, mode, questions, topics, shuffle questions + shuffle options checked by default, YOUR BEST). Flashcards tab, Study Guide, Past Papers for this course (§4.4, §4.5), Audio section **only if that course actually has audio files** (none at launch — do not show an empty player), "My record in this course" (attempts, best score, accuracy, Revenge list). |
| Quiz player | `/quiz?attempt=<id>` | Signed-in for saved progress; guest only for the Phase 3 sample | One question at a time (§4.1). Study: answer + "💡 Why" explanation after each question, running score, question map, pace guide, Read aloud. Test: "Answers stay hidden until the end", no running score, no feedback until the end. Leaving mid-quiz asks for confirmation. No lives, no countdown timer in either mode. |
| Results | `/results/<attemptId>` | The student who made the attempt | Big %, correct/total, time, pace (sec/question), "How you did" table, **Results by topic**, full answer review with Copy per question, **Revenge list** — every missed question with the correct answer. One-tap: Try again, New round, Practise Revenge questions only, Home, Share score (§5). Any name on the card is the username only. |
| Flashcards | `/flashcards/basic-pharmacognosy` (from course page) | Everyone for viewing; signed-in to save Got it / Again | Deck size picker ("2204 cards match your topics"), "Card 1 of 5", progress bar, "Got it 0 · Again 0 · Remaining 5", tap-to-flip card (front: question only; back: answer + explanation + full option list), Previous / Next, "🔁 Shuffle again", "✓ Got it" / "↺ Again". |
| Study guide | `/guide/basic-pharmacognosy` (from course page) | Everyone | Prose study notes per topic (§4.4): "Read it all, or jump to one topic", "All topics" / "One by one" toggle, topic index with question counts, "Print all", each topic ending "Key points to remember" + "Common mix-ups". |
| Past papers | `/past-papers` and `/past-papers/<course>` | Everyone to browse; signed-in to save answers | §4.5 — fixed papers kept separate from the practice bank: Section A 30 MCQs + Section B short answers with model answers, stated marks/time. |
| Sign in | `/signin` | Guest | Email + password (§6). Plain notice: "If the server is waking up, the first load can take up to ~40 seconds — please wait, do not tap twice." Password-reset link. No OTP. No social sign-in. |
| Sign up | `/signup` | Guest | Exactly the five fields in §6, in that order. No phone number. After sign-up, land on their programme page. |
| My Progress | `/progress` | Signed-in | XP and XP level, attempts by course, best scores, accuracy over time, all Revenge lists in one place, flashcard decks still in progress. Answers "what should I revise next?" Shows username, never real name. |
| Profile & Settings | `/profile` | Signed-in | §6 — the five profile fields, username change rules, programme/level change, sign-out, account deletion. No settings that do nothing. |
| Search | `/search` | Everyone | Search course names, topics, note titles. Results grouped by course. No codes searched (none exist). No invented results: no match = "No match — try the semester page instead." |
| About | `/about` | Everyone | What Soma is, who it is for, how accuracy is checked. Plain course names only, no source material named. |
| Help | `/help` | Everyone | How each mode works, what XP and levels mean, what to do when sign-in fails or a reset email does not arrive, how to report a wrong question — with a real reporting route that reaches a human. |
| Privacy | `/privacy` | Everyone | Plain language: what account data Soma holds (name, email, programme, level, username, progress), why, how long, how to have it deleted. Must state clearly: the real name is never displayed — only the username is. Must exist **before** public sign-up opens. |
| Terms | `/terms` | Everyone | Terms students accept at sign-up. Must exist **before** public sign-up opens. |
| 404 | any unknown URL | Everyone | Routes the student back into the structure (Home / Programmes) instead of dead-ending. |
| Offline | (state, not a URL) | Everyone | Says plainly what needs a connection (sign-in, server-scored quizzes) and what still works without one (already-loaded flashcards and notes). |
| Admin / Content Manager | `/admin/*` | Signed-in editors only | Add programme / level / semester / course; upload or edit a question bank; add flashcards and notes; preview a course exactly as students see it before publishing; unpublish a course with errors; review student error reports; review student content submissions (§8). Publishing is a deliberate step — nothing goes live by accident. Not linked from any public page. |
| Guest sample quiz | `/` (on Home, Phase 3) | Guest, no account | Rimbly-style: 2 questions, no timer, no lives, no XP. "Next" disabled until an answer is chosen. Then score + answer review with step-by-step explanations + "Try the sample again" + "Create a free account". |
| CGPA calculator | `/cgpa` (Phase 3, optional) | Guest, no account | Rimbly-style: entries stay on the device, never uploaded. Scale 5.0 / 4.0 / 7.0, per-course Units + Grade, live CGPA + Degree class. **Optional — do not let it delay launch.** |

**Design system (applies to every page, no exceptions):**
- Forest green `#145C38` (primary surfaces and actions), deep green `#0B3D26` (dark surfaces, headers), gold `#E3A857` (accents, XP, calls to action). Headings Fraunces, interface Inter. Logo: dots gathering into a chat bubble. Tagline "the sum of what campus knows".
- Cards for structure: programmes, levels, semesters, courses all use the same card anatomy — name, real counts, one clear action.
- Touch targets for real phones: nothing tappable is small, close to its neighbour, or dependent on hover. Mobile first, low-end first — most students use mid-range Android phones on campus networks. Pages load in pieces — a semester loads its courses, a course loads its bank — never the whole product up front.
- A quiz question is never decoration: question text gets the highest contrast and largest comfortable size on its page.
- Accessible by default: sufficient contrast on green/gold, visible focus states, text survives 200% zoom, no information carried by colour alone (lives and correctness always have text or icons too).
- **Usernames only on display.** Wherever a design shows a person's name — player card, result card, progress — it is the username. The real name never appears in a design mock or a live page.
- Light theme is the default. Dark theme is allowed only if it is built for every page at once — never half the pages.

---

## 4. How each feature must work — exact rules, no surprises

### 4.1 The four modes (ia-pratice — launch modes, copy them exactly)

| Mode | Feedback | Timer / lives | Scoring | What the player sees before starting |
| --- | --- | --- | --- | --- |
| 📖 **Study** | Answer + "💡 Why" explanation **after each question** | Count-up Elapsed clock + Pace guide (1 min/question). **No countdown, no lives.** | +1 correct, 0 wrong, no negative marking | "Answer at your own pace. The explanation opens after every question." |
| 🎯 **Test** | **No feedback until the end.** Answer the full paper, then score + review. | Same Elapsed clock + Pace guide. **No countdown, no lives.** | +1 correct, 0 wrong | "No feedback until the end. Answer the full paper, then get your score and review." |
| 🃏 **Flashcards** | Flip to see answer + explanation + full option list; mark "Got it" / "Again" | None | Got it / Again counts only — no score | "Read the prompt, answer in your head, flip the card, then mark it Got it or Again." |
| 📚 **Study guide** | Prose notes, not questions (§4.4) | None | None | "Every topic written up as key ideas, mix-ups and numbers. Read all at once or one by one." |

**The old Arena game modes are NOT launch modes:** Practice-with-infinite-lives, Speed Run (45s/question), Arena (3 lives), Boss Fight (5 lives), XP/combo bonuses per answer — all move to **Phase 5 as a named option only**. Do not build them at launch, and do not mix their rules (lives, countdowns) into Study/Test. If Tonna later approves them, they are added as separate, clearly labelled game modes — never by changing how Study/Test work.

Rules that apply to every mode:
- **Question types:** multiple choice (A–D), and type-the-answer drills where the bank has them (the 50 IUPAC drills in Organic Chemistry, Bank B, are the model — keep them only if that course ships). Typed answers need a fair matching rule: **case and spacing never fail a correct answer.** Normalise before comparing: lower-case, trim, collapse spaces. Accept every listed variant in the bank.
- **Shuffle:** questions and options are shuffled per round when the student chose shuffle (both checkboxes checked by default, §0.1). The correct answer's position is never predictable.
- **Round length:** presets **5, 10, 20, 30, 50, All** plus Custom (any number, e.g. 25), on every subject view. The summary panel always shows the pool size ("📚 2204 questions match your topics"). If the pool is smaller than the chosen length, say so before starting — never silently shorten a round. **Best scores are saved only after rounds of 5+ questions** (ia-pratice rule — keep it).
- **Topic filter:** topic buttons, all selected by default, "Select all" / "Clear". "All topics are included unless you narrow them down." The summary panel always shows: subject, mode, question count, topics, shuffle on/off, pool size, and YOUR BEST for that subject + mode. The Start button ("Start round" / "Start cards" / "Open study guide") must work on the **first** tap and show a loading state — do not copy ia-pratice's observed first-click-did-nothing quirk.
- **Quiz player (Study):** header "Study round · [plain course name]", "Question 1 of 5", "Answered 0/5", "Score 0/5 · 0%", progress bar, "Exit", **"Read aloud"** (speed menu Slow 0.8× / Normal 1.0× / Fast 1.25× / Faster 1.5×). Each question: subject/topic tags, question, A–D large buttons, "Use keys 1–4 to answer, Enter to continue." After answering: "✓ Correct" or the correct answer, "+1 point", "💡 Why" explanation, Next button. Last question: "See results →". Sidebar (desktop): **Question map** (answered = green ✓, current outlined), **Running score**, **⏱️ PACE GUIDE** (Elapsed count-up + time left at 1 min/question), "HOW SCORING WORKS — +1 point for each correct answer. No points lost for a wrong answer. Your best score for this subject and mode is saved after rounds of 5+ questions." (In Soma: "saved to your account", not "on this device".)
- **Quiz player (Test):** header "TEST PROGRESS 0/5" + "Answers stay hidden until the end", no running score, no Correct/Incorrect feedback, no explanation panel. Elapsed clock + pace guide are the same. Exiting mid-round asks "Leave this round? You have not answered anything yet. This round will not be saved." (In Soma, an answered Test round is saved to the account when finished; an unanswered/abandoned round is not saved — say so in the dialog.)
- **Back / question map:** the student can jump to any question via the Question map and change an answer before finishing (Study: changing an answer re-shows the explanation for the new answer; Test: answers stay hidden until the end).
- **XP and levels (account progress, not game lives):** XP is earned per correct answer on the account and shown on the player card / My Progress (200 XP = one XP level, §8.1). XP never ends a round, never costs a life, and is never shown as a countdown or a life count. The player card on Home and My Progress **always agree**, because both read the same account record once the backend is wired.
- **Revenge list (Soma addition — ia-pratice does not have one):** every missed question is kept per course and can be practised on its own ("Practise Revenge questions only" on the Results page, §5). Clearing a question requires answering it correctly in a later run. The Revenge list is per account, not per device.
- **Correct answers are never leaked early:** in server-scored courses, the correct answer is **not present in the page, the network response, or the JavaScript** before the attempt is finished. Test mode enforces this strictly; Study mode reveals the answer per question only after that question is answered. The current Basic Pharmacognosy backend already enforces this — it is the standard for all wired courses. Test it: open the browser's Network tab during a quiz and confirm no correct answer is visible (§9, §12).
- **Explanations are verified, not invented.** An explanation is written from the same verified material as the question. If there is no verified explanation, the question shows the correct answer **without** an invented one.
- **Resume:** if a student leaves mid-quiz, the attempt is saved on the server where the backend allows it, and "Continue where you stopped" on Home returns to it. If resume is not possible for a mode, say so — do not pretend it saved.

### 4.2 Flashcards, Study guide, Search, Progress

- **Flashcards (§0.1):** deck size picker, "Card 1 of 5", progress bar, "Got it 0 · Again 0 · Remaining 5", tap-to-flip (front: question only; back: answer + explanation + full 4-option list), Previous / Next, "🔁 Shuffle again", "✓ Got it" / "↺ Again". No score beyond the Got it/Again counts. Flashcard state is per account once signed in.
- **Study guide (§4.4):** prose notes per topic, not questions.
- **Notes:** the Study Guide *is* Soma's notes. There is no separate "Notes tabs" system at launch — a course's notes live in its Study Guide, organised by topic. Notes carry only verified facts. No invented notes. If a course has no guide yet, its Study Guide button says so — it does not show another course's guide.
- **Search:** across course names, topics, guide titles, grouped by course. Never invents a result.
- **My Progress:** XP + XP level, attempts by course, best scores (per subject + mode, saved only after rounds of 5+ questions), accuracy over time, **Results by topic** (weakest topics first), Revenge lists in one place, flashcard decks still in progress. One question it must answer: "what should I revise next?" — the weakest course by accuracy, with its Revenge count, is shown first.
- **Result sharing:** see §5 — it is part of Results, not an afterthought.
- **Error reporting:** on any question, "Report a problem" → the report (user, question, message, status) goes to the Content Manager. A reported error must reach a human. Do not build a report button that writes nowhere.
- **Content submissions:** a student can submit a request and drop their material (file upload, editor-reviewed). It enters a checking queue. **Unchecked material never becomes questions.** AI drafting is not part of this pipeline now (A7).

### 4.4 Study guide — prose, not questions

- Per course, opened from the Course page ("Open study guide"). Header: "📚 Study guide · [plain course name] — Read it all, or jump to one topic."
- Controls: "Exit", "Print all", "All topics" / "One by one" view toggle, topic index (every topic, each with its question count).
- Content per topic: **prose study notes** (definitions, tables, worked examples — e.g. French articles/verbs/tenses/numbers, or a Pharmacognosy topic's key facts), ending with two bullet blocks: **"Key points to remember"** and **"Common mix-ups"**. Every fact in the guide is verified; nothing is invented to fill a topic.
- A guide topic and a question topic share the same topic name and the same topic id in the database, so "Results by topic" (§5) and the guide always agree on what a topic is called.

### 4.5 Past papers — fixed papers, kept separate from the practice bank

- Section heading: "Past papers — The real papers you sat, kept apart from the practice bank. Write them, then check every answer."
- Each paper: fixed, exam-style, **no shuffle, no mode, no lives, no timer, no score while writing**. Stated marks and time on the paper (e.g. Mid-Semester Paper: Section A 30 MCQs, 30 marks; Section B short answers, 10 marks. French Interim Assessment: Parts I–VI, 40 marks, 40 mins).
- **Section A:** Q1–Q30 with A–D options, "Answer all questions". **Section B:** short-answer questions with a textbox each and a **"Show model answer"** button per question. Top buttons: "Exit paper", "Clear answers". Bottom: "Check answers" (checks Section A only; Section B is compared against the model answers by the student).
- **Verification rule (OPEN-PastPapers):** ia-pratice's own past-paper list changed on reload during inspection (six papers at first load, two after a reload, with no explanation on the page). Soma must verify its past-paper list against its real source files before publishing any paper, publish only papers whose files exist and whose Section A/B structure is complete, and test that the list is identical on every reload. A paper that cannot be verified is not listed — an honest "No past papers for this course yet" is shown instead.
- Past papers are stored in the database as a separate table (`past_papers`, §8.1 — add it in migration 005 alongside reports/submissions), never mixed into the `questions` practice bank. A past-paper MCQ is never served as a shuffled practice question, and a practice question is never shown as a past-paper question.

### 4.3 Guest vs signed-in — the exact line

- **Guest (no account) can:** browse Home, Programmes, Levels, Semesters, Courses; read course pages, counts, Notes and Flashcards that are already loaded; play the Phase 3 guest sample quiz (2 questions); use the Phase 3 CGPA calculator.
- **Guest cannot:** save XP or progress, keep a Revenge list, see "My record in this course", or take a full reviewed quiz for a saved score. The moment a guest tries to start a full round, show: "Create a free account to save your XP and progress" — with Sign up and Sign in buttons. Do not let a guest play a full round and then lose the score at the end.
- **This line is OPEN-Guest (§15) until Tonna answers it:** must a student have an account to practise at all, or can guests play with XP saved only after sign-up? Until answered, build the line above (browse free, full practice needs an account). Do not build the other version without Tonna's answer.

---

## 5. Share result — exact specification

This is a launch feature, not a nice-to-have. Copy ia-pratice's Share score dialog (§0.1), with Soma's username-only change and the Revenge addition.

### 5.1 The Results page (after every run)

Shows, in this order:
1. Headline by outcome: e.g. "🎉 Round complete", "Excellent work — a perfect round." Never a headline that claims a pass/fail the course does not define.
2. Big **%**, **correct/total**, **⏱️ Time** (e.g. 1:18), **⏱️ Pace** (sec per question — e.g. "16 sec per question — Faster than your 60-second target").
3. **"How you did" table:** Correct, Incorrect, Accuracy, Best for this subject & mode (e.g. "100% · 5/5 · Dec 1"). Best scores count only after rounds of 5+ questions.
4. **"📊 Results by topic":** per-topic correct/total and %, with "Review the explanations below — every wrong answer is a free mark next time."
5. **"Review your answers":** every question with the correct answer, the student's answer, and the explanation, plus a **"Copy" button per question**.
6. **Revenge list** (Soma addition — ia-pratice does not have one): every missed question, with the question, the student's answer, and the correct answer + explanation.
7. Actions, one tap each: **"↻ Try again"** · **"📝 New round"** · **"Practise Revenge questions only"** · **"🏠 Home"** · **"🔗 Share score"** (§5.2).

### 5.2 Share score dialog — copy ia-pratice's dialog, with one change

- Opens "🎉 Share your score" with a preview card reading: "Soma · Pharmacy · Level 200 — [plain course name] — Score 100% · 5/5 correct · Study mode · Dec 1" (with a "NEW BEST" badge where applicable). **No course code on the card, ever (A5).**
- **"Your name" field: REMOVED.** ia-pratice has a free-text "Your name (optional)" box. Soma does not — the card carries the **username only**, filled in automatically from the account. Never typed freehand, never the real name.
- **"Message (optional)"** (editable, default: "I just scored 100% (5/5) in [plain course name] on Soma. Can you beat it?").
- **Style buttons: Modern (selected), Dark, Fresh, Pink. "Background" swatches: Green/Forest, Mint, Navy, Black.** The Green/Forest swatch uses Soma green `#145C38` / deep green `#0B3D26` / gold `#E3A857`.
- Buttons: **"Copy score"**, **"Download card"**, **"Copy message"**, **"Close"**. Note in the dialog: "Your best score appears here after a round of 5+ questions."
- **Copy result text** (always available, works everywhere): copies exactly this text, with the real values filled in — nothing else added, no course code, no real name:
  ```text
  I scored 18/24 (75%) in Basic Pharmacognosy on Soma — Study mode. Can you beat it? Play on Soma.
  ```
  The course name is the plain name. The share text carries no person's name at all.
- **Share to WhatsApp** (always available): opens `https://wa.me/?text=<the exact text above, URL-encoded>`. Do not build a WhatsApp API integration. Do not auto-send anything. The student taps, reviews the text in WhatsApp, and sends it themselves.
- **Share to any other app** (Web Share API where the phone supports it): same text + the Soma home URL. If the phone does not support it, fall back to Copy — never show a dead share button.
- **What share never does:** it never shares the student's email, real name, programme, level, or any other student's data. It never shares the full question bank, the correct answers to unattempted questions, or another student's result.

### 5.3 Download result card (image)

- A **downloadable image card** (PNG, rendered on a canvas in the browser, 1080 × 1350 portrait) with: Soma logo + tagline, plain course name, mode, score (big), accuracy, time, pace, date, and **the username only**. Green `#145C38` / deep green `#0B3D26` / gold `#E3A857`, Fraunces headings, Inter body — the same design system as §3.
- The card is generated from the finished attempt on the server (the server knows the score — the browser does not invent it). The download button is labelled "Download card".
- Test: download the card, open it on a phone, and confirm the username — and only the username — is on it, the score matches the Results page, and no course code appears anywhere on it.

---

## 6. Profile and auth — name, username, email, programme, level

### 6.1 The five profile fields — exact definitions

The profile holds **exactly five fields** (plus the account's XP record, which is not a profile field the student types). No phone number. No other field is added without Tonna's approval.

| # | Field | Collected at | Shown where | Rules |
| --- | --- | --- | --- | --- |
| 1 | **Name** (real name) | Sign-up, required | **Nowhere.** Collected for the account, never displayed — not on Home, not on the player card, not on a result card, not on Progress, not on Profile as a public name, not in search, not in any share text. It exists in the database and in the account record only. | 2–80 characters. Letters, spaces, hyphens, apostrophes only. Trimmed. Never shown to any other student, ever. |
| 2 | **Username** (preferred name) | Sign-up, required | **Everywhere a name appears.** Home player card, My Progress, result cards, Revenge lists, leaderboard (if ever added). It is the ONLY name shown on display (A2). | 3–30 characters. Letters, numbers, underscore only, must start with a letter. Unique across Soma (case-insensitive — "Tonna" and "tonna" are the same). Changeable in Profile (§6.3), within the rules there. Example: a student whose real name is "Eme Tochukwu Emmanuel" may display as "Nkwụ mmou" — that is the username, and it is the only name anyone sees. |
| 3 | **Email** | Sign-up, required | Profile page only, to the account owner, labelled "Email (private — only you see this)". Never displayed publicly, never on a result card, never in share text. | Valid email format. Unique across Soma (case-insensitive). Must be verified before the account can save progress (§6.2). Used for sign-in, verification, and password resets only. |
| 4 | **Programme** | Sign-up, required (chosen from Soma's real structure) | Profile page, to the account owner. Shown on the programme page as "Your programme" only to that student. | At launch the only live choice is **Pharmacy (PharmD, KAAF)**. Coming-soon programmes are shown as disabled, with no name (A6). The student picks from a list — they never type a programme name freehand. Changeable in Profile when a student moves programme (§6.3). |
| 5 | **Level** (academic level) | Sign-up, required (chosen from that programme's real levels) | Profile page, to the account owner, as "Level". Shown on the programme/level pages as "Your level" only to that student. | At launch: **Level 100 / 200 / 300 / 400** for Pharmacy. The student picks from a list — never types it freehand. **This is the academic level (which year of the programme), NOT the XP level.** The XP level is a different number (§6.4) and the two must never share a label. Changeable in Profile when a student moves up (§6.3). |

**Two different "levels" — do not confuse them, and do not let the design confuse them:**
- **Level (academic)** — "Level 200". From the programme structure. Chosen at sign-up, changeable in Profile. Label it exactly "Level" on the Profile page, with the programme next to it ("Pharmacy · Level 200").
- **XP level** — "Lv 3". From XP earned (200 XP per level). Computed, never typed. Label it exactly "XP level" or "Lv" — never just "Level" on its own where the academic level also appears. On the player card show both, labelled: "Pharmacy · Level 200" and "Lv 3 · 140 / 200 XP".

### 6.2 Sign-up, sign-in, verification, reset — exact flows

**Sign-up (`/signup`) — fields in this order, nothing else:**
1. Name (text, §6.1 #1)
2. Programme (dropdown — Pharmacy (PharmD, KAAF) live; others disabled, unnamed)
3. Level (dropdown — 100 / 200 / 300 / 400; appears after Programme is chosen)
4. Email (email input)
5. Username (text, with live "available / taken" check — check availability without revealing who owns a taken name: "That username is taken" only)
6. Password (password input, §9 for the rule) + Confirm password
7. Checkbox: "I accept the Terms and have read the Privacy notice" (links open `/terms` and `/privacy` — both must work, §3). The button is disabled until this is checked.
8. Button: "Create a free account".

On submit: the server validates everything again (never trust the browser's validation), creates the account with the password **hashed, never stored** (§9), sends a verification email, and shows: "Check your email — we sent a verification link to <email>. Your account is created, but progress is not saved until you verify." The new student lands on their programme page. **Until the email is verified, quiz attempts are not saved to the account** — the student is told this plainly, before they start a round.

**Sign-in (`/signin`) — Email + Password only:**
- Fields: Email, Password. Button: "Sign in". Links: "Forgot your password?" and "Create a free account". No social sign-in. No OTP. No phone.
- On a slow first load (server waking up), show the waking notice from §3: "The server is waking up — this can take up to ~40 seconds. Please wait." The sign-in request must allow **60 seconds** and retry once before it is allowed to fail (the 60-second timeout + retry pattern from the earlier sign-in fix is the minimum standard).
- On wrong email/password, show the same message for both cases: "Email or password is incorrect." Never say which one was wrong. After 5 failed attempts from one address in 15 minutes, lock that address for 15 minutes and say so (§9).
- On success: a short-lived access token + a rotating refresh token (§9). The student lands on Home, which now shows their player card, "Continue where you left off", and My Progress.

**Email verification:** a one-time link, valid 24 hours, single-use. Clicking it marks the email verified and shows "Email verified — your progress will now save." A "Resend verification email" action is rate-limited (one per 5 minutes).

**Password reset (`/forgot-password` → `/reset-password?token=…`):** the student enters their email; if the email exists, a reset link is sent (valid 1 hour, single-use). The page always says "If an account exists for that email, a reset link is on its way." — whether the email exists or not, so nobody can probe which emails have accounts. The reset page asks for the new password + confirmation, then signs the student in.

**Sign-out:** one tap in Profile. It revokes the refresh token on the server and clears the session. Signing out never deletes progress.

**Account deletion (Profile → "Delete my account"):** asks for the password to confirm, then shows exactly what will be deleted (profile, attempts, XP, Revenge lists) and what is kept (anonymised error reports, if any — with no name or email attached). Deletion is permanent and is confirmed by typing the username. After deletion, the email and username are freed for re-use after 30 days (held that long only to stop immediate re-registration abuse — record this in Privacy).

### 6.3 Changing the profile — exact rules

| Change | Rule |
| --- | --- |
| Username | Changeable in Profile. New username must pass the §6.1 #2 rule and be free. One change per 30 days (stops impersonation churn). The old username is freed immediately. Everywhere the username appears updates at once, because every page reads the same account record. |
| Name (real name) | Changeable in Profile (corrections only — e.g. a spelling fix). Still never displayed anywhere. |
| Email | Changeable in Profile, but the new email must be verified before it replaces the old one. Until verified, sign-in still uses the old email. |
| Programme | Changeable in Profile (dropdown, same list as sign-up). Changing programme resets "Your programme / Your level" and lands the student on the new programme page. Attempts and XP are **kept** — they belong to the account, not the programme. |
| Level (academic) | Changeable in Profile (dropdown, same list as sign-up). The OPEN question (§15, "Moving up") is whether this updates automatically each semester, manually, or with a prompt at the start of a new semester. **Until Tonna answers it, build manual change in Profile + a prompt at the start of a new semester** ("You were Level 200 last semester — are you Level 300 now? Yes / Not yet"). Do not build automatic promotion without Tonna's answer. |
| Password | Changeable in Profile (current password + new password + confirmation). Also via Forgot password (§6.2). |

### 6.4 What the Profile page shows (and does not show)

Shows, to the account owner only:
- Avatar / initials from the **username** (first letter, gold on deep green — no photo upload at launch).
- **Username** (big, labelled "Display name — this is the only name other people ever see").
- **Name** (small, labelled "Real name — private, never displayed").
- **Email** (labelled "Email (private — only you see this)").
- **Programme** ("Pharmacy (PharmD, KAAF)") and **Level** ("Level 200") — with "Change" actions (§6.3).
- **XP level** ("Lv 3 · 140 / 200 XP to next level") — labelled as XP level, never confused with academic Level.
- Sign-out button. Delete-account action (separate, at the bottom, with the confirmation in §6.2).
- A link to My Progress.

Does NOT show: any other student's data, any course code, any source-material name, any setting that does nothing. If a control is on the page, it works.

---

## 7. Backend API — exact endpoints

Base URL: the Railway API URL (e.g. `https://<soma-api>.up.railway.app`). The web calls it through `web/src/lib/api.ts` only. All responses are JSON. All dates are UTC ISO strings. All errors are `{ "error": "<plain-words message>", "code": "<stable-code>" }` — never a stack trace, never a database error, never a raw Go error.

**Auth on every request:** endpoints marked 🔒 need `Authorization: Bearer <access-token>`. Endpoints marked 👑 need an editor/admin account as well. Public endpoints need no token but are still rate-limited.

| Method + path | Auth | Request (JSON) | Response (JSON) / Notes |
| --- | --- | --- | --- |
| `GET /health` | — | — | `{ "ok": true, "service": "soma-api", "store": "postgres" }`. Used by the waking notice and by uptime checks. Must answer in under 2s even when the database is cold (ping the pool with a timeout — do not hang). |
| `POST /auth/signup` | — | `{ name, programmeSlug, level, email, username, password }` | `201 { user: { id, username, email, programmeSlug, level }, emailVerified: false }`. Validates everything server-side (§6.1, §9). Sends verification email. Rate limit: 5/hour per IP. |
| `POST /auth/login` | — | `{ email, password }` | `200 { accessToken, refreshToken, user: { id, username, email, programmeSlug, level, xp, xpLevel } }`. Access token 15 minutes; refresh token 30 days, rotating, single-use (§9). |
| `POST /auth/refresh` | — | `{ refreshToken }` | `200 { accessToken, refreshToken }` (new pair; old refresh token revoked). |
| `POST /auth/logout` | 🔒 | `{ refreshToken }` | `200 { ok: true }`. Revokes the refresh token. |
| `POST /auth/verify-email` | — | `{ token }` | `200 { verified: true }`. Token 24h, single-use. |
| `POST /auth/resend-verification` | — | `{ email }` | `200 { ok: true }` always (do not reveal whether the email exists). 1 per 5 min per email. |
| `POST /auth/forgot-password` | — | `{ email }` | `200 { ok: true }` always (do not reveal whether the email exists). Sends reset link, 1h, single-use. |
| `POST /auth/reset-password` | — | `{ token, password }` | `200 { ok: true }`, then the student signs in normally. |
| `GET /me` | 🔒 | — | `200 { id, name, username, email, programmeSlug, level, xp, xpLevel, emailVerified, createdAt }`. **Name is returned only to the owner, on this endpoint only.** No other endpoint returns a real name. |
| `PATCH /me` | 🔒 | Any of `{ name, username, email, programmeSlug, level, password, currentPassword }` | `200` with the updated profile (§6.3 rules enforced server-side — username 30-day rule, email re-verification, password needs current password). |
| `DELETE /me` | 🔒 | `{ password, confirmUsername }` | `200 { ok: true }`. §6.2 deletion rule. |
| `GET /programmes` | — | — | `[{ slug, name, institution, levelCount, courseCount, questionCount }]` — real counts only. |
| `GET /programmes/:slug` | — | — | Programme + its levels with counts. |
| `GET /programmes/:slug/levels/:level/semesters/:semester/courses` | — | — | Courses in that semester: `{ slug, name, questionCount, flashcardCount, hasNotes, best: <signed-in student's best or null> }`. **Plain names only. No codes.** |
| `GET /courses/:slug` | — | — | Course + decks/topics + counts + the signed-in student's record in this course. |
| `GET /courses/:slug/questions?mode=study&count=20&topics=<ids>` | 🔒* | — | Returns the round's questions **without correct answers and without explanations** for Test mode; for Study, explanations arrive per answer, not up front (§9). `*` Guest gets the 2-question sample only (§4.3). Shuffled server-side. |
| `POST /attempts` | 🔒 | `{ courseSlug, mode, questionIds }` | `201 { attemptId, startedAt }`. Creates the attempt on the server. The server owns the question list and the timer. |
| `POST /attempts/:id/answers` | 🔒 | `{ questionId, answer }` (one at a time, or a batch at finish — pick one and document it) | `200 { correct: <bool — Practice only, per answer>, explanation: <Practice only> }`. **Enforced server-side: an answer for the same attempt + question twice is rejected** (second submit returns the first result, no double XP). |
| `POST /attempts/:id/finish` | 🔒 | `{}` | `200 { score, accuracy, timeTaken, maxCombo, xpEarned, xpLevel, totalXp, revenge: [questionIds] }`. Scores server-side from the stored answers. This is the only place XP is awarded — never trust an XP number sent by the browser. |
| `GET /me/progress` | 🔒 | — | XP, XP level, attempts by course, best scores, accuracy over time, Revenge lists, flashcard progress. |
| `GET /me/revenge?course=<slug>` | 🔒 | — | Missed questions for that course (or all courses), with correct answers — only after those attempts are finished. |
| `POST /me/revenge/:questionId/clear` | 🔒 | — | Marks a Revenge question cleared (only the server clears it, only after a correct answer in a later run — §4.1). |
| `GET /courses/:slug/flashcards` | — | — | Deck (front/back) — flashcards carry no correct-answer secret, so they may be served whole. |
| `GET /courses/:slug/notes` | — | — | Notes tabs by deck/topic. |
| `POST /courses/:slug/report` | 🔒 | `{ questionId, message }` | `201 { reportId, status: "open" }`. Reaches the Content Manager (§3). |
| `POST /submissions` | 🔒 | `{ courseSlug?, requestText, fileUrl? }` | `201 { submissionId, status: "queued" }`. Student content submission (§4.2). File upload goes through a signed upload URL — never accept a raw file into the API process. |
| `GET /search?q=…` | — | — | Results grouped by course. No invented results. |
| `GET /admin/*` (content manager) | 👑 | — | List / create / edit / preview / publish / unpublish programmes, levels, semesters, courses, questions, flashcards, notes; review reports and submissions. Every write is audited (who, what, when). Preview shows the course exactly as students see it. **Publish is a deliberate button — saving a draft never publishes.** |

**Rules that apply to every endpoint:**
- Validate on the server, always — even if the browser already validated. Reject unknown fields. Reject absurd values (negative counts, 10,000-question rounds, empty strings).
- The server never returns a correct answer, an explanation, or a `correct_index` for an unfinished attempt. The only exception is Study mode, per-answer, after the student has answered that question.
- Every list endpoint paginates (`?page=&perPage=`, max 100). No endpoint returns the whole product.
- Every write endpoint is idempotent where it matters (double-tap on "Finish" must not award XP twice — key the finish on `attemptId`, not on the request count).

---

## 8. Database / SQL — PostgreSQL on Neon

**Database:** PostgreSQL, Neon Free, existing project "Soma" (AWS Europe Central 1 / Frankfurt). Pooled host, `sslmode=require`. One database, `neondb`. **Two database roles, least privilege:** `soma_app` (the API's role — SELECT/INSERT/UPDATE on product tables, no DROP, no ALTER, no direct access to password hashes except through the auth queries) and `soma_migrate` (used only by migrations, never by the running API). Never connect the API as the owner role. Never put the database password in the repo, in chat, or in a screenshot — it lives in Railway env vars only (§9).

**Migrations:** numbered files in `db/migrations/`, applied in order, never edited after they have run on the shared database. A mistake is fixed by a new migration, never by editing an old one. Each migration is one file, one purpose, with a down-migration noted in its header comment only if a rollback is genuinely safe (data-destroying migrations have no down-migration — say so in the file).

### 8.1 Tables — create them in this order

```sql
-- 001_create_core.sql
CREATE TABLE programmes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT NOT NULL UNIQUE,              -- 'pharmacy' — URL-safe, never changes
  name        TEXT NOT NULL,                     -- 'Pharmacy'
  institution TEXT NOT NULL,                     -- 'KAAF'
  degree      TEXT NOT NULL,                     -- 'PharmD'
  description TEXT NOT NULL DEFAULT '',
  is_live     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE levels (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  programme_id UUID NOT NULL REFERENCES programmes(id) ON DELETE CASCADE,
  level        INT NOT NULL CHECK (level IN (100, 200, 300, 400)),
  UNIQUE (programme_id, level)
);

CREATE TABLE semesters (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level_id   UUID NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
  semester   INT NOT NULL CHECK (semester IN (1, 2)),
  is_flagship BOOLEAN NOT NULL DEFAULT FALSE,    -- Level 200 Sem 2 = TRUE
  UNIQUE (level_id, semester)
);

CREATE TABLE courses (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  semester_id UUID NOT NULL REFERENCES semesters(id) ON DELETE CASCADE,
  slug        TEXT NOT NULL UNIQUE,              -- 'basic-pharmacognosy' — URL-safe, plain name
  name        TEXT NOT NULL,                     -- 'Basic Pharmacognosy' — PLAIN NAME ONLY, no code
  description TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','unpublished')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  published_at TIMESTAMPTZ
);
CREATE INDEX idx_courses_semester ON courses(semester_id);
CREATE INDEX idx_courses_status ON courses(status);

CREATE TABLE decks (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  name      TEXT NOT NULL,                       -- e.g. 'Anatomy & Microscopy'
  position  INT NOT NULL DEFAULT 0,
  UNIQUE (course_id, name)
);

-- 002_create_content.sql
CREATE TABLE questions (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id        UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  deck_id          UUID REFERENCES decks(id) ON DELETE SET NULL,
  topic            TEXT NOT NULL DEFAULT 'core',
  qtype            TEXT NOT NULL CHECK (qtype IN ('mcq','typed')),
  prompt           TEXT NOT NULL,
  options          JSONB,                       -- MCQ only: array of option strings
  correct_index    INT,                         -- MCQ only — SERVER ONLY, never sent before finish
  accepted_answers JSONB,                       -- typed only: array of accepted strings (lower-cased)
  sample_answer    TEXT,                        -- typed only: the answer shown in review
  explanation      TEXT,                        -- verified explanation only; NULL = show answer only
  verify_ref       TEXT,                        -- INTERNAL verification reference — NEVER displayed
  position         INT NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_questions_course ON questions(course_id);

CREATE TABLE flashcards (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  deck_id   UUID REFERENCES decks(id) ON DELETE SET NULL,
  front     TEXT NOT NULL,
  back      TEXT NOT NULL,
  position  INT NOT NULL DEFAULT 0
);
CREATE INDEX idx_flashcards_course ON flashcards(course_id);

CREATE TABLE notes (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  deck_id   UUID REFERENCES decks(id) ON DELETE SET NULL,
  title     TEXT NOT NULL,
  body      TEXT NOT NULL,                       -- verified facts only
  position  INT NOT NULL DEFAULT 0
);
CREATE INDEX idx_notes_course ON notes(course_id);

-- 003_create_users.sql
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,                 -- real name — NEVER displayed (§6.1)
  username        TEXT NOT NULL UNIQUE,          -- display name — citext-style uniqueness:
  username_lower  TEXT NOT NULL UNIQUE,          --   store lower(username); unique on the lower form
  email           TEXT NOT NULL UNIQUE,
  email_lower     TEXT NOT NULL UNIQUE,          --   store lower(email); unique on the lower form
  password_hash   TEXT NOT NULL,                 -- argon2id / bcrypt hash — NEVER a plain password
  programme_id    UUID NOT NULL REFERENCES programmes(id),
  level           INT NOT NULL CHECK (level IN (100, 200, 300, 400)),
  xp              INT NOT NULL DEFAULT 0 CHECK (xp >= 0),
  email_verified  BOOLEAN NOT NULL DEFAULT FALSE,
  username_changed_at TIMESTAMPTZ,              -- enforces the 30-day username rule (§6.3)
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at      TIMESTAMPTZ                   -- soft-delete marker; hard-delete after 30 days (§6.2)
);
CREATE INDEX idx_users_programme ON users(programme_id);

CREATE TABLE refresh_tokens (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,                      -- hash the token; never store it plain
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_refresh_user ON refresh_tokens(user_id);

CREATE TABLE email_tokens (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL CHECK (kind IN ('verify','reset')),
  token_hash TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at    TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE flashcard_state (
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  flashcard_id UUID NOT NULL REFERENCES flashcards(id) ON DELETE CASCADE,
  state        TEXT NOT NULL CHECK (state IN ('learning','known')),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, flashcard_id)
);

-- 004_create_attempts.sql
CREATE TABLE attempts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id   UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  mode        TEXT NOT NULL CHECK (mode IN ('study','test','flashcards','guide')),
  status      TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress','finished','abandoned')),
  score       INT,
  total       INT NOT NULL,
  accuracy    NUMERIC(5,2),
  time_seconds INT,
  max_combo   INT NOT NULL DEFAULT 0,
  xp_earned   INT NOT NULL DEFAULT 0,
  started_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ
);
CREATE INDEX idx_attempts_user_course ON attempts(user_id, course_id);

CREATE TABLE attempt_answers (
  attempt_id  UUID NOT NULL REFERENCES attempts(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  given_answer TEXT NOT NULL,
  is_correct  BOOLEAN NOT NULL,
  answered_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (attempt_id, question_id)          -- one answer per attempt+question: no double XP
);

-- 005_create_reports_submissions.sql
CREATE TABLE error_reports (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES users(id) ON DELETE SET NULL,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  message     TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','fixed','rejected')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE content_submissions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id   UUID REFERENCES courses(id) ON DELETE SET NULL,
  request_text TEXT NOT NULL,
  file_url    TEXT,
  status      TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','checking','accepted','rejected')),
  outcome     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**XP level is computed, never stored as a separate truth:** `xp_level = FLOOR(xp / 200) + 1`, `xp_to_next = 200 - (xp % 200)`. The API computes it on every read, so Home and My Progress can never disagree.

### 8.2 Seed data (migrations 006–007) — the only content at launch

- `006_seed_programme_pharmacy.sql`: one programme — Pharmacy, PharmD, KAAF, slug `pharmacy`. Levels 100, 200, 300, 400. Semesters 1 and 2 under each level. Mark Level 200 Semester 2 `is_flagship = TRUE`.
- `007_seed_level200_sem1.sql`: the launch bank chosen under OPEN-LaunchBank (§0.6, §15). **Default until Tonna answers: Bank A (ia-pratice) — 6 courses, 2,204 questions, 66 topics** — with plain names and slugs, `status = 'published'` **only after each bank has passed the verification gate** (§12, Phase 2). Until verified, a course stays `draft` and its counts do not appear on any public page. Bank B courses are seeded only when Tonna confirms where each one belongs.
- The question/flashcard/guide rows for the launch bank are loaded by a **one-off seed script** (`server/cmd/seed/main.go`), run once, reviewed, and then deleted from the deploy — the seed script is not a runtime endpoint. Basic Pharmacognosy (Bank A: 569 questions, 16 topics) is the largest single course in the bank — do not confuse it with Bank B's 24-question version; the seed script must record which bank each row came from.
- **Counts check after seeding (must pass before Phase 3 starts):** run `SELECT c.name, COUNT(q.id) FROM courses c LEFT JOIN questions q ON q.course_id = c.id GROUP BY c.name ORDER BY c.name;` and confirm the totals are exactly the launch bank (Bank A: 2,204 total; per-course 163 / 569 / 262 / 557 / 366 / 287). Then `SELECT COUNT(*) FROM flashcards;` and `SELECT COUNT(*) FROM notes;` and confirm they match the seeded source. If any number differs, stop — do not publish a course whose count is wrong. Also add a `past_papers` table in migration 005 (see §4.5): `id, course_id, title, marks, time_minutes, section_a_json, section_b_json, status, created_at` — past papers are never stored in `questions`.

### 8.3 Backups and recovery

- Turn on Neon's backup / point-in-time recovery for the project (free tier — record what it covers and how far back it goes, in `db/migrations/README.md`).
- Once, before go-live, rehearse a restore: take a backup, restore it to a **separate** Neon branch/project, confirm the counts in §8.2 match, then delete the rehearsal copy. Write the restore steps down — a restore that has never been rehearsed does not count.
- Never run a migration on the live database without first running it on a copy.

---

## 9. Security — the checklist that blocks launch if it fails

| # | Rule | How it is enforced / tested |
| --- | --- | --- |
| 1 | Passwords are hashed, never stored | Argon2id (preferred) or bcrypt cost 12. Test: read a row from `users` — the `password_hash` field must not contain, and must not be reversible to, the password. |
| 2 | No dev / shared sign-in code | `DEV_OTP=2468` and any test code are **deleted** before any public launch. Grep the repo and Railway env vars for `DEV_OTP`, `2468`, `test-code` — zero hits before go-live. A shared code is not sign-in. |
| 3 | Short access token, rotating refresh token | Access 15 min (JWT, signed with `JWT_SECRET`, `HS256`, `iss=soma`, `aud=soma-web`). Refresh 30 days, stored hashed, single-use, rotated on every refresh, revoked on logout / password change / account deletion. |
| 4 | CORS allowlist, never `*` | Production: only the Vercel domain (`https://<soma>.vercel.app`) and no other origin. Development: `http://localhost:3000` only, in a dev-only config. Test: a request from any other origin is rejected. |
| 5 | Rate limits | Sign-in: 5 failed attempts per email per 15 min, then lock 15 min. Sign-up: 5/hour per IP. Password-reset / verification-resend: 1 per 5 min per email. Quiz finish: 1 per attempt (idempotent on `attemptId`). All limits return `429` with a plain message and a retry time — never a stack trace. |
| 6 | No correct-answer leak | §4.1 / §7. Test with the Network tab open during a quiz: no response may contain `correct_index`, `accepted_answers`, or an explanation for an unanswered question (Practice: per-answer only, after answering). |
| 7 | No double answering / double XP | `attempt_answers` primary key `(attempt_id, question_id)` + server-side check (§7, §8.1). Test: submit the same answer twice — second submit returns the first result, XP is awarded once. |
| 8 | Security headers (Vercel + Go) | `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Content-Security-Policy` (allow only Soma's own scripts, the API origin, and Google Fonts — no inline scripts, no unknown origins). |
| 9 | Input validation, server-side | Every endpoint (§7). Reject unknown fields, absurd values, and HTML/script in text fields (store text, escape on render — the front end already escapes with `escapeHtml`-style rendering; keep that rule in React by never using `dangerouslySetInnerHTML` for user content). |
| 10 | Secrets live in env vars only | Env var names (never values) in `server/README.md` and `web/.env.local.example`: `DATABASE_URL`, `JWT_SECRET`, `OTP_PEPPER` (remove if unused — OTP is ignored), `EMAIL_API_KEY`, `EMAIL_FROM`, `NEXT_PUBLIC_API_URL`. No secret in Git, in chat, in a screenshot, or in a `.env` file that is committed. `.env*` is in `.gitignore` from day one. |
| 11 | Least-privilege database | §8 — API role `soma_app` cannot DROP/ALTER; migrations run as `soma_migrate` only. |
| 12 | Audit for admin writes | Every Content Manager write records who, what, when. Publishing/unpublishing is in the audit log. |
| 13 | Privacy by design | Real name is never returned except on `GET /me` to the owner (§7). No endpoint lists users. No analytics that identifies a student without their consent — record the analytics choice in Privacy before adding any tracker. |
| 14 | Cold start handled honestly | §3 / §6.2 — waking notice, 60s timeout + one retry. A slow first load never looks like a failure. |

---

## 10. Things to DELETE from the repo — file by file

Do this in Phase 0, **after** copying anything worth keeping (§11) and **before** writing new code. Delete in the order listed. After each group, run the Check. If a check fails, restore the file from Git and ask Tonna — do not delete further.

| # | Delete | Why | When / Check |
| --- | --- | --- | --- |
| D1 | `app.js` (root, 4,779 lines) | Duplicate of the old Arena engine. The rebuild's engine lives in `server/` (scoring) + `web/src/` (player). A second copy guarantees the two drift apart. | Phase 0. Check: `grep -r "app.js" web/ server/` returns nothing; the site still builds. |
| D2 | `Kuvo Study.html` (5,421 lines) | Old single-file Arena page. Soma is pages, not one page (§2, §3). | Phase 0. Check: no HTML file at the repo root except through `web/`. |
| D3 | `assitant.md` (note the typo in the name) | Stray note file, not part of the product. If it holds a decision worth keeping, move that decision into `PLAN.md` first, then delete the file. | Phase 0. Check: its content is either in `PLAN.md` or it was empty. |
| D4 | `css/kuvo.css`, `css/style.css` | Dead styles. The rebuild uses `web/src/styles/globals.css` + Tailwind (§1, §2). `index.html` loads only `css/soma.css` today — these two files are not loaded by anything. | Phase 0, after copying any token worth keeping into `globals.css`. Check: no file in `web/` imports them. |
| D5 | `css/ia.css` | The IA Practice palette file. **Do not delete it empty-handed:** first copy its tokens into `web/src/styles/globals.css` as a comment + variables (paper `#f6f1e7`, brand `#0e5741`, gold `#9a7327` — as the warm-academic reference), then delete the file. It is not loaded by `index.html` today. | Phase 0. Check: the tokens exist in `globals.css`; `css/` no longer exists at the root. |
| D6 | `css/soma.css` (root) + `index.html` (root) + `js/app.js` + `js/engine.js` | The old single-page app. They are replaced by `web/` (§2). **Do not delete them until the new Home + Semester + Course pages render the same content** (Phase 1 check). This is the one deletion that waits — everything else in this table goes first. | End of Phase 1. Check: `web/` Home, Semester 1, and one Course page all load with real counts; then delete these four files in one commit, with the message "Replace single-page Arena with Next.js pages". |
| D7 | Per-course HTML pages: `biochemistry2.html`, `comm_skills.html`, `health_education.html`, `human_physiology.html`, `it.html`, `med_psychology.html`, `organic_chemistry.html`, `professional_development.html` | Old Arena course pages. Replaced by the Course route in §3 (`/programmes/pharmacy/level-200/semester-1/<course>`). | Phase 1, when each course's new page is live. Check: each old page's course opens at its new URL with the same question count. |
| D8 | `data/*.js` from the shipped site (all of them) | The banks must live in the database (§8), not in JavaScript shipped to every visitor. Shipping them leaks every correct answer (§9 #6) and loads the whole bank up front. **Move, do not delete outright:** move the files to `content-source/` (§11) first, seed the database from them, verify the counts (§8.2), then delete `data/` from the shipped tree. | Phase 2, after the §8.2 counts check passes. Check: `SELECT COUNT(*) FROM questions` = the launch bank total (Bank A: 2,204); no `data/` folder in `web/`; Network tab during a quiz shows no bank file. |
| D9 | `data/notes/*.js` (same move as D8) | Same reason as D8. Notes live in the `notes` table (§8.1). | Phase 2, with D8. |
| D10 | Old image folders named by course code: `assets/images/ksp201/`, `ksp203/`, `ksp205/`, `ksp208/`, `ksp209/` | Course codes must not appear anywhere — including folder and file names (A5). Rename to plain-course slugs before moving: `ksp203/` → `basic-pharmacognosy/`, and so on for each course, using the plain names in §0.6. Images that belong to no live course, or that duplicate another image, are deleted, not renamed. | Phase 1, with the image audit in §11. Check: `grep -r "ksp" web/ server/ db/ --include="*.ts" --include="*.tsx" --include="*.go" --include="*.sql"` returns nothing (except this document and `PLAN.md`'s history section, which explain the removal). |
| D11 | Any file, comment, or string that names a course code or a source by name | A5, applied to code, not just pages: `KSP 203`, `KSP 104`, `ksp203`, slide names, lecturer names, "from the slides" — all of it. Search the whole repo (code, CSS, image names, alt text, comments) and remove or rewrite each hit. Internal verification references stay in the database only (`questions.verify_ref`, §8.1) and are never displayed. | Phase 0 (grep + fix), then again in Phase 1 and before go-live. Check: the grep in D10, plus a manual read of every public page, returns no code and no source name. |
| D12 | `START_HERE.txt` (old Arena instructions) | It tells students to open `index.html` offline and to play Health Education "for tomorrow's exam" — dates and instructions from the old Arena. It is wrong for Soma. Replace it with the new `README.md` (§10, D13). | Phase 0. Check: no file at the root tells a student to open a local HTML file. |
| D13 | `README.md` as it stands ("KAAF Exam Arena (StudyHub)", old Arena URL) | Rewrite it — do not patch it. New README: what Soma is, the stack (§1), how to run `web/` and `server/` locally, where the database lives, the $0 rule, and a link to this document. | Phase 0. Check: the README names Soma, links this file, and contains no old Arena URL. |
| D14 | Local-only progress keys | `kaaf_arena_v2`, `soma.bests.v1`, `soma.progress.v1`, `soma.resume.v1` in `localStorage`. Progress lives on the account (§4.1). **Migration, not silent loss:** on first sign-in after the backend lands, offer a one-time import ("We found progress on this device — move it to your account? Yes / No, start fresh"). After the import window closes, delete the keys and the code that reads them. | Phase 2. Check: no `localStorage` read/write for XP, bests, or progress remains in `web/src/`. |
| D15 | `DEV_OTP`, test codes, `.env` files, secrets in Git | §9 #2, #10. Search the repo, Railway env vars, and Vercel env vars. Delete every dev/test code and every committed secret. Rotate any secret that was ever committed. | Phase 0, and again before go-live. Check: `git log --all -p | grep -i "DEV_OTP\|2468"` is reviewed and any exposed secret is rotated, not just deleted from the current files. |

**Never delete:** `PLAN.md` (the product plan), this file, the `.gitignore` (extend it — add `.env*`, `node_modules/`, `.next/`, `content-source/` is *kept* in Git as the migration source until §11 says otherwise — decide that with Tonna), the `assets/soma-logo.webp` and `assets/soma-hero.webp` (move them to `web/public/`, §2 — do not delete the logo), and the original `kaaf-exam-arena` repo (a different repo — never touch it; it is in daily use for studying).

---

## 11. Things to KEEP / MIGRATE — and how

| Keep / migrate | How |
| --- | --- |
| The 8 Arena banks (449 questions) + 26 Notes tabs + 267 flashcards | Move `data/*.js` + `data/notes/*.js` to `content-source/` (not shipped). Write the one-off seed script (§8.2). Verify counts (§8.2). Only then delete `data/` from the shipped tree (D8). **Verification gate before seeding:** each bank is checked against its source material, borrowed wording is paraphrased, unsupported items are withdrawn — the same gate as PLAN.md §9. A bank that has not passed the gate stays `draft` and its counts do not appear. |
| Basic Pharmacognosy (24 questions, 3 decks) | Migrate from the existing Study backend's tables — do not re-type it. It is already server-scored; keep that behaviour as the model for every other course. |
| Quiz engine rules (modes, XP, Revenge) | Re-implement in Go (scoring, §7) + TypeScript (player, §4.1) from the rules in §4.1 — do not copy-paste `js/engine.js` into the new app. The old file is deleted (D6) after the new pages pass their checks. |
| Images that are actually used | Audit every image under `assets/images/`: keep only images referenced by a live course's questions/notes/flashcards. Rename folders by plain course slug (D10). Compress (WebP where sensible) and lazy-load — images never block a question from appearing. Delete duplicates and orphans. |
| Soma design tokens + logo | Keep `#145C38` / `#0B3D26` / `#E3A857`, Fraunces + Inter, the dots-into-a-bubble logo, the tagline. Move the logo/hero to `web/public/` (§2). |
| PLAN.md | Keep, and update it when a decision in §15 is answered — the plan and this document must never disagree. If they do, this document's "Decisions already locked" (§0.5) wins until Tonna changes it in writing. |
| The existing Go + Postgres Study backend | It is the starting point (§0.4, PLAN.md §10). Grow it into `server/` in this repo — do not start a second backend from scratch, and do not keep two backends running. One API, one database. |

---

## 12. Build order — step by step (Phases 0–5)

**Phase 0 — Clean + decide (before any new code)**
0.1 Tonna approves this document on WhatsApp. Only then is it pushed to the Soma repo (§14). No code is written from an unapproved draft.
0.2 Answer the must-answer OPEN questions in §15 (flagship course list, audios, guest practice). A phase that depends on an unanswered question does not start.
0.3 Do deletions D1–D5, D11–D13, D15 (§10). Rewrite `README.md`. Extend `.gitignore` (`.env*`, `node_modules/`, `.next/`).
0.4 Set up the monorepo skeleton (§2): empty `web/` (Next.js + TypeScript strict + Tailwind), empty `server/` (Go module), `db/migrations/` with `001–005` from §8.1 applied to a **copy** of the Neon database first — never the live one first.
0.5 **Check:** `web/` builds with zero TypeScript errors; `server/` builds with `go vet` clean; migrations run on the copy and the tables in §8.1 exist; the grep in D10/D11 returns no course code in the new code.

**Phase 1 — The app (pages first, exam preparation first)**
1.1 Build the routes in §3 in this order: Home → Programmes → Programme → Level → Semester → Course → Quiz player → Results. Then Flashcards, Notes, Search, About, Help, Privacy, Terms, 404, offline state.
1.2 Build the four modes exactly as §4.1, with the launch bank loaded from `content-source/` as a **temporary local fallback only** — clearly marked in code as `TEMPORARY — remove in Phase 2`. The fallback must not ship correct answers in a way the Network tab can read for a finished attempt (§9 #6 still applies — even the fallback strips correct answers until finish).
1.3 Build the design system (§3): tokens, cards, breadcrumbs, empty/loading/error states for every page.
1.4 Do deletions D6, D7, D10 (§10) as each old page is replaced.
1.5 **Check:** drive the full hierarchy on a real mid-range Android phone over a slow connection — Home → Pharmacy → Level 200 → Semester 1 → pick a course → one Study round + one Test round → flashcards → study guide → one past paper → Revenge retry → result download + Share score dialog. Zero console errors. First question playable quickly. No page loads the whole product up front. Counts on every card match the launch bank (§0.6).

**Phase 2 — Wiring (backend, in this order — PLAN.md §10)**
2.1 Content in the database: run the seed script (§8.2, §11). Verify the counts (§8.2). Remove the temporary local fallback from Phase 1.2. Delete `data/` (D8, D9) and the local-only progress keys (D14, with the one-time import offer).
2.2 Real sign-up and sign-in — email + password (§6.2, §7). Email verification + password reset by email. **Delete `DEV_OTP` and every test code (D15) before this phase is called done.** OTP is ignored.
2.3 Accounts hold progress: XP, attempts, Revenge lists, flashcard state move from the device to the account (§7, §8.1). Home and My Progress read the same account record.
2.4 Hardening: CORS allowlist, rate limits, server-side attempt rules (§9). Security-headers check. Network-tab leak test (§9 #6). Double-submit test (§9 #7).
2.5 Backups and recovery: turn on Neon backups, rehearse a restore (§8.3), write the restore steps down.
2.6 **Check:** sign up → verify email → sign in → one full run in each mode → sign out → sign in on a second device → progress is there. Password reset works end to end. No correct answer is visible in the Network tab before finish. No `DEV_OTP` anywhere.

**Phase 3 — Go-live gate + guest trust tools**
3.1 Run the go-live gate in §13, line by line. Every line must pass. A failed line blocks launch — it does not become a "known issue".
3.2 Guest sample quiz (2 questions, §3, §5.4) + CGPA calculator (`/cgpa`, §3) — only after the gate passes. Do not let either delay the gate.
3.3 Share result (§5): copy text, WhatsApp share, Web Share fallback, downloadable PNG card. Test the card on a phone (§5.3).
3.4 Content Manager (`/admin/*`, §3) + error-report review + student submission queue (§4.2). Publish/unpublish tested. Preview tested.
3.5 **Check:** full human smoke test (§13) on phone and laptop. Rollback known: the previous working Vercel deployment can be restored in minutes.

**Phase 4 — The flagship fills up**
4.1 Level 200 Semester 2 courses are added **through the content pipeline only** (§11, PLAN.md §9): material arrives → routinely checked → questions drafted → verification gate → draft in Content Manager → previewed end to end (played, not just viewed) → editor publishes. Only then do counts change.
4.2 Student submissions begin feeding the pipeline. If the checking queue grows faster than it is checked, pause submissions honestly rather than leaving them unreviewed.
4.3 **Check:** a new course appears by data entry only — no code change, no redesign, no redeploy of the design.

**Phase 5 — Growth (each as growth, not a redesign)**
5.1 New semesters, courses, programmes — as data (§2, A1).
5.2 Growth beyond KAAF to other campuses; a custom domain (A9); paid options considered (A8 — undecided); AI-assisted drafting considered (A7 — not now); audio added if the files are found (OPEN-Audio); the messenger returning (A11) — each as its own decision, with its own plan, never folded silently into a launch phase.

---

## 13. Go-live gate — Soma goes live only when every line passes

- [ ] All pages in §3 exist, are linked in the breadcrumb structure, and have designed empty, loading and error states.
- [ ] Content counts on every card match the real banks (launch bank, §0.6 — Bank A: 2,204 questions / 66 topics).
- [ ] No course codes and no named source material appear anywhere in the product (code, pages, image names, alt text — D10, D11).
- [ ] Every bank has passed the verification gate (§11).
- [ ] Email-and-password sign-up and sign-in work end to end on a real phone; the development code is gone (§9 #2). Sign-up asks for name, programme, level, email, password and username only, and only the username is ever displayed (§6).
- [ ] Profile page shows name, username, email, programme, level — with the display rules in §6.1 — and account deletion works.
- [ ] Server scoring verified: no correct answers visible in a page or a network response before an attempt finishes (§9 #6).
- [ ] Cold start handled honestly: first load after sleep shows a waking notice and allows 60 seconds + one retry (§6.2).
- [ ] Performance checked on a mid-range Android phone over a slow connection: first question playable quickly, pages loading in pieces, no full-product upfront load.
- [ ] Hosting confirmed $0 and unable to auto-charge, for the site (Vercel), the API (Railway) and the database (Neon), with free-tier limits written down and alarms understood. Launch is on the host (Vercel) domain.
- [ ] Privacy and Terms pages published; account deletion works (§6.2).
- [ ] Share result works: copy text, WhatsApp share, downloadable PNG card with username only (§5). Tested on a phone.
- [ ] Error reporting reaches a human; Content Manager publish/unpublish tested; student submission queue works.
- [ ] Database backup taken and a restore rehearsed (§8.3).
- [ ] Full smoke test played by a human: sign up, verify email, sign in, one Study round + one Test round, flashcards, study guide, one past paper, Revenge retry, result download and share — on phone and laptop.
- [ ] Rollback known: the previous working deployment can be restored in minutes, and the original Arena study site is never part of any deploy.

---

## 14. Team rules + delivery of this document

**Delivery (Tonna's instruction, in this order — do not reverse it):**
1. This document is sent to Tonna on **WhatsApp first**, as a file, for him to read and approve.
2. **Only after Tonna approves** is it pushed to the Soma repo (`Tonna2007/soma`, `main`) as `SOMA-BUILD-INSTRUCTIONS.md`, so Tonna and his team can follow it.
3. If Tonna asks for changes on WhatsApp, the changes are made in this document first, re-sent on WhatsApp, and only then pushed to Git. The Git copy and the WhatsApp-approved copy must never disagree.

**Team rules for the build:**
- `main` is always deployable. No direct pushes to `main` — every change is a branch + pull request + review by at least one other person + green checks (`web.yml`, `server.yml` in §2).
- One pull request, one purpose. A PR that mixes a deletion, a new page, and a database change is split.
- Never commit a secret, a `.env` file, or a database password (§9 #10). Never commit a test code.
- Never invent content: no made-up course names, exam dates, questions, answers, or notes (§0.5, A4). An empty space stays an honest empty space.
- Never touch the original `kaaf-exam-arena` repo. Duplicate first, change the copy — never the other way round.
- Every PR that changes a count, a mode rule, or a display name updates this document or `PLAN.md` in the same PR, so the docs and the product never disagree.
- If a step in this document is wrong, the team fixes the document in the same PR as the code — they do not silently work around it.

---

## 15. Still open — questions only Tonna can answer

**Must answer before building the affected part:**
- **OPEN-LaunchBank:** Which bank is Soma's launch bank — Bank A (ia-pratice: 6 subjects, 2,204 questions, 66 topics) or Bank B (Arena: 9 courses, 473 questions, 267 flashcards), or Bank A plus named Bank B courses? Where does each Bank B course belong? (Phase 2 seeding cannot start without this. Default in this document until answered: Bank A.)
- **OPEN-PastPapers:** Which past papers does Soma actually have files for (course, Section A MCQs, Section B questions + model answers, marks, time)? Verify each paper's files exist before it is listed — ia-pratice's own list changed on reload during inspection, so Soma must not list a paper it cannot verify.
- **OPEN-Flagship:** What are the real Level 200, Semester 2 courses, in plain names only? And what materials do we have for each? (Phase 4 cannot start without this.)
- **OPEN-Audio:** Where are the audios — Drive, phone, WhatsApp, somewhere else? What are they recordings of, and which courses do they belong to? (No audio ships until this is answered.)
- **OPEN-Guest:** Must a student have an account to practise at all, or can guests play with XP saved only after sign-up? (Until answered, build §4.3 as written.)
- **OPEN-Leaderboard:** None, per-course, per-semester, or overall? If any, usernames only. Public, opt-in, or classmates only?

**Decide during the build:**
- **OPEN-Name/Logo:** Is the Soma name, tagline ("the sum of what campus knows") and dots-into-a-bubble logo final for launch, or do any change first?
- **OPEN-Levels:** How far does each programme run (does PharmD continue beyond Level 400), and is it two semesters per level throughout?
- **OPEN-Empty spaces:** For Level 100 and Levels 300/400, show them as empty spaces from day one (the current plan), or hide a level/semester until it has a course?
- **OPEN-Offline:** Should already-opened courses, flashcards and notes keep working with no connection, and should offline Practice results sync when the student reconnects?
- **OPEN-Result cards:** Keep download + copy only, or add direct share buttons for specific apps? (Any name on a card is the username — A2.)
- **OPEN-Editors:** Who besides Tonna can add and publish content, and who checks student submissions when the material is not from Tonna's own course?
- **OPEN-Game modes:** Should the old Arena modes (Speed Run, Arena with lives, Boss Fight) ever return, and if so when? (Not at launch — §4. The old "45 seconds per question" Speed Run timing question is closed for launch: there is no per-question countdown in Study/Test.)
- **OPEN-Moving up:** Should a student's programme/level update automatically each semester, be changed manually in Settings, or be confirmed with a prompt at the start of a new semester? (Until answered, build manual + prompt, §6.3.)
- **OPEN-Error reports:** Should a student be told when a question they reported is fixed? And should corrected questions be re-served to students who already attempted them?

**Decide before growth (Phase 4–5):**
- **OPEN-Second programme/campus:** Which programme is second, and which campus is first after KAAF?
- **OPEN-Shared spaces:** Will other programmes and campuses share one Soma, or could one ever need its own separate space with its own editors?
- **OPEN-Audio design:** If audio is found, should it live inside course pages topic by topic, or get its own listening page per course?
- **OPEN-Web or app:** Should Soma stay web-only for now, or is a phone app (installable from the web, or a real app-store app) part of the plan after launch?
- **OPEN-Paid:** What, if anything, becomes paid as Soma grows? (Launch only is settled: free.)
- **OPEN-AI drafting:** When, if ever, is AI wired into the content pipeline, and what checking would its drafts need? (Not now — A7.)
- **OPEN-Messenger return:** When does the messenger come back, and how does it sit alongside Soma when it does? (A11 settles that it returns later, not how or when.)
- **OPEN-Custom domain:** Which custom domain will be bought, and when? (Later — A9.)
- **OPEN-Success:** What does success look like one semester after launch — how many students, which courses, and what would make Tonna say Soma worked?

---

*End of instructions. Next step: Tonna reads this on WhatsApp and approves it, or asks for changes. Nothing in this document is pushed to Git until he does.*

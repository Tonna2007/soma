
I’ll switch into the Soma folder and see what’s in the project.

## Tools

- List: C:\Users\emman\.grok\docs\user-guide
- List: .
- Search: cd |workspace|directory|cwd
- Search: workspace|cd |directory
- Read: C:\Users\emman\my projects\soma\START_HERE.txt
- Read: C:\Users\emman\my projects\soma\README.md (1-29)
- Read: C:\Users\emman\my projects\soma\PLAN.md (1-80)

## Assistant

I'm in `C:\Users\emman\my projects\soma`, on `main` at `25bdf6f`.

This repo is the Soma plan plus the old Exam Arena pages used as the content seed. `PLAN.md` says nothing in the plan is built yet: Soma is a standalone exam-practice app, Pharmacy Level 200 Semester 2 is the flagship space, and it launches with the materials already in hand. The existing HTML files are the Arena quizzes, not the new Soma app.

Ready for the next step.

## User

using the design of @soma\Kuvo Study.html and the plan lets build  soma

## Assistant

Soma should follow the Kuvo Study design and the plan. I’ll read both before building so the app matches the layout and the launch rules.

## Tools

- Read: C:\Users\emman\my projects\soma\PLAN.md (77-401)
- Read: C:\Users\emman\my projects\soma\Kuvo Study.html (1-200)

## Assistant

The plan is a full study app, and Kuvo Study is the look. I’ll pull the real question banks out of the Arena pages so Soma launches with those courses, not invented ones.

## Tools

- Search: const (QUESTIONS|DECKS|BANK|questions)|flashcards|NOTES
- Read: C:\Users\emman\my projects\soma\js\engine.js (1-120)
- Read: C:\Users\emman\my projects\soma\Kuvo Study.html (201-450)
- Search: const (Q|QUESTIONS|BANK|CARDS|DECKS|ARENA)\s*=
- Search: id:\s*[\"']|q:|prompt:|question:
- Read: C:\Users\emman\my projects\soma\Kuvo Study.html (2551-2650)
- Read: C:\Users\emman\my projects\soma\Kuvo Study.html (4181-4260)
- Search: var (BANK|ARENA|SUBJECTS|arenaBanks|QDATA)|const SUBJECTS|arenaSubjects

## User

so you are not ccreation one file but making the existing project look like the refrence

## Assistant

You’re right. I’ll restyle the existing Soma pages to match Kuvo Study, and keep them as separate pages. I won’t collapse the project into one new file.

## Tools

- Read: C:\Users\emman\my projects\soma\index.html (1-40)
- Read: C:\Users\emman\my projects\soma\med_psychology.html (1-80)
- Read: C:\Users\emman\my projects\soma\css\style.css (1-60)
- Search: class=\"|function startMode|innerHTML
- Search: class=\"(navbar|container|mode-|tab-|note-|quiz)
- Read: C:\Users\emman\my projects\soma\index.html (451-650)
- Search: level === |goLevel|semesters|100|flagship|KSP
- Search: ^\.(navbar|mode-btn|tab-btn|note-card|container|quiz-overlay|player-card|opt)

## Assistant

You're right. I'll restyle the existing Soma pages so they match Kuvo Study, and I'll keep them as separate files. No new single-file app.

## Tools

- List: .
- Search: ^#{1,3}
- Read: C:\Users\emman\my projects\soma\PLAN.md (2-251)
- Read: C:\Users\emman\my projects\soma\css\style.css (1-200)
- Read: C:\Users\emman\my projects\soma\index.html (1-120)

## Assistant

The lobby already uses the Kuvo look. The subject pages still use the old dark Arena style. I'll restyle those pages and fix the lobby so Level 200 Semester 1 holds the nine real courses.

## Tools

- Search: navbar|subj-header|subj-hdr|KSP |KAFC |KNUR |exam|Arena|badge|mode-btn|data-subject
- Search: function startMode|lives|SPEED|ARENA|BOSS|timer|45
- Search: view-programme|view-level|semArena|semKsp|semEmpty|data-level|data-arena|KSP |Level 100|Semester
- Read: C:\Users\emman\my projects\soma\js\engine.js (141-260)
- Read: C:\Users\emman\my projects\soma\js\engine.js (531-609)
- Read: C:\Users\emman\my projects\soma\index.html (421-670)
- Read: C:\Users\emman\my projects\soma\css\style.css (189-557)
- Read: C:\Users\emman\my projects\soma\js\engine.js (331-530)
- Read: C:\Users\emman\my projects\soma\index.html (3041-3220)
- Search: <nav class="navbar"|subj-hdr-title|subj-hdr-sub|subj-hdr-badge|mode-btn|footer>
- Search: brand-logo|hero-art|image content|favicon|src=
- Read: C:\Users\emman\my projects\soma\med_psychology.html (1-45)
- Read: C:\Users\emman\my projects\soma\index.html (401-425)
- Search: DECKS\s*=|src:
- Search: OTP|phone|password|Sign up|authPanel|id=\"view-auth\"|localStorage
- Read: C:\Users\emman\my projects\soma\index.html (2689-2778)
- Read: C:\Users\emman\my projects\soma\health_education.html (2-41)
- Search: MODES\[|feedback
- Read: C:\Users\emman\my projects\soma\med_psychology.html (26-40)
- Read: C:\Users\emman\my projects\soma\biochemistry2.html (2-36)
- Read: C:\Users\emman\my projects\soma\it.html (2-36)
- Read: C:\Users\emman\my projects\soma\human_physiology.html (2-36)
- Read: C:\Users\emman\my projects\soma\comm_skills.html (2-36)
- Read: C:\Users\emman\my projects\soma\professional_development.html (2-36)
- Read: C:\Users\emman\my projects\soma\organic_chemistry.html (2-36)
- Read: C:\Users\emman\my projects\soma\index.html (4161-4210)
- Read: C:\Users\emman\my projects\soma\index.html (5341-5390)
- Read: C:\Users\emman\my projects\soma\index.html (5039-5058)
- Search: authBtn
- Read: C:\Users\emman\my projects\soma\index.html (2819-2848)
- Read: C:\Users\emman\my projects\soma\index.html (4219-4238)
- Read: C:\Users\emman\my projects\soma\js\engine.js (2-31)
- Search: id=\"tabQuiz\"|id=\"qCard\"|id=\"gameHUD\"|id=\"modeBanner\"

## Assistant

The lobby already follows the Kuvo layout. I’ll restyle the existing course pages to match it, and I’ll put the nine real courses on Pharmacy, Level 200, Semester 1.

## Tools

- Edit: C:\Users\emman\my projects\soma\css\style.css
- Edit: C:\Users\emman\my projects\soma\js\engine.js
- Edit: C:\Users\emman\my projects\soma\js\engine.js
- Edit: C:\Users\emman\my projects\soma\js\engine.js
- Edit: C:\Users\emman\my projects\soma\js\engine.js
- Search: function renderQ|updateHUD\(\)|const flavor
- Read: C:\Users\emman\my projects\soma\js\engine.js (281-300)
- Edit: C:\Users\emman\my projects\soma\js\engine.js
- Read: C:\Users\emman\my projects\soma\js\engine.js (296-385)
- Edit: C:\Users\emman\my projects\soma\js\engine.js
- Read: C:\Users\emman\my projects\soma\js\engine.js (309-330)
- Edit: C:\Users\emman\my projects\soma\js\engine.js
- Search: KSP |KAF |Dr |Mr\. |Mrs |Exam:

## Assistant

Course-page styling is in place. Next I’ll update the eight course pages and the lobby so Semester 1 lists the nine real courses.

## Tools

- Edit: C:\Users\emman\AppData\Local\Temp\soma_chrome.py
- Execute: python "C:\Users\emman\AppData\Local\Temp\soma_chrome.py" (Restyle course page chrome to Soma)
- Read: C:\Users\emman\my projects\soma\med_psychology.html (1-55)
- Read: C:\Users\emman\my projects\soma\health_education.html (1-50)
- Edit: C:\Users\emman\my projects\soma\med_psychology.html
- Edit: C:\Users\emman\my projects\soma\organic_chemistry.html
- Edit: C:\Users\emman\my projects\soma\health_education.html
- Edit: C:\Users\emman\my projects\soma\index.html
- Edit: C:\Users\emman\my projects\soma\index.html
- Edit: C:\Users\emman\my projects\soma\index.html
- Edit: C:\Users\emman\my projects\soma\index.html

## User

https://github.com/Tonna2007/kaaf-ia-practice duplicate this too but then you extract the questions study and the rest , this is not the project but a different thing pls , then I should have all those slides for those programmes in the link i forward you before in cause you want to read it, dont forget the image and everything , audio and all stays and is adpoted , just the front end overrides

## Assistant

`kaaf-ia-practice` stays its own project. I’ll clone it, keep the questions, study notes, images and audio, and only replace the front end. I’ll also finish the Soma lobby wiring that was already in progress so that project isn’t left half-edited.

## Tools

- Execute: git -C "C:\Users\emman\my projects\soma" status --short (Check unfinished Soma edits)
- Fetch: https://github.com/Tonna2007/kaaf-ia-practice
- Execute: gh repo view Tonna2007/kaaf-ia-practice --json name,description,isPrivate,url,defaultBranchRef 2>&1 (Check if kaaf-ia-practice repo exists)
- Execute: git clone https://github.com/Tonna2007/kaaf-ia-practice.git "C:\Users\emman\my projects\kaaf-ia-practice" (Clone kaaf-ia-practice into its own folder)
- Search: function goLevel|function semesterCards|isLive|KSP 203|Dr Anokwah|data-arena|heroEnter|#l200s1
- Edit: C:\Users\emman\my projects\soma\index.html

## User

use the was kaaf-ia-pratice is and make the entire some like that , but then using the front end of kuvo study , and then the plan of @soma\PLAN.md

## Assistant

Soma should work the way `kaaf-ia-practice` works, look like Kuvo Study, and follow `PLAN.md`. I’ll read that app’s structure first, then apply it to the existing Soma pages.

## Tools

- Execute: if (Test-Path "C:\Users\emman\my projects\kaaf-ia-practice\.git") { git -C "C:\Users\emman\my projects\kaaf-ia-practice" log -1 --oneline; git -C "C:\Users\emman\my projects\kaaf-ia-practice" status -sb } else { Write-Output "NOT_CLONED" } (See if kaaf-ia-practice clone finished)
- List: C:\Users\emman\my projects\kaaf-ia-practice
- Execute: Get-ChildItem "C:\Users\emman\.grok\sessions\C%3A%5CUsers%5Cemman%5Cmy%20projects\01a23224-873d-76c3-9d98-5434c44d70e5\terminal" -Filter "*09970b22*" | Select-Object Name, Length, LastWriteTime (Find clone command log)
- Search: audio|course|semester|level|title|KSP
- Search: audio|\.mp3|COURSE|title:
- Read: C:\Users\emman\my projects\kaaf-ia-practice\index.html (1-120)
- Search: code:|title:|id:
- Read: C:\Users\emman\my projects\kaaf-ia-practice\data\ksp201.js (1-80)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\index.html (121-320)

## User

ask any question do not assume

## Tools

- Search: code:|title:
- Search: ^\s+title:

## Assistant

I won’t guess the structure. `kaaf-ia-practice` and the current Soma files are two different course sets, and the plan does not say how to combine them.

## Tools

- Tool: Ask 5 questions
- Read: C:\Users\emman\my projects\kaaf-ia-practice\index.html (681-698)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\data\notes\ksp201.js (1-40)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\data\images.js (1-40)
- Search: SUBJECTS|NOTES|script src
- Read: C:\Users\emman\my projects\kaaf-ia-practice\styles.css (1-80)
- Search: function renderSubjects|subject.code|lecturer
- Search: ^const QUIZ|^const FC|const QUIZ =|const FC =
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (561-720)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (101-280)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (2-101)
- Search: sourceTag|question.s|item.q.s
- Search: function modeMeta|state.mode === \"test\"|feedbackNow|showFeedback
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (401-480)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (1351-1440)
- Search: function startRound|function chooseAnswer|round = \{
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (1136-1285)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (1281-1350)
- Search: round.answers\[round.index\] =
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (1471-1550)
- Search: function isTyped|function makeItem|ty:
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (821-870)
- Search: brandHome
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (5311-5350)
- Search: function showHome
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (4428-4467)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\data\exam-ksp208.js (1-30)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\data\exam-french.js (1-25)
- Read: C:\Users\emman\my projects\kaaf-ia-practice\data\french.js (1-15)
- Execute: Copy-Item -Path "C:\Users\emman\my projects\kaaf-ia-practice\data" -Destination "C:\Users\emman\my projects\soma\data" -Recurse -Force; Copy-Item -Path "C:\Users\emman\my projects\kaaf-ia-practice\assets" -Destination "C:\Users\emman\my projects\soma\assets" -Recurse -Force; Copy-Item -Path "C:\Users\emman\my projects\kaaf-ia-practice\app.js" -Destination "C:\Users\emman\my projects\soma\app.js" -Force; Copy-Item -Path "C:\Users\emman\my projects\kaaf-ia-practice\styles.css" -Destination "C:\Users\emman\my projects\soma\css\ia.css" -Force; Write-Output "copied" (Copy ia-practice data, images, and engine into Soma)
- Search: showHome\(
- Read: C:\Users\emman\my projects\kaaf-ia-practice\app.js (2591-2630)
- Search: lecturer:|Dr |Mr\. |Mrs
- Search: lecturer:

## Assistant

Both banks go in Level 200, Semester 1. Basic Pharmacognosy uses the larger bank, with its images and read-aloud. I’m building that as one Soma app in the Kuvo look.

## Tools

- Edit: C:\Users\emman\AppData\Local\Temp\soma_arena_extract.js
- Execute: node "C:\Users\emman\AppData\Local\Temp\soma_arena_extract.js" (Extract Arena courses into Soma data)
- Edit: C:\Users\emman\AppData\Local\Temp\soma_arena_extract.js
- Execute: node "C:\Users\emman\AppData\Local\Temp\soma_arena_extract.js" (Extract Arena question banks into Soma)
- Execute: Copy-Item -Path "C:\Users\emman\my projects\kaaf-ia-practice\index.html" -Destination "C:\Users\emman\my projects\soma\index.html" -Force; (Get-Item "C:\Users\emman\my projects\soma\data\arena-courses.js").Length (Use ia page as Soma shell and check data size)
- Edit: C:\Users\emman\my projects\soma\index.html
- Edit: C:\Users\emman\my projects\soma\index.html
- Edit: C:\Users\emman\my projects\soma\index.html
- Edit: C:\Users\emman\my projects\soma\index.html

## Assistant

The Soma app is one screen with the Kuvo look, both question banks in Pharmacy Level 200 Semester 1, and the plan’s modes. I’ll read the current files and finish the pieces that never landed.

## Tools

- Search: Exam Practice|offline-pill|KSP|KAF|lecturer|brand
- Search: function (rawSubjects|renderSubjectGrid|modeMeta|startRoundFromSetup|beginRound|selectOption|showHome|renderPaperCards|sourceTag)
- List: .
- Read: C:\Users\emman\my projects\soma\index.html (2-201)
- Read: C:\Users\emman\my projects\soma\PLAN.md (2-201)
- Search: --green|--gold|Fraunces|speech|hero
- Search: KSP|KAF|lecturer|Exam Practice|mode-card|how-it|paper|French|Otabil|Anokwah
- Read: C:\Users\emman\my projects\soma\app.js (2-181)
- Read: C:\Users\emman\my projects\soma\app.js (371-450)
- Read: C:\Users\emman\my projects\soma\PLAN.md (201-350)
- Read: C:\Users\emman\my projects\soma\index.html (201-380)
- Read: C:\Users\emman\my projects\soma\index.html (641-749)
- Read: C:\Users\emman\my projects\soma\css\ia.css (2-81)
- Read: C:\Users\emman\my projects\soma\data\arena-courses.js
- Read: C:\Users\emman\my projects\soma\app.js (561-810)
- Search: subject\.code|subject\.lecturer|item\.q\.s|sourceTag|mode === |state\.mode|data-mode|brandHome|showHome|renderPaper|meta\.tag|quizSubjectPill|quizModePill
- Search: id:|code:|title:|ARENA_EMOJI
- Read: C:\Users\emman\my projects\soma\app.js (1081-1530)
- Read: C:\Users\emman\my projects\soma\app.js (1681-1860)
- Read: C:\Users\emman\my projects\soma\app.js (4381-4540)
- Read: C:\Users\emman\my projects\soma\app.js (5051-5401)
- Read: C:\Users\emman\my projects\soma\app.js (1521-1680)
- Search: function (startTimer|stopTimer|goNext|finishRound|effectiveCount|examInstitution|figureMarkup)
- Search: meta\.(tag|course|institution|level|code|cardTitle)
- Search: meta:
- Read: C:\Users\emman\my projects\soma\data\exam-ksp208.js (2-31)
- Read: C:\Users\emman\my projects\soma\data\exam-french.js (2-31)
- Read: C:\Users\emman\my projects\soma\app.js (451-500)
- Search: examInstitution|examMeta|function renderExam|meta\.
- Search: const state|subjectId:|mode:
- Read: C:\Users\emman\my projects\soma\app.js (2081-2140)
- Read: C:\Users\emman\my projects\soma\app.js (2381-2560)
- Read: C:\Users\emman\my projects\soma\app.js (4861-5060)
- Read: C:\Users\emman\my projects\soma\app.js (3981-4120)
- Search: subject-code|brand-mark|app-shell|topbar
- Read: C:\Users\emman\my projects\soma\Kuvo Study.html (2-51)
- Execute: Get-ChildItem -Path "C:\Users\emman\.grok","C:\Users\emman\AppData\Local\Temp" -Recurse -Filter "image.jpg" -ErrorAction SilentlyContinue | Select-Object -First 20 FullName, Length; Get-ChildItem "C:\Users\emman\my projects\soma" -Filter "*.webp" -Recurse -ErrorAction SilentlyContinue | Select-Object -First 10 FullName (Find logo image and any leftover webp assets)
- Execute: Test-Path "/home/workdir/attachments/image.jpg"; Test-Path "C:\Users\emman\.grok\sessions"; Get-ChildItem "C:\Users\emman\.grok\sessions" -Directory | Select-Object -First 5 Name (Locate session attachment for the Soma logo)
- Search: data:image
- Execute: git -C "C:\Users\emman\my projects\soma" log --oneline -8; git -C "C:\Users\emman\my projects\soma" stash list (Check soma git history for the old logo index)
- Read: C:\Users\emman\my projects\soma\app.js (901-1080)
- Read: C:\Users\emman\my projects\soma\app.js (1881-1930)
- Read: C:\Users\emman\my projects\soma\css\ia.css (200-289)
- Search: title:|id:|code:
- Search: title:
- Search: id: \"|code: \"|title: \"
- Read: C:\Users\emman\my projects\soma\app.js (1981-2020)
- Search: let timerId|let round|let bests
- Read: C:\Users\emman\my projects\soma\app.js (281-310)
- Read: C:\Users\emman\my projects\soma\app.js (2301-2350)
- Read: C:\Users\emman\my projects\soma\app.js (306-320)
- Read: C:\Users\emman\my projects\soma\app.js (4699-4728)
- Search: setup-grid|mode-grid
- Read: C:\Users\emman\my projects\soma\css\ia.css (591-620)
- Read: C:\Users\emman\my projects\soma\css\ia.css (891-920)
- Read: C:\Users\emman\my projects\soma\css\ia.css (2906-2985)

## Assistant

The logo is already in the Kuvo reference, so I’ll pull that mark into Soma and finish the chrome, the lobby, and the four practice modes.

## Tools

- Execute: node -e "const fs=require('fs'); const html=fs.readFileSync('Kuvo Study.html','utf8'); const re=/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g; const seen=new Set(); let m,i=0; while((m=re.exec(html))){ const key=m[1].slice(0,48); if(seen.has(key)) continue; seen.add(key); const buf=Buffer.from(m[1],'base64'); const name=i===0?'assets/soma-logo.webp':'assets/soma-hero.webp'; fs.writeFileSync(name, buf); console.log(name, buf.length); i++; if(i>=2) break; }" (Extract Soma logo and hero WebP from Kuvo Study.html)
- Execute: Set-Location "C:\Users\emman\my projects\soma"; node -e "const fs=require('fs'); const html=fs.readFileSync('Kuvo Study.html','utf8'); const re=/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g; const seen=new Set(); let m,i=0; while((m=re.exec(html))){ const key=m[1].slice(0,48); if(seen.has(key)) continue; seen.add(key); const buf=Buffer.from(m[1],'base64'); const name=i===0?'assets/soma-logo.webp':'assets/soma-hero.webp'; fs.writeFileSync(name, buf); console.log(name, buf.length); i++; if(i>=2) break; }" (Extract logo and hero images into soma/assets)
- Edit: C:\Users\emman\my projects\soma\css\kuvo.css
- Edit: C:\Users\emman\my projects\soma\index.html
- Edit: C:\Users\emman\my projects\soma\index.html
- Search: KSP|KAF|Exam Practice|lecturer|KAAF

## Assistant

Index chrome is Soma now. Next I’ll wire the lobby and the four modes in the practice script.

## Tools

- Edit: C:\Users\emman\my projects\soma\app.js
- Read: C:\Users\emman\my projects\soma\app.js (441-520)
- Edit: C:\Users\emman\my projects\soma\app.js
- Edit: C:\Users\emman\my projects\soma\app.js
- Read: C:\Users\emman\my projects\soma\app.js (1006-1045)
- Read: C:\Users\emman\my projects\soma\app.js (1086-1125)
- Read: C:\Users\emman\my projects\soma\app.js (1046-1085)
- Read: C:\Users\emman\my projects\soma\app.js (1121-1160)
- Edit: C:\Users\emman\my projects\soma\app.js
- Read: C:\Users\emman\my projects\soma\app.js (1289-1338)
- Edit: C:\Users\emman\my projects\soma\app.js
- Search: function submitTypedInput
- Read: C:\Users\emman\my projects\soma\app.js (1480-1519)
- Edit: C:\Users\emman\my projects\soma\app.js
- Edit: C:\Users\emman\my projects\soma\app.js
- Search: subject\.code|lecturer|KAAF|Study mode|Test mode
- Read: C:\Users\emman\my projects\soma\app.js (2126-2145)
- Read: C:\Users\emman\my projects\soma\app.js (4231-4260)
- Read: C:\Users\emman\my projects\soma\app.js (4426-4450)
- Edit: C:\Users\emman\my projects\soma\app.js
- Search: subject\.code|KAAF|EXAM PRACTICE|Study mode|Test mode
- Read: C:\Users\emman\my projects\soma\app.js (1636-1675)
- Search: function retryMissed|function showHome|function openPaper|els.viewHome.hidden = true|function openGuide|function startFlashcards

## User

ask any question do not assume
PS C:\Users\emman\my projects\soma>






## Checkpoint - 2 December 2026

### Decisions
- Followed SOMA-BUILD-INSTRUCTIONS.md as the live implementation plan.
- Kept kaaf-ia-practice separate from Soma as content/reference material only.
- Continued Next.js App Router implementation in web/.
- Adopted launch modes: Study, Test, Flashcards, Study guide; Arena-style lives/timers remain out of scope.
- Kept course codes and lecturer/source names out of Soma UI.
- Display names remain usernames; real names stay private.
- Open decisions including launch bank, past papers, flagship courses, audio, guest practice, and leaderboard remain unresolved.

### Changes made
- Updated web/src/lib/data.ts.
- Substantially updated the course route in web/src/app/programmes/[programme]/[levelSlug]/[semesterSlug]/[course]/page.tsx.
- Added or started work under web/src/app/quiz/.
- Modified source-bank files under data/ while integrating content.
- Changes remain uncommitted and require build and UI verification.

### Modified files
- data/additions.js, data/exam-french.js, data/exam-ksp208.js
- data/extra203.js, data/extra208.js, data/extra209.js
- data/french.js, data/guide.js, data/images.js
- data/ksp201.js, data/ksp203.js, data/ksp205.js, data/ksp208.js, data/ksp209.js
- web/src/lib/data.ts
- web/src/app/programmes/[programme]/[levelSlug]/[semesterSlug]/[course]/page.tsx
- web/src/app/quiz/

### Next work
1. Validate course and quiz routes.
2. Run Next.js typecheck/build and fix relevant errors.
3. Audit UI copy and asset names for codes or source names.
4. Verify bank counts before publication.
5. Do not seed the backend or open public sign-up until required decisions are answered.


## Checkpoint - 2 December 2026 (build verification)

### Decisions implemented
- The Next.js front end now uses the Soma route structure and warm green/gold visual system.
- Level 200 Semester 1 uses the real six-course launch bank with verified totals: 113 + 161 + 172 + 245 + 232 + 217 = 1,140 questions across 66 topics.
- Study, Test, Flashcards, and Study guide are the launch modes.
- Study and Test no longer use lives or countdown timers.
- Public UI copy avoids course codes and lecturer/source names.
- Quiz content is loaded by a Next.js server route from the real source bank files; generated quiz questions and generated guide topics are not shipped.
- Test mode hides per-question feedback; Study mode reveals server-verified explanation/correct-answer feedback after submission.

### Changes completed
- Added web/src/app/api/questions/route.ts as the temporary server boundary for source questions and answer verification.
- Wired web/src/app/quiz/page.tsx to load real questions and submit answers for server-side verification.
- Repaired the course setup route and route helpers for strict TypeScript and Next.js App Router.
- Removed server-only static-export usage from the client course component.
- Replaced prior mock Study guide content with an honest empty state until verified notes exist.
- Restored dependencies with 
pm ci and verified strict TypeScript plus a production build.

### Verification
- 
pm run typecheck passes.
- 
pm run build passes.
- Next.js generated the Home, programme, level, and semester routes successfully.
- The course route and quiz route compile as dynamic routes.
- Source counts were counted directly from the six data/*.js files.

### Still open or not yet built
- Database-backed Go API and Neon migrations are not part of this frontend checkpoint.
- Accounts, sign-in, XP persistence, Revenge lists, past papers, and downloadable result cards remain future phases.
- The full backend launch bank decision still belongs to Tonna; the temporary frontend currently mirrors the verified downloaded six-course bank.
- Past papers remain honestly empty until source files are verified.

### Next work
1. Run a browser smoke test on Home, Semester 1, Course setup, and a 5-question round.
2. Add dedicated Results, Flashcards, Study guide, Sign in, Sign up, Progress, Profile, Search, About, Help, Privacy, Terms, and Past Papers routes.
3. Start Go + Postgres wiring only after required open decisions are answered.
4. Update ssitant.md again after the browser smoke test records concrete findings.

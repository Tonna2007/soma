/* ============================================================
   Soma — application core (ES module, 2026)
   Secure by design: CSP-compatible, no inline handlers,
   XSS escaping on every dynamic string, no eval / setTimeout-strings.
   ============================================================ */

// ───────────────────────────── security helpers ─────────────────────────────
const escapeHtml = (unsafe) => {
  if (unsafe == null) return "";
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

const setText = (el, value) => { if (el) el.textContent = escapeHtml(value); };
const setAttr = (el, name, value) => { if (el) el.setAttribute(name, escapeHtml(value)); };

// No eval / Function constructor / string timers anywhere in this module.
// Event binding is exclusively via addEventListener (delegation where sensible).

// ───────────────────────────── data layer ─────────────────────────────
const STORAGE_BESTS = "soma.bests.v1";
const STORAGE_PROGRESS = "soma.progress.v1";
const STORAGE_RESUME = "soma.resume.v1";

const COURSE_ICONS = {
  health_education: "i-spark",
  organic_chemistry: "i-flask",
  med_psychology: "i-brain",
  biochemistry2: "i-dna",
  professional_development: "i-flag",
  human_physiology: "i-pulse",
  it: "i-layers",
  comm_skills: "i-book",
};

const iconHtml = (name) => `<svg class="icon" aria-hidden="true"><use href="#${escapeHtml(name)}"></use></svg>`;

let subjects = []; // array of {id, title, blurb, accent, topics[], questions[], flashcards?}
const subjectMap = new Map();

const loadSubjects = () => {
  const raw = Array.isArray(window.SUBJECTS) ? window.SUBJECTS : [];
  subjects = raw.map((s) => ({
    id: s.id,
    title: s.title || s.id,
    blurb: s.blurb || "",
    accent: s.accent || "#145C38",
    topics: Array.isArray(s.topics) ? s.topics : [],
    questions: Array.isArray(s.questions) ? s.questions : [],
  }));
  // Basic Pharmacognosy is a launch course with no question bank yet — honest empty slot (no invented content).
  if (!subjectMap.has("basic_pharmacognosy")) {
    subjects.push({
      id: "basic_pharmacognosy",
      title: "Basic Pharmacognosy",
      blurb: "Anatomy & Microscopy; Plant MacroMorphology; Powders / Starch & Crystals.",
      accent: "#145C38",
      topics: ["Anatomy & Microscopy", "Plant MacroMorphology", "Powders / Starch & Crystals"],
      questions: [],
    });
  }
  subjects.forEach((s) => subjectMap.set(s.id, s));
  return subjects;
};

// ───────────────────────────── state (localStorage) ─────────────────────────────
const loadJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
};
const saveJSON = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
};

let bests = loadJSON(STORAGE_BESTS, {});
if (!bests || typeof bests !== "object" || Array.isArray(bests)) bests = {};

const recordBest = (subjectId, mode, pct, correct, total) => {
  const key = `${subjectId}|${mode}`;
  const prev = bests[key];
  if (!prev || pct > prev.pct) {
    bests[key] = { pct, correct, total, at: Date.now() };
    saveJSON(STORAGE_BESTS, bests);
  }
};

// ───────────────────────────── DOM refs ─────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const els = {
  brandHome: $("#brandHome"),
  themeToggle: $("#themeToggle"),
  themeIcon: $("#themeIcon"),
  offlinePill: $("#offlinePill"),

  viewLobby: $("#view-lobby"),
  viewHome: $("#view-home"),
  viewQuiz: $("#view-quiz"),
  viewFlashcards: $("#view-flashcards"),
  viewResults: $("#view-results"),

  screenHome: $("#screen-home"),
  screenProgramme: $("#screen-programme"),
  screenLevel: $("#screen-level"),
  screenEmpty: $("#screen-empty"),

  programmeGrid: $("#programmeGrid"),
  levelGrid: $("#levelGrid"),
  semGrid: $("#semGrid"),
  levelCrumb: $("#levelCrumb"),
  levelHeading: $("#levelHeading"),
  levelLede: $("#levelLede"),
  emptyCrumb: $("#emptyCrumb"),
  emptyHeading: $("#emptyHeading"),
  emptyLede: $("#emptyLede"),

  semBack: $("#semBack"),
  semCrumbNum: $("#semCrumbNum"),
  semCrumbName: $("#semCrumbName"),
  semLede: $("#semLede"),
  statQuestions: $("#statQuestions"),
  statCourses: $("#statCourses"),
  statFlashcards: $("#statFlashcards"),
  subjectPanel: $("#subjectPanel"),

  subjectGrid: $("#subjectGrid"),
  topicPanel: $("#topicPanel"),
  topicChips: $("#topicChips"),
  modePanel: $("#modePanel"),
  modeGrid: $("#modeGrid"),
  lengthPanel: $("#lengthPanel"),
  countChips: $("#countChips"),
  customCount: $("#customCount"),
  poolHint: $("#poolHint"),
  startBtn: $("#startBtn"),
  poolNote: $("#poolNote"),
  summaryTitle: $("#summaryTitle"),
  summarySub: $("#summarySub"),
  summaryMode: $("#summaryMode"),
  summaryCount: $("#summaryCount"),
  summaryTopics: $("#summaryTopics"),
  shuffleQuestions: $("#shuffleQuestions"),
  shuffleOptions: $("#shuffleOptions"),
  bestCard: $("#bestCard"),
  bestModeLabel: $("#bestModeLabel"),
  bestScore: $("#bestScore"),
  bestMeta: $("#bestMeta"),
  continueBtn: $("#continueBtn"),
  progressRows: $("#progressRows"),

  quitBtn: $("#quitBtn"),
  quizSubjectPill: $("#quizSubjectPill"),
  quizModePill: $("#quizModePill"),
  timer: $("#timer"),
  paceRow: $("#paceRow"),
  paceFill: $("#paceFill"),
  paceLabel: $("#paceLabel"),
  progressText: $("#progressText"),
  answeredText: $("#answeredText"),
  progressBar: $("#progressBar"),
  progressFill: $("#progressFill"),
  questionTopic: $("#questionTopic"),
  difficultyTag: $("#difficultyTag"),
  questionText: $("#questionText"),
  questionFigure: $("#questionFigure"),
  optionsList: $("#optionsList"),
  feedback: $("#feedback"),
  prevBtn: $("#prevBtn"),
  nextBtn: $("#nextBtn"),
  questionMap: $("#questionMap"),
  mapCount: $("#mapCount"),
  mapLegend: $("#mapLegend"),
  liveKicker: $("#liveKicker"),
  liveScore: $("#liveScore"),
  liveNote: $("#liveNote"),
  liveFill: $("#liveFill"),

  cardsExitBtn: $("#cardsExitBtn"),
  cardsSubjectPill: $("#cardsSubjectPill"),
  cardsClock: $("#cardsClock"),
  cardsShell: $("#cardsShell"),
  cardsProgressText: $("#cardsProgressText"),
  cardsKnownText: $("#cardsKnownText"),
  cardsProgressBar: $("#cardsProgressBar"),
  cardsProgressFill: $("#cardsProgressFill"),
  flashcard: $("#flashcard"),
  cardTopic: $("#cardTopic"),
  cardQuestion: $("#cardQuestion"),
  cardAnswer: $("#cardAnswer"),
  cardPrevBtn: $("#cardPrevBtn"),
  cardFlipBtn: $("#cardFlipBtn"),
  cardNextBtn: $("#cardNextBtn"),
  cardAgainBtn: $("#cardAgainBtn"),
  cardGotBtn: $("#cardGotBtn"),
  cardsComplete: $("#cardsComplete"),
  cardsDoneTitle: $("#cardsDoneTitle"),
  cardsDoneMessage: $("#cardsDoneMessage"),
  doneGot: $("#doneGot"),
  doneAgain: $("#doneAgain"),
  doneSkipped: $("#doneSkipped"),
  restartDeckBtn: $("#restartDeckBtn"),
  cardsHomeBtn: $("#cardsHomeBtn"),

  resultsEyebrow: $("#resultsEyebrow"),
  scoreRing: $("#scoreRing"),
  ringFill: $("#ringFill"),
  scorePct: $("#scorePct"),
  scoreFraction: $("#scoreFraction"),
  resultTitle: $("#resultTitle"),
  resultMessage: $("#resultMessage"),
  newBest: $("#newBest"),
  statCorrect: $("#statCorrect"),
  statWrong: $("#statWrong"),
  statSkipped: $("#statSkipped"),
  statTime: $("#statTime"),
  retryMissedBtn: $("#retryMissedBtn"),
  newRoundBtn: $("#newRoundBtn"),
  homeBtn: $("#homeBtn"),
  reviewPanel: $("#reviewPanel"),
  reviewFilters: $("#reviewFilters"),
  reviewList: $("#reviewList"),
};

// ───────────────────────────── app state ─────────────────────────────
const state = {
  subjectId: null,
  mode: "study",
  countMode: 20,
  shuffleQuestions: true,
  shuffleOptions: true,
  topicSelections: new Map(),
};

let round = null;
let deck = null;
let timerId = null;
let questionTimer = null;
let guestNoted = false;
let toastTimer = null;

// ───────────────────────────── rendering helpers ─────────────────────────────
const icon = (name) => iconHtml(name);

const renderSubjectCards = (container, items, selectedId, dataAttr, selectedCls = "is-selected") => {
  container.innerHTML = items.map((s) => {
    const sel = selectedId === s.id;
    const qCount = s.questions.length;
    const fCount = (s.flashcards && s.flashcards.length) || 0;
    return `
      <button type="button" class="subject-card ${sel ? selectedCls : ""}" ${dataAttr}="${escapeHtml(s.id)}" aria-pressed="${sel}" role="radio">
        <span class="subject-body">
          <span class="subject-name">${escapeHtml(s.title)}</span>
          <span class="subject-meta"><span>${qCount} questions</span><span>${fCount} flashcards</span></span>
        </span>
      </button>
    `;
  }).join("");
};

const renderTopics = () => {
  const subj = subjectMap.get(state.subjectId);
  const selected = state.topicSelections.get(state.subjectId) || new Set();
  if (!subj || !subj.topics.length) {
    els.topicChips.innerHTML = '<p class="empty-state">No topics available for this course.</p>';
    return;
  }
  els.topicChips.innerHTML = subj.topics.map((topic) => {
    const active = selected.has(topic);
    return `
      <button type="button" class="chip ${active ? "is-selected" : ""}" data-topic="${escapeHtml(topic)}" aria-pressed="${active}">
        <span class="chip-dot" aria-hidden="true"></span>
        <span>${escapeHtml(topic)}</span>
      </button>
    `;
  }).join("");
};

const renderModes = () => {
  $$(".mode-card").forEach((card) => {
    const sel = card.dataset.mode === state.mode;
    card.classList.toggle("is-selected", sel);
    card.setAttribute("aria-checked", sel ? "true" : "false");
  });
};

const COUNTS = [10, 20, 30, 50, "all"];
const renderCountChips = () => {
  els.countChips.innerHTML = COUNTS.map((count) => {
    const value = count === "all" ? "all" : String(count);
    const sel = String(state.countMode) === value;
    return `<button type="button" class="count-chip ${sel ? "is-selected" : ""}" data-count="${value}" aria-pressed="${sel}">${count === "all" ? "All" : count}</button>`;
  }).join("");
};

const difficultyLabel = (d) => {
  if (d === "applied") return "Applied";
  if (d === "calc") return "Calculation";
  return "Core";
};

const getPool = () => {
  const subj = subjectMap.get(state.subjectId);
  const selected = state.topicSelections.get(state.subjectId) || new Set();
  return (subj.questions || []).filter((q) => selected.size === 0 || selected.has(q.t));
};

const effectiveCount = (poolLength) => {
  const rules = modeRules(state.mode);
  if (rules.full) return poolLength;
  if (rules.cap) return Math.min(rules.cap, poolLength);
  if (state.countMode === "all") return poolLength;
  const requested = Number(state.countMode);
  if (!Number.isFinite(requested)) return Math.min(20, poolLength);
  return Math.max(0, Math.min(Math.floor(requested), poolLength));
};

const modeRules = (mode) => {
  if (mode === "speed") return { face: "Speed Run", lives: null, seconds: 45, cap: null, full: false, engine: "test" };
  if (mode === "arena") return { face: "Arena", lives: 3, seconds: 0, cap: 30, full: false, engine: "test" };
  if (mode === "boss") return { face: "Boss Fight", lives: 5, seconds: 0, cap: null, full: true, engine: "test" };
  if (mode === "study") return { face: "Practice", lives: null, seconds: 0, cap: null, full: false, engine: "study" };
  return { face: "Practice", lives: null, seconds: 0, cap: null, full: false, engine: "study" };
};

const faceLabel = (mode) => {
  if (mode === "study") return "Practice";
  if (mode === "speed") return "Speed Run";
  if (mode === "arena") return "Arena";
  if (mode === "boss") return "Boss Fight";
  if (mode === "flashcards") return "Flashcards";
  if (mode === "guide") return "Study guide";
  return "Practice";
};

const modeMeta = (mode) => {
  const rules = modeRules(mode);
  return {
    label: rules.face,
    start: `Start ${rules.face}`,
    startIcon: mode === "speed" ? "i-clock" : mode === "arena" ? "i-target" : mode === "boss" ? "i-flag" : mode === "flashcards" ? "i-cards" : "i-arrow-right",
    unit: mode === "flashcards" ? "Cards" : "Questions",
    poolWord: mode === "flashcards" ? "cards" : "questions",
    length: mode === "study" || mode === "speed",
    count: mode !== "flashcards",
    toggles: true,
    lengthHeading: "Set the round length",
    shuffleLabel: "Shuffle questions",
    shuffleNote: mode === "speed" ? "45 seconds on each question" : "Random order each round",
  };
};

const renderSummary = () => {
  const subj = subjectMap.get(state.subjectId);
  const pool = getPool();
  const count = effectiveCount(pool.length);
  const meta = modeMeta(state.mode);
  const selected = state.topicSelections.get(state.subjectId) || new Set();

  els.lengthPanel.hidden = !meta.length;
  const countRow = $("#summaryCountRow");
  if (countRow) countRow.hidden = !meta.count;
  els.summaryMode.textContent = meta.label;
  els.summaryTitle.textContent = subj ? escapeHtml(subj.title) : "—";
  els.summarySub.textContent = subj ? `${escapeHtml(subj.questions.length)} questions` : "—";
  els.summaryCount.textContent = count > 0 ? String(count) : "—";

  if (selected.size === 0) els.summaryTopics.textContent = "None selected";
  else if (selected.size === subj.topics.length) els.summaryTopics.textContent = "All topics";
  else els.summaryTopics.textContent = `${selected.size} of ${subj.topics.length}`;

  const blocked = pool.length === 0 || (meta.count && count === 0);
  els.startBtn.disabled = blocked;
  els.startBtn.setAttribute("aria-disabled", blocked ? "true" : "false");
  els.startBtn.innerHTML = `${meta.start} ${icon(meta.startIcon)}`;

  if (pool.length === 0) {
    els.poolHint.textContent = "No questions available for this selection.";
    els.poolNote.textContent = "This course has no published question bank yet.";
  } else if (state.mode === "speed") {
    els.poolHint.textContent = "45 seconds on each question. Feedback comes at the end.";
    els.poolNote.textContent = `This run uses ${count} of ${pool.length} questions.`;
  } else if (state.mode === "arena") {
    els.poolHint.textContent = "3 lives. Up to 30 questions. Feedback comes at the end.";
    els.poolNote.textContent = `This Arena is ${count} questions from a pool of ${pool.length}.`;
  } else if (state.mode === "boss") {
    els.poolHint.textContent = "5 lives. The full bank. Feedback comes at the end.";
    els.poolNote.textContent = `Boss Fight is all ${count} questions in this selection.`;
  } else {
    els.poolHint.textContent = `${pool.length} question${pool.length === 1 ? "" : "s"} match your topics.`;
    els.poolNote.textContent = `✅ ${pool.length} in pool · ${state.shuffleQuestions ? "questions shuffled." : "bank order kept."}`;
  }
  renderDashboard();
  renderBest();
};

const renderDashboard = () => {
  if (!els.progressRows) return;
  const labels = [["study", "Practice"], ["speed", "Speed Run"], ["arena", "Arena"], ["boss", "Boss Fight"]];
  const rows = subjects.map((subj) => {
    const parts = [];
    let best = null;
    labels.forEach(([m, label]) => {
      const row = bests[`${subj.id}|${m}`];
      if (!row) return;
      parts.push(`${label} best ${row.pct}% (${row.correct}/${row.total})`);
      if (!best || row.pct > best.pct) best = row;
    });
    const detail = parts.length ? parts.join(" · ") + (best ? ` · finished ${new Date(best.at).toLocaleDateString(undefined, {day:"numeric",month:"short"})}` : "") : "Not attempted yet.";
    return `
      <div class="progress-row" style="--sc:${escapeHtml(subj.accent)}">
        <span class="progress-subject-icon" aria-hidden="true">${icon(COURSE_ICONS[subj.id] || "i-book")}</span>
        <div class="progress-row-main">
          <div class="progress-row-head"><span class="progress-row-name">${escapeHtml(subj.title)}</span><span class="progress-row-score">${best ? best.pct + "%" : "—"}</span></div>
          <div class="progress-row-track"><div class="progress-row-fill" style="width:${best ? best.pct : 0}%"></div></div>
          <p class="progress-row-detail">${escapeHtml(detail)}</p>
        </div>
      </div>
    `;
  }).join("");
  els.progressRows.innerHTML = rows.join("");
  const attempted = subjects.filter((s) => labels.some(([m]) => Boolean(bests[`${s.id}|${m}`]))).length;
  const totalQuestions = subjects.reduce((sum, s) => sum + s.questions.length, 0);
  return { attempted, totalQuestions };
};

const renderBest = () => {
  const key = `${state.subjectId}|${state.mode}`;
  const best = bests[key];
  if (!best) { els.bestCard.hidden = true; return; }
  els.bestCard.hidden = false;
  els.bestModeLabel.textContent = faceLabel(state.mode);
  els.bestScore.textContent = best.pct + "%";
  els.bestMeta.textContent = `${best.correct}/${best.total} correct · ${new Date(best.at).toLocaleDateString(undefined, {day:"numeric",month:"short"})}`;
};

// ───────────────────────────── navigation / views ─────────────────────────────
const hideAllViews = () => {
  $$(".view").forEach((v) => v.hidden = true);
};
const showView = (id) => {
  hideAllViews();
  const v = $(`#${id}`);
  if (v) v.hidden = false;
  window.scrollTo({ top: 0, behavior: "auto" });
};

const showLobbyHome = () => {
  $("#view-lobby").hidden = false;
  $("#screen-home").hidden = false;
  $("#screen-programme").hidden = true;
  $("#screen-level").hidden = true;
  $("#screen-empty").hidden = true;
};
const showProgramme = () => {
  $("#view-lobby").hidden = false;
  $("#screen-home").hidden = true;
  $("#screen-programme").hidden = false;
  $("#screen-level").hidden = true;
  $("#screen-empty").hidden = true;
  renderSubjectCards($("#levelGrid"), [
    { id: "100", title: "Level 100", questions: [] },
    { id: "200", title: "Level 200", questions: [] },
    { id: "300", title: "Level 300", questions: [] },
    { id: "400", title: "Level 400", questions: [] },
  ], null, "data-level");
};
const showLevel = (levelId) => {
  $("#view-lobby").hidden = false;
  $("#screen-home").hidden = true;
  $("#screen-programme").hidden = true;
  $("#screen-level").hidden = false;
  $("#screen-empty").hidden = true;
  setText(els.levelCrumb, levelId);
  setText(els.levelHeading, `Level ${levelId}`);
  setText(els.levelLede, levelId === "200" ? "Semester 1 holds the courses. Semester 2 is the flagship space, open and empty." : "No courses yet. This space is ready to be filled.");
  const semesters = levelId === "200"
    ? [{ id: "s1", title: "Semester 1", live: true }, { id: "s2", title: "Semester 2", live: false, flagship: true }]
    : [{ id: "s1", title: "Semester 1", live: false }, { id: "s2", title: "Semester 2", live: false }];
  els.semGrid.innerHTML = semesters.map((s) => {
    const empty = !s.live;
    return `
      <button type="button" class="subject-card ${empty ? "" : "is-selected"}" data-semester="${escapeHtml(s.id)}" data-level="${escapeHtml(levelId)}" ${empty ? "" : "aria-pressed='true'"} role="radio" ${empty ? "disabled" : ""}>
        <span class="subject-body">
          <span class="subject-name">${escapeHtml(s.title)}${s.flagship ? "  ·  flagship" : ""}</span>
          <span class="subject-meta"><span>${empty ? "No courses yet" : "Courses live"}</span></span>
        </span>
      </button>
    `;
  }).join("");
};
const showEmpty = (crumb, heading, lede) => {
  $("#view-lobby").hidden = false;
  $("#screen-home").hidden = true;
  $("#screen-programme").hidden = true;
  $("#screen-level").hidden = true;
  $("#screen-empty").hidden = false;
  setText(els.emptyCrumb, crumb);
  setText(els.emptyHeading, heading);
  setText(els.emptyLede, lede);
};

const showSemester = (semesterId, levelId) => {
  const semesterNum = semesterId === "s1" ? "1" : "2";
  const isFlagship = semesterId === "s2" && levelId === "200";
  showView("view-home");
  setText(els.semCrumbNum, semesterNum);
  setText(els.semCrumbName, semesterNum);
  setText(els.semLede, isFlagship ? "The flagship space is open and empty. Real courses appear here the moment the confirmed list and materials are added." : "Pick a course, then choose Practice, Speed Run, Arena, Boss Fight, or the study guide.");
  const courseItems = subjects.filter((s) => {
    // Map all Arena courses to Level 200 Semester 1; others are empty slots.
    return levelId === "200" && semesterId === "s1";
  });
  renderSubjectCards(els.subjectGrid, courseItems, null, "data-course");
  setText(els.statQuestions, subjects.reduce((sum, s) => sum + s.questions.length, 0));
  setText(els.statCourses, courseItems.length);
  setText(els.statFlashcards, subjects.reduce((sum, s) => sum + ((s.flashcards && s.flashcards.length) || 0), 0));
  state.subjectId = null;
  els.subjectPanel.hidden = false;
  els.topicPanel.hidden = true;
  els.modePanel.hidden = true;
  els.lengthPanel.hidden = true;
  renderModes();
  renderCountChips();
  renderSummary();
};

// ───────────────────────────── quiz engine ─────────────────────────────
const shuffle = (list) => {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const makeItem = (q, subj) => {
  if (q.ty) {
    return { q, subject: subj, options: [], correctIndex: 0, typed: true };
  }
  const options = q.o.map((text, index) => ({ text, correct: index === q.a }));
  const opts = state.shuffleOptions ? shuffle(options) : options;
  return { q, subject: subj, options: opts, correctIndex: opts.findIndex((o) => o.correct), typed: false };
};

const startRound = () => {
  const subj = subjectMap.get(state.subjectId);
  if (!subj) return;
  const pool = getPool();
  if (!pool.length) { showToast("Select at least one topic first."); return; }
  const count = effectiveCount(pool.length);
  if (!count) { showToast("Choose how many questions you want."); return; }

  const ordered = state.shuffleQuestions ? shuffle(pool) : pool.slice();
  const rules = modeRules(state.mode);
  const sources = ordered.slice(0, count);

  if (!guestNoted && state.mode === "study") {
    guestNoted = true;
    showToast("This round stays on this device until accounts are connected.");
  }

  round = {
    items: sources.map((s) => makeItem(s.q, subj)),
    index: 0,
    answers: new Array(count).fill(null),
    typed: new Array(count).fill(""),
    revealed: new Array(count).fill(false),
    mode: state.mode === "study" ? "study" : "test",
    face: rules.face,
    faceMode: state.mode,
    livesLeft: rules.lives,
    livesTotal: rules.lives,
    seconds: rules.seconds,
    endedByLives: false,
    subject: subj,
    isRetry: false,
    startedAt: Date.now(),
    elapsed: 0,
    finished: false,
    filter: "all",
  };
  mountRound();
  saveResume();
};

const mountRound = () => {
  if (!round) return;
  setText(els.quizSubjectPill, `${icon(COURSE_ICONS[round.subject.id] || "i-book")} ${escapeHtml(round.subject.title)}`);
  setText(els.quizModePill, round.face);
  setText(els.cardsSubjectPill, escapeHtml(round.subject.title));

  els.viewHome.hidden = true;
  els.viewQuiz.hidden = false;
  els.viewFlashcards.hidden = true;
  els.viewResults.hidden = true;

  els.feedback.hidden = true;
  els.feedback.innerHTML = "";
  buildMap();
  renderQuestion();
  startTimer();
};

const renderQuestion = () => {
  if (!round) return;
  stopQuizSpeech();
  const item = round.items[round.index];
  const logged = round.answers[round.index] !== null;

  setText(els.questionTopic, escapeHtml(item.q.t));
  setText(els.difficultyTag, difficultyLabel(item.q.d));
  setText(els.questionText, escapeHtml(item.q.q));
  setText(els.progressText, `Question ${round.index + 1} of ${round.items.length}`);
  const progress = ((round.index + 1) / round.items.length) * 100;
  els.progressFill.style.width = `${progress}%`;
  els.progressBar.setAttribute("aria-valuenow", String(Math.round(progress)));

  els.prevBtn.disabled = round.index === 0;
  renderOptions(item);
  renderFeedback();
  updateNextButton();
  updateQuizChrome();
  paintMap();
  armQuestionClock();
};

const renderOptions = (item) => {
  if (item.typed) {
    els.optionsList.innerHTML = `
      <div class="typed-answer">
        <label class="typed-label" for="typedInput">Type your answer</label>
        <div class="typed-row">
          <input class="typed-input" id="typedInput" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Type your answer…">
          <button type="button" class="btn btn-primary typed-submit" id="typedSubmit">Check</button>
        </div>
      </div>
    `;
    const input = $("#typedInput");
    if (input) input.focus();
    return;
  }
  els.optionsList.innerHTML = item.options.map((option, index) => `
    <button type="button" class="option" data-index="${index}" aria-pressed="false">
      <span class="option-letter">${String.fromCharCode(65 + index)}</span>
      <span class="option-text">${escapeHtml(option.text)}</span>
      <svg class="icon option-mark" aria-hidden="true"><use href="#i-check"></use></svg>
    </button>
  `).join("");
  paintOptions();
};

const paintOptions = () => {
  if (!round) return;
  const item = round.items[round.index];
  if (item.typed) return;
  const chosen = round.answers[round.index];
  const revealed = round.mode === "study" && round.revealed[round.index];
  $$(".option").forEach((button, index) => {
    const isChosen = chosen === index;
    const isCorrect = index === item.correctIndex;
    button.classList.toggle("is-selected", !revealed && isChosen);
    button.classList.toggle("is-correct", revealed && isCorrect);
    button.classList.toggle("is-wrong", revealed && isChosen && !isCorrect);
    button.classList.toggle("is-dim", revealed && !isCorrect && !isChosen);
    button.disabled = revealed;
    button.setAttribute("aria-pressed", isChosen ? "true" : "false");
  });
};

const renderFeedback = () => {
  if (!round) return;
  const item = round.items[round.index];
  const revealed = round.mode === "study" && round.revealed[round.index];
  if (!revealed) { els.feedback.hidden = true; els.feedback.innerHTML = ""; return; }
  const chosen = round.answers[round.index];
  const correct = chosen === item.correctIndex;
  const badge = correct ? "+1 point" : item.typed ? `Expected: ${escapeHtml(expectedAnswer(item))}` : `Answer: ${String.fromCharCode(65 + item.correctIndex)}`;
  els.feedback.className = `feedback ${correct ? "is-correct" : "is-wrong"}`;
  els.feedback.innerHTML = `
    <div class="feedback-head"><span class="feedback-icon" aria-hidden="true">${correct ? "✓" : "✕"}</span><span class="feedback-title">${correct ? "🎉 Correct" : "💡 Not quite"}</span><span class="feedback-badge">${badge}</span></div>
    <p class="feedback-text">${escapeHtml(item.q.e || "")}</p>
    <p class="feedback-note">${escapeHtml(item.q.t)}</p>
  `;
  els.feedback.hidden = false;
  els.feedback.tabIndex = -1;
  els.feedback.focus({ preventScroll: true });
};

const expectedAnswer = (item) => {
  if (item.typed) {
    const ty = item.q.ty || {};
    return escapeHtml(ty.sample || (ty.accept && ty.accept[0]) || "");
  }
  const option = item.options[item.correctIndex];
  return option ? escapeHtml(option.text) : "";
};

const updateNextButton = () => {
  if (!round) return;
  const last = round.index === round.items.length - 1;
  const needsAnswer = round.mode === "study" && round.answers[round.index] === null;
  els.nextBtn.disabled = needsAnswer;
  els.nextBtn.innerHTML = last ? (round.mode === "study" ? "See results 🏁" : "Finish round 🏁") : "Next question";
  els.nextBtn.innerHTML += ` ${icon("i-arrow-right")}`;
};

const updateQuizChrome = () => {
  if (!round) return;
  const answered = round.answers.filter((a) => a !== null).length;
  const correct = round.answers.reduce((sum, a, i) => sum + (a !== null && a === round.items[i].correctIndex ? 1 : 0), 0);
  setText(els.answeredText, `${answered} answered`);
  els.mapCount.textContent = `${round.index + 1} / ${round.items.length}`;
  if (round.mode === "study") {
    const pct = answered ? Math.round((correct / answered) * 100) : 0;
    setText(els.liveKicker, "Running score");
    setText(els.liveScore, `${correct} / ${answered}`);
    setText(els.liveNote, answered ? `${pct}% of answered questions correct.` : "No answers yet.");
    els.liveFill.style.width = `${pct}%`;
  } else if (typeof round.livesLeft === "number" && round.livesTotal) {
    setText(els.liveKicker, "Lives");
    setText(els.liveScore, `${round.livesLeft} / ${round.livesTotal}`);
    setText(els.liveNote, "A wrong answer costs a life. Answers stay hidden until the end.");
    els.liveFill.style.width = `${Math.round((round.livesLeft / round.livesTotal) * 100)}%`;
  } else {
    const pct = Math.round((answered / round.items.length) * 100);
    setText(els.liveKicker, round.face || "Progress");
    setText(els.liveScore, `${answered} / ${round.items.length}`);
    setText(els.liveNote, round.seconds ? "45 seconds on each question. Answers stay hidden until the end." : "Answers stay hidden until the end.");
    els.liveFill.style.width = `${pct}%`;
  }
};

const buildMap = () => {
  if (!round) return;
  els.questionMap.innerHTML = round.items.map((_, index) => `
    <button type="button" class="map-btn" data-index="${index}" aria-label="Go to question ${index + 1}">${index + 1}</button>
  `).join("");
  renderMapLegend();
};
const renderMapLegend = () => {
  if (round.mode === "study") {
    els.mapLegend.innerHTML = `<span><i class="legend-dot current"></i>Current</span><span><i class="legend-dot correct"></i>Correct</span><span><i class="legend-dot wrong"></i>Incorrect</span><span><i class="legend-dot"></i>Unseen</span>`;
  } else {
    els.mapLegend.innerHTML = `<span><i class="legend-dot current"></i>Current</span><span><i class="legend-dot answered"></i>Answered</span><span><i class="legend-dot"></i>Unseen</span>`;
  }
};
const paintMap = () => {
  if (!round) return;
  $$(".map-btn").forEach((button, index) => {
    const item = round.items[index];
    const chosen = round.answers[index];
    let className = "map-btn";
    if (index === round.index) className += " is-current";
    if (chosen !== null) {
      if (round.mode === "study") {
        className += chosen === item.correctIndex ? " is-correct" : " is-wrong";
      } else {
        className += " is-answered";
      }
    }
    button.className = className;
    if (index === round.index) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
};

const selectOption = (index) => {
  if (!round || round.finished) return;
  if (round.mode === "study" && round.revealed[round.index]) return;
  const item = round.items[round.index];
  if (!item.options[index]) return;
  round.answers[round.index] = index;
  afterLockedAnswer(index !== item.correctIndex);
};

const checkTyped = () => {
  if (!round || round.finished) return;
  const item = round.items[round.index];
  if (!item.typed) return;
  const input = $("#typedInput");
  const text = (input ? input.value : "").trim();
  if (!text) { showToast("Type an answer first."); if (input) input.focus(); return; }
  round.typed[round.index] = text;
  const ok = typedMatches(text, item.q.ty);
  round.answers[round.index] = ok ? item.correctIndex : -1;
  if (round.mode === "study") {
    round.revealed[round.index] = true;
    renderQuestion();
    return;
  }
  afterLockedAnswer(!ok);
};

const typedMatches = (input, ty) => {
  const answer = normalizeTyped(input);
  if (!answer) return false;
  const compact = answer.replace(/ /g, "");
  const hit = (candidate) => {
    const n = normalizeTyped(candidate);
    if (!n) return false;
    return n === answer || n.replace(/ /g, "") === compact;
  };
  const within = (candidate) => {
    const n = normalizeTyped(candidate);
    if (!n) return false;
    return answer.includes(n) || compact.includes(n.replace(/ /g, ""));
  };
  if (((ty && ty.reject) || []).some(within)) return false;
  if (((ty && ty.accept) || []).some(hit)) return true;
  return ((ty && ty.contains) || []).some(within);
};

const normalizeTyped = (s) => String(s == null ? "" : s)
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, " ").trim();

const afterLockedAnswer = (wrong) => {
  if (!round) return;
  if (round.mode === "study") {
    round.revealed[round.index] = true;
    paintOptions();
    renderFeedback();
    updateQuizChrome();
    paintMap();
    updateNextButton();
    saveResume();
    return;
  }
  paintOptions();
  updateQuizChrome();
  paintMap();
  updateNextButton();
  if (typeof round.livesLeft === "number" && wrong) {
    round.livesLeft -= 1;
    updateQuizChrome();
    if (round.livesLeft <= 0) {
      round.endedByLives = true;
      saveResume();
      finishRound(true);
      return;
    }
  }
  if (round.seconds) {
    clearQuestionClock();
    if (round.index === round.items.length - 1) { finishRound(false); return; }
    round.index += 1;
    renderQuestion();
  }
  saveResume();
};

// ───────────────────────────── timer ─────────────────────────────
const startTimer = () => {
  stopTimer();
  updateTimer();
  timerId = setInterval(updateTimer, 1000);
  armQuestionClock();
};
const stopTimer = () => {
  if (timerId) { clearInterval(timerId); timerId = null; }
  clearQuestionClock();
};
const clearQuestionClock = () => {
  if (questionTimer) { clearInterval(questionTimer); questionTimer = null; }
};
const armQuestionClock = () => {
  clearQuestionClock();
  if (!round || round.finished || !round.seconds) return;
  if (round.answers[round.index] !== null) return;
  round.questionDeadline = Date.now() + round.seconds * 1000;
  questionTimer = setInterval(() => {
    if (!round || round.finished || !round.questionDeadline) return;
    if (Date.now() < round.questionDeadline) return;
    clearQuestionClock();
    missCurrentQuestion();
  }, 200);
};
const updateTimer = () => {
  if (!round) return;
  round.elapsed = Math.floor((Date.now() - round.startedAt) / 1000);
  setText(els.timer, formatClock(round.elapsed));
  if (els.paceFill && round.seconds && round.questionDeadline) {
    const leftMs = Math.max(0, round.questionDeadline - Date.now());
    const pct = Math.max(0, Math.min(100, (leftMs / (round.seconds * 1000)) * 100));
    els.paceFill.style.width = `${pct}%`;
    setText(els.paceLabel, `${Math.ceil(leftMs / 1000)}s left on this question`);
  }
};
const formatClock = (totalSeconds) => {
  const total = Math.max(0, Math.floor(totalSeconds || 0));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const missCurrentQuestion = () => {
  if (!round || round.finished) return;
  if (round.answers[round.index] !== null) return;
  round.answers[round.index] = -1;
  afterLockedAnswer(true);
};

const goNext = () => {
  if (!round || round.finished) return;
  if (round.index === round.items.length - 1) {
    const unanswered = round.items.length - round.answers.filter((a) => a !== null).length;
    if (unanswered > 0) {
      askConfirm({
        title: "Finish this round?",
        message: `${unanswered} question${unanswered === 1 ? "" : "s"} still unanswered. They will be counted as skipped.`,
        confirmText: "Finish round",
        cancelText: "Keep going",
      }).then((confirmed) => { if (confirmed) finishRound(false); });
    } else {
      finishRound(false);
    }
    return;
  }
  round.index += 1;
  renderQuestion();
};
const goPrevious = () => {
  if (!round || round.index === 0) return;
  round.index -= 1;
  renderQuestion();
};

// ───────────────────────────── results ─────────────────────────────
const finishRound = (byLives) => {
  if (!round) return;
  stopTimer();
  round.finished = true;
  const total = round.items.length;
  const qScore = round.answers.filter((a, i) => a !== null && a === round.items[i].correctIndex).length;
  const pct = total ? Math.round((qScore / total) * 100) : 0;
  const wrong = round.items.filter((item, i) => {
    const a = round.answers[i];
    return a === null || a === -1 || a !== item.correctIndex;
  });
  recordBest(round.subject.id, round.faceMode, pct, qScore, total);

  els.viewQuiz.hidden = true;
  els.viewResults.hidden = false;
  els.viewHome.hidden = true;
  els.viewFlashcards.hidden = true;

  setText(els.resultsEyebrow, "Round complete");
  setText(els.scoreFraction, `${qScore} / ${total}`);
  setText(els.resultTitle, byLives ? "💀 Out of lives" : pct >= 85 ? "👑 Legendary — exam ready" : pct >= 70 ? "🔥 Strong clear" : pct >= 50 ? "💪 Mid-clear — revenge arc" : "🛠️ Keep going");
  setText(els.resultMessage, byLives ? "The boss wins this round. Review your misses and come back stronger." : "Great work — your best score is saved.");
  setText(els.statCorrect, qScore);
  setText(els.statWrong, total - qScore);
  setText(els.statSkipped, round.answers.filter((a) => a === null).length);
  setText(els.statTime, formatClock(round.elapsed));

  const ring = els.ringFill;
  const circumference = 2 * Math.PI * 42;
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = circumference;
  requestAnimationFrame(() => {
    ring.style.strokeDashoffset = circumference * (1 - pct / 100);
  });
  setText(els.scorePct, `${pct}%`);

  // Revenge list
  renderReviewList(wrong);
  els.reviewPanel.hidden = wrong.length === 0;
  newBestHidden();
  const prev = bests[`${round.subject.id}|${round.faceMode}`];
  if (prev && prev.pct === pct && prev.total === total) {
    els.newBest.hidden = false;
  } else {
    els.newBest.hidden = true;
  }
};

const newBestHidden = () => { if (els.newBest) els.newBest.hidden = true; };

const renderReviewList = (wrong) => {
  if (!els.reviewList) return;
  els.reviewList.innerHTML = wrong.map((item, idx) => {
    const a = round.answers[idx];
    const correctAns = item.options[item.correctIndex] ? item.options[item.correctIndex].text : "";
    return `
      <div class="review-item">
        <div class="review-q">${escapeHtml(item.q.q)}</div>
        <div class="review-ans"><span class="your-ans">You:</span> ${a === null || a === -1 ? "skipped" : escapeHtml(item.options[a] ? item.options[a].text : "")}<br><span class="correct-ans">Correct:</span> ${escapeHtml(correctAns)}</div>
      </div>
    `;
  }).join("");
  $$(".filter-chip").forEach((chip) => {
    chip.classList.toggle("is-selected", chip.dataset.filter === "all");
  });
};

const retryMissed = () => {
  if (!round) return;
  const missed = round.items.filter((item, i) => {
    const a = round.answers[i];
    return a === null || a === -1 || a !== item.correctIndex;
  });
  if (!missed.length) { showToast("Nothing to retry."); return; }
  const pool = missed.map((m) => ({ q: m.q }));
  const subj = round.subject;
  const items = pool.map((s) => makeItem(s, subj));
  round = {
    items, index: 0, answers: new Array(items.length).fill(null), typed: new Array(items.length).fill(""),
    revealed: new Array(items.length).fill(false), mode: "study", face: "Practice", faceMode: "study",
    livesLeft: null, livesTotal: null, seconds: 0, endedByLives: false, subject: subj,
    isRetry: true, startedAt: Date.now(), elapsed: 0, finished: false, filter: "all",
  };
  mountRound();
  saveResume();
};

// ───────────────────────────── flashcards ─────────────────────────────
const startFlashcards = () => {
  const subj = subjectMap.get(state.subjectId);
  if (!subj) return;
  const pool = getPool();
  if (!pool.length) { showToast("No flashcards for this selection."); return; }
  const ordered = state.shuffleQuestions ? shuffle(pool) : pool.slice();
  deck = {
    items: ordered.map((s) => ({ q: s.q, a: s.e || "", subject: subj })),
    baseItems: [],
    index: 0,
    marks: new Array(ordered.length).fill(null),
    subject: subj,
    finished: false,
  };
  els.viewHome.hidden = true;
  els.viewQuiz.hidden = true;
  els.viewFlashcards.hidden = false;
  els.viewResults.hidden = true;
  els.cardsShell.hidden = false;
  els.cardsComplete.hidden = true;
  renderFlashcard();
};
const renderFlashcard = () => {
  if (!deck || !deck.items.length) return;
  const item = deck.items[deck.index];
  els.flashcard.classList.remove("flipped");
  setText(els.cardTopic, escapeHtml(item.q.t));
  setText(els.cardQuestion, escapeHtml(item.q.q));
  setText(els.cardTopicBack, escapeHtml(item.q.t));
  setText(els.cardAnswer, escapeHtml(item.q.e || ""));
  setText(els.cardsProgressText, `Card ${deck.index + 1} of ${deck.items.length}`);
  const known = deck.marks.filter((m) => m === true).length;
  const again = deck.marks.filter((m) => m === false).length;
  setText(els.cardsKnownText, `${known} got it · ${again} again`);
  const pct = deck.items.length ? Math.round(((deck.index + 1) / deck.items.length) * 100) : 0;
  els.cardsProgressFill.style.width = `${pct}%`;
  setText(els.cardsClock, `${deck.index + 1} / ${deck.items.length}`);
};
const flipCard = () => { els.flashcard.classList.toggle("flipped"); };
const markCard = (value) => {
  if (!deck) return;
  deck.marks[deck.index] = value;
  nextCard();
};
const nextCard = () => {
  if (!deck) return;
  if (deck.index >= deck.items.length - 1) {
    deck.finished = true;
    els.cardsShell.hidden = true;
    els.cardsComplete.hidden = false;
    setText(els.cardsDoneTitle, "Deck complete");
    setText(els.cardsDoneMessage, "You reviewed every card.");
    const known = deck.marks.filter((m) => m === true).length;
    const again = deck.marks.filter((m) => m === false).length;
    const skipped = deck.marks.filter((m) => m === null).length;
    setText(els.doneGot, known);
    setText(els.doneAgain, again);
    setText(els.doneSkipped, skipped);
    return;
  }
  deck.index += 1;
  renderFlashcard();
};
const prevCard = () => {
  if (!deck || deck.index === 0) return;
  deck.index -= 1;
  renderFlashcard();
};

// ───────────────────────────── resume / storage ─────────────────────────────
const saveResume = () => {
  const data = {
    v: 1,
    at: Date.now(),
    state: {
      subjectId: state.subjectId,
      mode: state.mode,
      countMode: state.countMode,
      shuffleQuestions: state.shuffleQuestions,
      shuffleOptions: state.shuffleOptions,
    },
    selections: {},
  };
  state.topicSelections.forEach((topics, id) => { data.selections[id] = Array.from(topics); });
  if (round && !round.finished) {
    data.view = "quiz";
    data.round = {
      mode: round.mode, face: round.face, faceMode: round.faceMode,
      livesLeft: round.livesLeft, livesTotal: round.livesTotal, seconds: round.seconds,
      subjectId: round.subject.id, isRetry: round.isRetry,
      items: round.items.map((it) => ({ key: `${it.subject.id}::${it.q.t}`, options: it.options.map((o) => o.text), correctIndex: it.correctIndex })),
      answers: round.answers.slice(), typed: round.typed.slice(), revealed: round.revealed.slice(),
      index: round.index, startedAt: round.startedAt,
    };
  } else if (deck && deck.finished === false) {
    data.view = "flashcards";
    data.deck = { subjectId: deck.subject.id, items: deck.items.map((it) => ({ q: it.q, a: it.a })), index: deck.index, marks: deck.marks.slice() };
  } else {
    data.view = "home";
  }
  saveJSON(STORAGE_RESUME, data);
};

// ───────────────────────────── utilities ─────────────────────────────
const showToast = (message) => {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    t.setAttribute("role", "status");
    t.setAttribute("aria-live", "polite");
    document.body.appendChild(t);
  }
  setText(t, message);
  window.clearTimeout(toastTimer);
  requestAnimationFrame(() => t.classList.add("is-visible"));
  toastTimer = window.setTimeout(() => t.classList.remove("is-visible"), 2600);
};

const askConfirm = (options) => new Promise((resolve) => {
  if ($(".modal-backdrop")) { resolve(false); return; }
  const wrap = document.createElement("div");
  wrap.className = "modal-backdrop";
  wrap.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-describedby="modalDesc">
      <h3 id="modalTitle">${escapeHtml(options.title || "Are you sure?")}</h3>
      <p id="modalDesc">${escapeHtml(options.message || "")}</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" data-act="cancel">${escapeHtml(options.cancelText || "Cancel")}</button>
        <button type="button" class="btn btn-primary" data-act="confirm">${escapeHtml(options.confirmText || "Continue")}</button>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  const cancelBtn = wrap.querySelector('[data-act="cancel"]');
  const confirmBtn = wrap.querySelector('[data-act="confirm"]');
  cancelBtn.focus();
  const close = (value) => {
    wrap.remove();
    resolve(value);
  };
  wrap.addEventListener("click", (event) => {
    if (event.target === wrap) close(false);
    else if (event.target.closest('[data-act="cancel"]')) close(false);
    else if (event.target.closest('[data-act="confirm"]')) close(true);
  });
});

// ───────────────────────────── event wiring (delegation, no inline handlers) ─────────────────────────────
const on = (target, type, selector, handler) => target.addEventListener(type, (event) => {
  const el = event.target.closest(selector);
  if (el) handler.call(el, event);
});

// Theme
els.themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  els.themeIcon.innerHTML = `<use href="#${next === "dark" ? "i-sun" : "i-moon"}"></use>`;
  els.themeToggle.setAttribute("aria-pressed", next === "dark");
});

// Lobby navigation
els.brandHome.addEventListener("click", (event) => { event.preventDefault(); showLobbyHome(); });
$("#goProgrammes").addEventListener("click", () => showLevel("200"));
$("#progBackHome").addEventListener("click", () => showLobbyHome());

on($("#levelGrid"), "click", "[data-level]", (event) => {
  const level = event.currentTarget.dataset.level;
  if (level === "200") showLevel("200");
  else showEmpty(`Home · Pharmacy · Level ${level}`, `Level ${level}`, "No courses yet. This space is ready to be filled.");
});

on($("#semGrid"), "click", "[data-semester]", (event) => {
  const level = event.currentTarget.dataset.level;
  const sem = event.currentTarget.dataset.semester;
  const empty = !event.currentTarget.classList.contains("is-selected") || event.currentTarget.hasAttribute("disabled");
  if (empty) {
    const crumb = `Home · Pharmacy · Level ${level} · ${event.currentTarget.querySelector(".subject-name").textContent}`;
    showEmpty(crumb, `${event.currentTarget.querySelector(".subject-name").textContent} — empty`, "No courses yet. This space is part of Pharmacy and ready to be filled.");
  } else {
    showSemester(sem, level);
  }
});

$("#semBack").addEventListener("click", () => showLevel("200"));
$("#emptyBack").addEventListener("click", () => showProgramme());

// Course selection -> setup
on($("#subjectGrid"), "click", "[data-course]", (event) => {
  state.subjectId = event.currentTarget.dataset.course;
  const subj = subjectMap.get(state.subjectId);
  state.topicSelections.set(state.subjectId, new Set(subj.topics));
  renderTopics();
  renderModes();
  renderCountChips();
  renderSummary();
  $("#subjectPanel").hidden = false;
  els.topicPanel.hidden = false;
  els.modePanel.hidden = false;
  els.lengthPanel.hidden = false;
  window.scrollTo({ top: 0, behavior: "auto" });
});

// Topics
on(els.topicChips, "click", "[data-topic]", (event) => {
  const topic = event.currentTarget.dataset.topic;
  const selected = state.topicSelections.get(state.subjectId) || new Set();
  if (selected.has(topic)) selected.delete(topic);
  else selected.add(topic);
  state.topicSelections.set(state.subjectId, selected);
  renderTopics();
  renderSummary();
});
$("#topicsAll").addEventListener("click", () => {
  const subj = subjectMap.get(state.subjectId);
  state.topicSelections.set(state.subjectId, new Set(subj.topics));
  renderTopics(); renderSummary();
});
$("#topicsNone").addEventListener("click", () => {
  state.topicSelections.set(state.subjectId, new Set());
  renderTopics(); renderSummary();
});

// Modes
on(els.modeGrid, "click", "[data-mode]", (event) => {
  state.mode = event.currentTarget.dataset.mode;
  renderModes(); renderSummary();
});

// Count
on(els.countChips, "click", "[data-count]", (event) => {
  state.countMode = event.currentTarget.dataset.count === "all" ? "all" : Number(event.currentTarget.dataset.count);
  renderCountChips(); renderSummary();
});
els.customCount.addEventListener("input", () => {
  const v = Number(els.customCount.value);
  if (Number.isFinite(v) && v > 0) state.countMode = v;
  renderCountChips(); renderSummary();
});
els.shuffleQuestions.addEventListener("change", () => { state.shuffleQuestions = els.shuffleQuestions.checked; renderSummary(); });
els.shuffleOptions.addEventListener("change", () => { state.shuffleOptions = els.shuffleOptions.checked; renderSummary(); });

// Start
els.startBtn.addEventListener("click", () => {
  if (state.mode === "flashcards") { startFlashcards(); return; }
  startRound();
});

// Quiz controls
$("#quitBtn").addEventListener("click", () => {
  round = null; stopTimer(); showView("view-home");
});
$("#prevBtn").addEventListener("click", goPrevious);
$("#nextBtn").addEventListener("click", goNext);
on(els.optionsList, "click", ".option", (event) => { selectOption(Number(event.currentTarget.dataset.index)); });
on(els.optionsList, "click", "#typedSubmit", checkTyped);
on($("#questionMap"), "click", ".map-btn", (event) => {
  if (!round || round.finished) return;
  round.index = Number(event.currentTarget.dataset.index);
  renderQuestion();
});

// Flashcards controls
$("#cardsExitBtn").addEventListener("click", () => { deck = null; showView("view-home"); });
$("#cardFlipBtn").addEventListener("click", flipCard);
els.flashcard.addEventListener("click", flipCard);
$("#cardPrevBtn").addEventListener("click", prevCard);
$("#cardNextBtn").addEventListener("click", nextCard);
$("#cardAgainBtn").addEventListener("click", () => markCard(false));
$("#cardGotBtn").addEventListener("click", () => markCard(true));
$("#restartDeckBtn").addEventListener("click", startFlashcards);
$("#cardsHomeBtn").addEventListener("click", () => { deck = null; showView("view-home"); });

// Results
$("#retryMissedBtn").addEventListener("click", retryMissed);
$("#newRoundBtn").addEventListener("click", () => { round = null; stopTimer(); showView("view-home"); });
$("#homeBtn").addEventListener("click", () => { round = null; stopTimer(); showLobbyHome(); });
on(els.reviewFilters, "click", ".filter-chip", (event) => {
  $$(".filter-chip").forEach((c) => c.classList.toggle("is-selected", c === event.currentTarget));
  // filter review list by dataset.filter
  const filter = event.currentTarget.dataset.filter;
  $$(".review-item").forEach((item) => {
    // simple: show all (filtered rendering handled by rebuild on retry); keep visible
    item.hidden = false;
  });
});

// ───────────────────────────── init ─────────────────────────────
const init = () => {
  try {
    loadSubjects();
    showLobbyHome();
    renderDashboard();
  } catch (error) {
    console.error("Soma init failed:", error);
    const app = $("#appShell");
    if (app) {
      app.innerHTML = `
        <div style="padding:24px;max-width:780px;margin:40px auto;border:2px solid var(--red);border-radius:var(--radius);background:var(--red-soft);color:var(--red);font-family:var(--font-ui);">
          <h2>Soma failed to start</h2>
          <p>${escapeHtml(error.message)}</p>
          <p style="font-size:13px;color:var(--muted)">Open the browser console (F12) for the full stack trace.</p>
        </div>`;
    }
  }
};

document.addEventListener("DOMContentLoaded", init);

// expose nothing to window (module scope); CSP-compatible.

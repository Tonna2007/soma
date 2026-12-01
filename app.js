/* ============================================================
   Soma — Pharmacy practice
   Vanilla JS, no build step. Course codes stay in the data
   so study-guide keys keep working. They are not shown.
   ============================================================ */

(function () {
  "use strict";

  const LETTERS = ["A", "B", "C", "D", "E", "F"];
  const COUNTS = [10, 20, 30, 50, "all"];
  const BEST_KEY = "kaaf.ia.bests.v1";
  const THEME_KEY = "kaaf.ia.theme";
  const RESUME_KEY = "kaaf.ia.resume.v1";
  const SUBJECT_EMOJI = {
    all: "🎲",
    ksp201: "⚗️",
    ksp203: "🌿",
    ksp205: "🧬",
    ksp208: "🦠",
    ksp209: "🫀",
    kaf103: "🗼"
  };
  const SUBJECT_ICON = {
    all: "i-layers",
    ksp201: "i-flask",
    ksp203: "i-leaf",
    ksp205: "i-dna",
    ksp208: "i-microscope",
    ksp209: "i-pulse",
    kaf103: "i-globe"
  };
  const VOICE_KEY = "kaaf.exam.voice.v1";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scrollBehavior = () => (reducedMotion.matches ? "auto" : "smooth");

  const rawSubjects = Array.isArray(window.SUBJECTS) ? window.SUBJECTS : [];
  rawSubjects.forEach((subject) => {
    subject.lecturer = "";
  });
  const subjectCount = rawSubjects.length;

  const unionTopics = [];
  const seenTopics = new Set();
  rawSubjects.forEach((subject) => {
    (subject.topics || []).forEach((topic) => {
      if (!seenTopics.has(topic)) {
        seenTopics.add(topic);
        unionTopics.push(topic);
      }
    });
  });

  const totalQuestions = rawSubjects.reduce(
    (sum, subject) => sum + (subject.questions || []).length,
    0
  );

  const NUMBER_WORDS = {
    1: "one",
    2: "two",
    3: "three",
    4: "four",
    5: "five",
    6: "six",
    7: "seven",
    8: "eight"
  };

  const mixedSubject = {
    id: "all",
    code: "MIXED PAPER",
    title: subjectCount === 1
      ? "The only subject"
      : "All " + (NUMBER_WORDS[subjectCount] || subjectCount) + " subjects",
    lecturer: "",
    accent: "#8a6b3a",
    topics: unionTopics,
    questions: []
  };

  const subjectList = [mixedSubject].concat(rawSubjects);
  const subjectMap = new Map(subjectList.map((subject) => [subject.id, subject]));

  const entries = [];
  const questionKeyMap = new WeakMap();
  rawSubjects.forEach((subject) => {
    (subject.questions || []).forEach((question, index) => {
      const key = subject.id + "::" + index;
      questionKeyMap.set(question, key);
      entries.push({ q: question, subject, key });
    });
  });
  const entryByKey = new Map(entries.map((entry) => [entry.key, entry]));

  const topicCounts = new Map();
  subjectList.forEach((subject) => {
    const counts = new Map();
    entries.forEach((entry) => {
      if (subject.id !== "all" && entry.subject.id !== subject.id) return;
      const topic = entry.q.t;
      counts.set(topic, (counts.get(topic) || 0) + 1);
    });
    topicCounts.set(subject.id, counts);
  });

  const topicSelections = new Map();
  subjectList.forEach((subject) => {
    topicSelections.set(subject.id, new Set(subject.topics));
  });

  const guideMap = new Map(Object.entries(window.GUIDES || {}));
  const guideNoteMap = new Map(Object.entries(window.GUIDE_NOTES || {}));
  const questionImageMap = new WeakMap();
  const questionImages = window.QUESTION_IMAGES || {};
  rawSubjects.forEach((subject) => {
    (subject.questions || []).forEach((question, index) => {
      const figure = questionImages[subject.id + "::" + index];
      if (figure && figure.src) questionImageMap.set(question, figure);
    });
  });

  const els = {
    themeToggle: document.getElementById("themeToggle"),
    themeIconUse: document.querySelector("#themeIcon use"),
    brandHome: document.getElementById("brandHome"),

    statQuestions: document.getElementById("statQuestions"),
    statSubjects: document.getElementById("statSubjects"),
    statTopics: document.getElementById("statTopics"),

    viewLobby: document.getElementById("view-lobby"),
    semesterBack: document.getElementById("semesterBack"),
    viewHome: document.getElementById("view-home"),
    viewQuiz: document.getElementById("view-quiz"),
    viewFlashcards: document.getElementById("view-flashcards"),
    viewGuide: document.getElementById("view-guide"),
    viewResults: document.getElementById("view-results"),
    viewExam: document.getElementById("view-exam"),

    paperGrid: document.getElementById("paperGrid"),
    examExitBtn: document.getElementById("examExitBtn"),
    examCheckBtn: document.getElementById("examCheckBtn"),
    examResetBtn: document.getElementById("examResetBtn"),
    examInstitution: document.getElementById("examInstitution"),
    examMeta: document.getElementById("examMeta"),
    examBody: document.getElementById("examBody"),
    examScore: document.getElementById("examScore"),
    examFooter: document.getElementById("examFooter"),

    subjectGrid: document.getElementById("subjectGrid"),
    progressSub: document.getElementById("progressSub"),
    progressRows: document.getElementById("progressRows"),
    continueBtn: document.getElementById("continueBtn"),
    topicChips: document.getElementById("topicChips"),
    topicsAll: document.getElementById("topicsAll"),
    topicsNone: document.getElementById("topicsNone"),
    modeGrid: document.getElementById("modeGrid"),
    countChips: document.getElementById("countChips"),
    customCount: document.getElementById("customCount"),
    poolHint: document.getElementById("poolHint"),
    lengthPanel: document.getElementById("lengthPanel"),
    lengthHeading: document.getElementById("lengthHeading"),
    toggleList: document.getElementById("toggleList"),
    shuffleQuestionsLabel: document.getElementById("shuffleQuestionsLabel"),
    shuffleQuestionsNote: document.getElementById("shuffleQuestionsNote"),

    summaryTitle: document.getElementById("summaryTitle"),
    summarySub: document.getElementById("summarySub"),
    summaryMode: document.getElementById("summaryMode"),
    summaryCountRow: document.getElementById("summaryCountRow"),
    summaryCountLabel: document.getElementById("summaryCountLabel"),
    summaryCount: document.getElementById("summaryCount"),
    summaryTopics: document.getElementById("summaryTopics"),
    shuffleQuestions: document.getElementById("shuffleQuestions"),
    shuffleOptions: document.getElementById("shuffleOptions"),
    startBtn: document.getElementById("startBtn"),
    poolNote: document.getElementById("poolNote"),

    bestCard: document.getElementById("bestCard"),
    bestModeLabel: document.getElementById("bestModeLabel"),
    bestScore: document.getElementById("bestScore"),
    bestMeta: document.getElementById("bestMeta"),

    quitBtn: document.getElementById("quitBtn"),
    quizSubjectPill: document.getElementById("quizSubjectPill"),
    quizModePill: document.getElementById("quizModePill"),
    timer: document.getElementById("timer"),
    paceRow: document.getElementById("paceRow"),
    paceBar: document.getElementById("paceBar"),
    paceFill: document.getElementById("paceFill"),
    paceLabel: document.getElementById("paceLabel"),
    quizListenStatus: document.getElementById("quizListenStatus"),
    quizPlayBtn: document.getElementById("quizPlayBtn"),
    quizStopBtn: document.getElementById("quizStopBtn"),
    quizRate: document.getElementById("quizRate"),
    progressText: document.getElementById("progressText"),
    answeredText: document.getElementById("answeredText"),
    progressBar: document.getElementById("progressBar"),
    progressFill: document.getElementById("progressFill"),

    questionTopic: document.getElementById("questionTopic"),
    difficultyTag: document.getElementById("difficultyTag"),
    sourceTag: document.getElementById("sourceTag"),
    questionText: document.getElementById("questionText"),
    questionFigure: document.getElementById("questionFigure"),
    optionsList: document.getElementById("optionsList"),
    feedback: document.getElementById("feedback"),

    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    questionMap: document.getElementById("questionMap"),
    mapCount: document.getElementById("mapCount"),
    mapLegend: document.getElementById("mapLegend"),

    liveKicker: document.getElementById("liveKicker"),
    liveScore: document.getElementById("liveScore"),
    liveNote: document.getElementById("liveNote"),
    liveFill: document.getElementById("liveFill"),

    cardsExitBtn: document.getElementById("cardsExitBtn"),
    cardsSubjectPill: document.getElementById("cardsSubjectPill"),
    cardsClock: document.getElementById("cardsClock"),
    cardsShell: document.getElementById("cardsShell"),
    cardsProgressText: document.getElementById("cardsProgressText"),
    cardsKnownText: document.getElementById("cardsKnownText"),
    cardsProgressBar: document.getElementById("cardsProgressBar"),
    cardsProgressFill: document.getElementById("cardsProgressFill"),
    flashcard: document.getElementById("flashcard"),
    cardTopic: document.getElementById("cardTopic"),
    cardSource: document.getElementById("cardSource"),
    cardKicker: document.getElementById("cardKicker"),
    cardQuestion: document.getElementById("cardQuestion"),
    cardAnswer: document.getElementById("cardAnswer"),
    cardExplanation: document.getElementById("cardExplanation"),
    cardFigure: document.getElementById("cardFigure"),
    cardBackSource: document.getElementById("cardBackSource"),
    cardPrevBtn: document.getElementById("cardPrevBtn"),
    cardNextBtn: document.getElementById("cardNextBtn"),
    cardAgainBtn: document.getElementById("cardAgainBtn"),
    cardGotBtn: document.getElementById("cardGotBtn"),
    cardsNote: document.getElementById("cardsNote"),
    cardsComplete: document.getElementById("cardsComplete"),
    cardsDoneTitle: document.getElementById("cardsDoneTitle"),
    cardsDoneMessage: document.getElementById("cardsDoneMessage"),
    doneGot: document.getElementById("doneGot"),
    doneAgain: document.getElementById("doneAgain"),
    doneSkipped: document.getElementById("doneSkipped"),
    reviewAgainBtn: document.getElementById("reviewAgainBtn"),
    restartDeckBtn: document.getElementById("restartDeckBtn"),
    cardsHomeBtn: document.getElementById("cardsHomeBtn"),

    guideExitBtn: document.getElementById("guideExitBtn"),
    guidePrintBtn: document.getElementById("guidePrintBtn"),
    guideSubjectPill: document.getElementById("guideSubjectPill"),
    guideTopicCount: document.getElementById("guideTopicCount"),
    guideToc: document.getElementById("guideToc"),
    guideViewToggle: document.querySelector(".guide-view-toggle"),
    guideContent: document.getElementById("guideContent"),
    guideListen: document.getElementById("guideListen"),
    guideListenStatus: document.getElementById("guideListenStatus"),
    guidePlayBtn: document.getElementById("guidePlayBtn"),
    guideFollowBtn: document.getElementById("guideFollowBtn"),
    guideStopBtn: document.getElementById("guideStopBtn"),
    guideRate: document.getElementById("guideRate"),

    audioBar: document.getElementById("audioBar"),
    audioBarLabel: document.getElementById("audioBarLabel"),
    audioBarToggle: document.getElementById("audioBarToggle"),
    audioBarStop: document.getElementById("audioBarStop"),
    audioBarRate: document.getElementById("audioBarRate"),

    resultsEyebrow: document.getElementById("resultsEyebrow"),
    scoreRing: document.getElementById("scoreRing"),
    scorePct: document.getElementById("scorePct"),
    scoreFraction: document.getElementById("scoreFraction"),
    resultTitle: document.getElementById("resultTitle"),
    resultMessage: document.getElementById("resultMessage"),
    newBest: document.getElementById("newBest"),
    statCorrect: document.getElementById("statCorrect"),
    statWrong: document.getElementById("statWrong"),
    statSkipped: document.getElementById("statSkipped"),
    statTime: document.getElementById("statTime"),
    reviewJumpBtn: document.getElementById("reviewJumpBtn"),
    retryMissedBtn: document.getElementById("retryMissedBtn"),
    newRoundBtn: document.getElementById("newRoundBtn"),
    homeBtn: document.getElementById("homeBtn"),

    topicBreakdown: document.getElementById("topicBreakdown"),
    roundDetails: document.getElementById("roundDetails"),
    reviewPanel: document.getElementById("reviewPanel"),
    reviewSub: document.getElementById("reviewSub"),
    reviewFilters: document.getElementById("reviewFilters"),
    reviewList: document.getElementById("reviewList"),

    shareScoreBtn: document.getElementById("shareScoreBtn"),
    shareMissedBtn: document.getElementById("shareMissedBtn")
  };

  const state = {
    subjectId: "all",
    mode: "study",
    countMode: 20,
    shuffleQuestions: true,
    shuffleOptions: true
  };

  let bests = loadJSON(BEST_KEY, {});
  if (!bests || typeof bests !== "object" || Array.isArray(bests)) bests = {};

  let round = null;
  let deck = null;
  let guide = null;
  let speech = null;
  let quizSpeech = null;
  let timerId = null;
  let questionTimer = null;
  let guestNoted = false;
  let toastTimer = null;
  let toastEl = null;

  /* ---------- utilities ---------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#' + name + '"></use></svg>';
  }

  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* storage unavailable — scores simply stay for this session */
    }
  }

  function formatClock(totalSeconds) {
    const total = Math.max(0, Math.floor(totalSeconds || 0));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    if (hours > 0) {
      return hours + ":" + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
    }
    return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  }

  function formatDuration(totalSeconds) {
    const total = Math.max(0, Math.floor(totalSeconds || 0));
    if (total < 60) return total + "s";
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    if (minutes < 60) return minutes + "m " + seconds + "s";
    return Math.floor(minutes / 60) + "h " + (minutes % 60) + "m";
  }

  function formatDate(timestamp) {
    try {
      return new Date(timestamp).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short"
      });
    } catch (error) {
      return "";
    }
  }

  function difficultyLabel(level) {
    if (level === "applied") return "Applied";
    if (level === "calc") return "Calculation";
    return "Core";
  }

  function subjectEmoji(id) {
    const arena = window.ARENA_EMOJI || {};
    return arena[id] || SUBJECT_EMOJI[id] || "📘";
  }

  function subjectIcon(id, cls) {
    const arenaIcons = {
      health_education: "i-spark",
      organic_chemistry: "i-flask",
      med_psychology: "i-brain",
      biochemistry2: "i-dna",
      professional_development: "i-flag",
      human_physiology: "i-pulse",
      it: "i-layers",
      comm_skills: "i-book"
    };
    const name = SUBJECT_ICON[id] || arenaIcons[id] || "i-book";
    return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#' + name + '"></use></svg>';
  }

  function courseName(subject) {
    return subject && subject.title ? subject.title : "";
  }

  function roundRules(mode) {
    if (mode === "speed") {
      return { engine: "test", face: "Speed Run", faceMode: "speed", lives: null, seconds: 45, cap: null, full: false };
    }
    if (mode === "arena") {
      return { engine: "test", face: "Arena", faceMode: "arena", lives: 3, seconds: 0, cap: 30, full: false };
    }
    if (mode === "boss") {
      return { engine: "test", face: "Boss Fight", faceMode: "boss", lives: 5, seconds: 0, cap: null, full: true };
    }
    if (mode === "test") {
      return { engine: "test", face: "Test", faceMode: "test", lives: null, seconds: 0, cap: null, full: false };
    }
    return null;
  }

  function faceLabel(mode) {
    if (mode === "study") return "Practice";
    if (mode === "speed") return "Speed Run";
    if (mode === "arena") return "Arena";
    if (mode === "boss") return "Boss Fight";
    if (mode === "flashcards") return "Flashcards";
    if (mode === "guide") return "Study guide";
    if (mode === "test") return "Test";
    return "Practice";
  }

  function modeMeta(mode) {
    if (mode === "speed") {
      return {
        label: "Speed Run",
        start: "Start Speed Run",
        startIcon: "i-clock",
        unit: "Questions",
        poolWord: "questions",
        length: true,
        count: true,
        toggles: true,
        lengthHeading: "Set the round length",
        shuffleLabel: "Shuffle questions",
        shuffleNote: "45 seconds on each question"
      };
    }
    if (mode === "arena") {
      return {
        label: "Arena",
        start: "Start Arena",
        startIcon: "i-target",
        unit: "Questions",
        poolWord: "questions",
        length: false,
        count: true,
        toggles: true,
        lengthHeading: "Arena length",
        shuffleLabel: "Shuffle questions",
        shuffleNote: "30 questions, 3 lives"
      };
    }
    if (mode === "boss") {
      return {
        label: "Boss Fight",
        start: "Start Boss Fight",
        startIcon: "i-flag",
        unit: "Questions",
        poolWord: "questions",
        length: false,
        count: true,
        toggles: true,
        lengthHeading: "Boss Fight length",
        shuffleLabel: "Shuffle questions",
        shuffleNote: "Full bank, 5 lives"
      };
    }
    if (mode === "flashcards") {
      return {
        label: "Flashcards",
        start: "Start cards",
        startIcon: "i-cards",
        unit: "Cards",
        poolWord: "cards",
        length: true,
        count: true,
        toggles: true,
        lengthHeading: "Set the deck size",
        shuffleLabel: "Shuffle cards",
        shuffleNote: "Random order each deck"
      };
    }
    if (mode === "guide") {
      return {
        label: "Study guide",
        start: "Open study guide",
        startIcon: "i-guide",
        unit: "Topics",
        poolWord: "topics",
        length: false,
        count: false,
        toggles: false,
        lengthHeading: "Set the round length",
        shuffleLabel: "Shuffle questions",
        shuffleNote: "Random order each round"
      };
    }
    return {
      label: "Practice",
      start: "Start Practice",
      startIcon: "i-arrow-right",
      unit: "Questions",
      poolWord: "questions",
      length: true,
      count: true,
      toggles: true,
      lengthHeading: "Set the round length",
      shuffleLabel: "Shuffle questions",
      shuffleNote: "Random order each round"
    };
  }

  function figureMarkup(figure) {
    if (!figure || !figure.src) return "";
    return (
      '<img src="' + esc(figure.src) + '" alt="' + esc(figure.caption || "Figure") + '" loading="lazy">' +
      '<figcaption>' + esc(figure.caption || "Figure") + "</figcaption>"
    );
  }

  function questionFigure(question) {
    return questionImageMap.get(question) || null;
  }

  function guideFor(subject, topic) {
    return guideMap.get(subject.code + "|" + topic) || null;
  }

  function currentSubject() {
    return subjectMap.get(state.subjectId) || mixedSubject;
  }

  function getPool() {
    const subject = currentSubject();
    const selected = topicSelections.get(subject.id) || new Set();
    return entries.filter((entry) => {
      if (subject.id !== "all" && entry.subject.id !== subject.id) return false;
      return selected.has(entry.q.t);
    });
  }

  function effectiveCount(poolLength) {
    const rules = roundRules(state.mode);
    if (rules && rules.full) return poolLength;
    if (rules && rules.cap) return Math.min(rules.cap, poolLength);
    if (state.countMode === "all") return poolLength;
    const requested = Number(state.countMode);
    if (!Number.isFinite(requested)) return Math.min(20, poolLength);
    return Math.max(0, Math.min(Math.floor(requested), poolLength));
  }

  function applyAccent(accent) {
    document.documentElement.style.setProperty("--accent", accent);
  }

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    window.clearTimeout(toastTimer);
    requestAnimationFrame(() => toastEl.classList.add("is-visible"));
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  function askConfirm(options) {
    return new Promise((resolve) => {
      if (document.querySelector(".modal-backdrop")) {
        resolve(false);
        return;
      }

      const previousFocus = document.activeElement;
      const previousOverflow = document.body.style.overflow;
      const wrap = document.createElement("div");
      wrap.className = "modal-backdrop";
      wrap.innerHTML =
        '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-describedby="modalDesc">' +
        '<h3 id="modalTitle"></h3>' +
        "<p id=\"modalDesc\"></p>" +
        '<div class="modal-actions">' +
        '<button type="button" class="btn btn-ghost" data-act="cancel"></button>' +
        '<button type="button" class="btn btn-primary" data-act="confirm"></button>' +
        "</div></div>";

      wrap.querySelector("#modalTitle").textContent = options.title || "Are you sure?";
      wrap.querySelector("#modalDesc").textContent = options.message || "";

      const cancelBtn = wrap.querySelector('[data-act="cancel"]');
      const confirmBtn = wrap.querySelector('[data-act="confirm"]');
      cancelBtn.textContent = options.cancelText || "Cancel";
      confirmBtn.textContent = options.confirmText || "Continue";

      document.body.appendChild(wrap);
      document.body.style.overflow = "hidden";
      cancelBtn.focus();

      function close(value) {
        document.removeEventListener("keydown", onKey, true);
        wrap.remove();
        document.body.style.overflow = previousOverflow;
        if (!value && previousFocus && document.contains(previousFocus) && typeof previousFocus.focus === "function") {
          previousFocus.focus();
        }
        resolve(value);
      }

      function onKey(event) {
        if (event.key === "Escape") {
          event.preventDefault();
          close(false);
          return;
        }
        if (event.key === "Tab") {
          const focusables = [cancelBtn, confirmBtn];
          const index = focusables.indexOf(document.activeElement);
          if (event.shiftKey && index <= 0) {
            event.preventDefault();
            confirmBtn.focus();
          } else if (!event.shiftKey && index === focusables.length - 1) {
            event.preventDefault();
            cancelBtn.focus();
          }
        }
      }

      document.addEventListener("keydown", onKey, true);
      wrap.addEventListener("click", (event) => {
        if (event.target === wrap) {
          close(false);
        } else if (event.target.closest('[data-act="cancel"]')) {
          close(false);
        } else if (event.target.closest('[data-act="confirm"]')) {
          close(true);
        }
      });
    });
  }

  /* ---------- setup screen ---------- */

  function renderSubjectGrid() {
    els.subjectGrid.innerHTML = subjectList
      .map((subject) => {
        const selected = state.subjectId === subject.id;
        const questions = subject.id === "all" ? totalQuestions : (subject.questions || []).length;
        const topicCount = subject.topics.length;
        return (
          '<button type="button" class="subject-card' +
          (subject.id === "all" ? " is-all" : "") +
          (selected ? " is-selected" : "") +
          '" data-subject="' + esc(subject.id) + '" style="--sc:' + esc(subject.accent) + '"' +
          ' role="radio" aria-checked="' + (selected ? "true" : "false") + '"' +
          ' title="' + esc(courseName(subject)) + '">' +
          '<span class="subject-icon" aria-hidden="true">' + subjectIcon(subject.id) + "</span>" +
          '<span class="subject-body">' +
          '<span class="subject-name">' + esc(courseName(subject)) + "</span>" +
          '<span class="subject-meta"><span>' + questions + " questions</span><span>" + topicCount + " topics</span></span>" +
          "</span>" +
          '<span class="subject-check">' + icon("i-check") + "</span>" +
          "</button>"
        );
      })
      .join("");
  }

  function renderTopics() {
    const subject = currentSubject();
    const selected = topicSelections.get(subject.id) || new Set();
    const counts = topicCounts.get(subject.id) || new Map();

    if (!subject.topics.length) {
      els.topicChips.innerHTML = '<p class="empty-state">No topics available.</p>';
      return;
    }

    els.topicChips.innerHTML = subject.topics
      .map((topic) => {
        const active = selected.has(topic);
        return (
          '<button type="button" class="chip' + (active ? " is-selected" : "") + '"' +
          ' data-topic="' + esc(topic) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
          '<span class="chip-dot" aria-hidden="true"></span>' +
          "<span>" + esc(topic) + "</span>" +
          '<span class="chip-count">' + (counts.get(topic) || 0) + "</span>" +
          "</button>"
        );
      })
      .join("");
  }

  function renderModes() {
    Array.prototype.forEach.call(els.modeGrid.querySelectorAll(".mode-card"), (card) => {
      const selected = card.dataset.mode === state.mode;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-checked", selected ? "true" : "false");
    });
  }

  function renderCountChips() {
    els.countChips.innerHTML = COUNTS.map((count) => {
      const value = count === "all" ? "all" : String(count);
      const selected = String(state.countMode) === value;
      return (
        '<button type="button" class="count-chip' + (selected ? " is-selected" : "") + '"' +
        ' data-count="' + value + '" aria-pressed="' + (selected ? "true" : "false") + '">' +
        (count === "all" ? "All" : String(count)) +
        "</button>"
      );
    }).join("");
  }

  function renderSummary() {
    const subject = currentSubject();
    const pool = getPool();
    const count = effectiveCount(pool.length);
    const selected = topicSelections.get(subject.id) || new Set();
    const totalTopicCount = subject.topics.length;
    const meta = modeMeta(state.mode);

    els.lengthPanel.hidden = !meta.length;
    els.summaryCountRow.hidden = !meta.count;
    els.toggleList.hidden = !meta.toggles;
    els.summaryMode.textContent = meta.label;
    els.summaryCountLabel.textContent = meta.unit;
    els.lengthHeading.textContent = meta.lengthHeading;
    els.shuffleQuestionsLabel.textContent = meta.shuffleLabel;
    els.shuffleQuestionsNote.textContent = meta.shuffleNote;

    els.summaryTitle.textContent = courseName(subject);
    if (state.mode === "guide") {
      els.summarySub.textContent = subject.id === "all"
        ? selected.size + " topics across " + subjectCount + " courses"
        : selected.size + " topics";
    } else if (subject.id === "all") {
      els.summarySub.textContent = totalQuestions + " questions across " + subjectCount + " courses";
    } else {
      els.summarySub.textContent = (subject.questions || []).length + " questions";
    }
    els.summaryCount.textContent = count > 0 ? String(count) : "—";

    if (selected.size === 0) {
      els.summaryTopics.textContent = "None selected";
    } else if (selected.size === totalTopicCount) {
      els.summaryTopics.textContent = "All topics";
    } else {
      els.summaryTopics.textContent = selected.size + " of " + totalTopicCount;
    }

    const blocked = pool.length === 0 || (meta.count && count === 0);
    els.startBtn.disabled = blocked;
    els.startBtn.setAttribute("aria-disabled", blocked ? "true" : "false");
    els.startBtn.innerHTML = meta.start + " " + icon(meta.startIcon);
    els.customCount.max = String(Math.max(1, pool.length));

    if (pool.length === 0) {
      els.poolHint.textContent = "Select at least one topic to build a round.";
      els.poolNote.textContent = "Pick at least one topic to begin.";
    } else if (state.mode === "speed") {
      els.poolHint.textContent = "45 seconds on each question. Feedback comes at the end.";
      els.poolNote.textContent = "This run uses " + count + " of " + pool.length + " questions.";
    } else if (state.mode === "arena") {
      els.poolHint.textContent = "3 lives. Up to 30 questions. Feedback comes at the end.";
      els.poolNote.textContent = "This Arena is " + count + " questions from a pool of " + pool.length + ".";
    } else if (state.mode === "boss") {
      els.poolHint.textContent = "5 lives. The full bank. Feedback comes at the end.";
      els.poolNote.textContent = "Boss Fight is all " + count + " questions in this selection.";
    } else if (state.mode === "guide") {
      const topicWord = selected.size === 1 ? "topic" : "topics";
      els.poolHint.textContent = "📚 " + selected.size + " " + topicWord + " selected for reading.";
      els.poolNote.textContent =
        "📖 Read one at a time, or switch to Read all to scroll the whole guide.";
    } else {
      const noun = state.mode === "flashcards" ? "card" : "question";
      els.poolHint.textContent =
        "📚 " + pool.length + (pool.length === 1 ? " " + noun + " matches" : " " + noun + "s match") + " your topics.";
      if (state.countMode !== "all" && Number(state.countMode) > pool.length) {
        els.poolNote.textContent = "⚠️ Only " + pool.length + " available — using all of them.";
      } else {
        els.poolNote.textContent =
          "✅ " + pool.length + " in pool · " +
          (state.shuffleQuestions ? (state.mode === "flashcards" ? "cards shuffled." : "questions shuffled.") : "bank order kept.");
      }
    }

    renderDashboard();
    renderBest();
  }

  /* ---------- home progress dashboard ---------- */

  function renderDashboard() {
    if (!els.progressRows) return;

    const rows = rawSubjects.map((subject) => {
      const labels = [
        ["study", "Practice"],
        ["speed", "Speed Run"],
        ["arena", "Arena"],
        ["boss", "Boss Fight"]
      ];
      const parts = [];
      let best = null;
      labels.forEach((pair) => {
        const row = bests[subject.id + "|" + pair[0]];
        if (!row) return;
        parts.push(pair[1] + " best " + row.pct + "% (" + row.correct + "/" + row.total + ")");
        if (!best || row.pct > best.pct) best = row;
      });
      const detail = parts.length
        ? parts.join(" · ") + (best ? " · " + formatDate(best.at) : "")
        : "Not attempted yet. Your best score lands here after a round of 5 or more questions.";
      return (
        '<div class="progress-row" style="--sc:' + esc(subject.accent) + '">' +
        '<span class="progress-subject-icon" aria-hidden="true">' + subjectIcon(subject.id) + "</span>" +
        '<div class="progress-row-main">' +
        '<div class="progress-row-head">' +
        '<span class="progress-row-name">' + esc(courseName(subject)) + "</span>" +
        '<span class="progress-row-score">' + (best ? best.pct + "%" : "—") + "</span>" +
        "</div>" +
        '<div class="progress-row-track"><div class="progress-row-fill" style="width:' +
        (best ? best.pct : 0) + '%"></div></div>' +
        '<p class="progress-row-detail">' + esc(detail) + "</p>" +
        "</div></div>"
      );
    });
    els.progressRows.innerHTML = rows.join("");

    const attempted = rawSubjects.filter((subject) => {
      return ["study", "speed", "arena", "boss"].some((mode) => bests[subject.id + "|" + mode]);
    }).length;
    els.progressSub.textContent = attempted
      ? "Best scores in " + attempted + " of " + subjectCount + " subjects · " +
        totalQuestions + " questions in the bank · saved on this device."
      : totalQuestions + " questions across " + subjectCount +
        " subjects. Finish a round and your best scores will live here.";

    const saved = loadJSON(RESUME_KEY, null);
    const resumable = Boolean(
      saved && saved.v === 1 && saved.view && saved.view !== "home" &&
      ((saved.view === "quiz" && saved.round) ||
        (saved.view === "flashcards" && saved.deck) ||
        (saved.view === "guide" && saved.guide))
    );
    if (els.continueBtn) els.continueBtn.hidden = !resumable;
  }

  function renderBest() {
    if (!roundRules(state.mode) && state.mode !== "study") {
      els.bestCard.hidden = true;
      return;
    }
    const key = state.subjectId + "|" + state.mode;
    const best = bests[key];
    if (!best) {
      els.bestCard.hidden = true;
      return;
    }
    els.bestCard.hidden = false;
    els.bestModeLabel.textContent = faceLabel(state.mode);
    els.bestScore.textContent = best.pct + "%";
    els.bestMeta.textContent = best.correct + "/" + best.total + " correct · " + formatDate(best.at);
  }

  function selectSubject(id) {
    if (!subjectMap.has(id) || state.subjectId === id) return;
    state.subjectId = id;
    applyAccent(currentSubject().accent);
    renderSubjectGrid();
    renderTopics();
    renderSummary();
    saveResume();
  }

  function toggleTopic(topic) {
    const subject = currentSubject();
    const selected = topicSelections.get(subject.id);
    if (!selected) return;
    if (selected.has(topic)) selected.delete(topic);
    else selected.add(topic);
    renderTopics();
    renderSummary();
    saveResume();
  }

  /* ---------- round building ---------- */

  function makeItem(question, subject) {
    if (question.ty) {
      return {
        q: question,
        subject,
        key: questionKeyMap.get(question) || "",
        options: [],
        correctIndex: 0
      };
    }
    const options = question.o.map((text, index) => ({
      text,
      correct: index === question.a
    }));
    if (state.shuffleOptions) shuffle(options);
    return {
      q: question,
      subject,
      key: questionKeyMap.get(question) || "",
      options,
      correctIndex: options.findIndex((option) => option.correct)
    };
  }

  /* ---------- typed answers ---------- */

  function isTyped(item) {
    return Boolean(item && item.q && item.q.ty);
  }

  function expectedAnswer(item) {
    if (!item) return "";
    if (isTyped(item)) {
      const ty = item.q.ty || {};
      return ty.sample || (ty.accept && ty.accept[0]) || "";
    }
    const option = item.options[item.correctIndex];
    return option ? option.text : "";
  }

  function normalizeTyped(value) {
    return String(value == null ? "" : value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function typedMatches(input, ty) {
    const answer = normalizeTyped(input);
    if (!answer) return false;
    const compact = answer.replace(/ /g, "");
    const hit = (candidate) => {
      const normalized = normalizeTyped(candidate);
      if (!normalized) return false;
      return normalized === answer || normalized.replace(/ /g, "") === compact;
    };
    const within = (candidate) => {
      const normalized = normalizeTyped(candidate);
      if (!normalized) return false;
      return answer.includes(normalized) || compact.includes(normalized.replace(/ /g, ""));
    };

    if (((ty && ty.reject) || []).some(within)) return false;
    if (((ty && ty.accept) || []).some(hit)) return true;
    return ((ty && ty.contains) || []).some(within);
  }

  /* ---------- resume state ---------- */

  let resumeTimer = null;

  function savedItem(item) {
    const base = {
      key: item.key,
      options: item.options.map((option) => option.text),
      correctIndex: item.correctIndex
    };
    if (item.isPoint) {
      base.isPoint = true;
      base.point = item.point;
    }
    return base;
  }

  function restoreItem(saved) {
    if (!saved || !Array.isArray(saved.options)) return null;
    if (saved.isPoint && saved.point) {
      return makePointItem({
        isPoint: true,
        subject: subjectMap.get(saved.point.subjectId) || mixedSubject,
        key: saved.key,
        point: saved.point
      });
    }
    const entry = entryByKey.get(saved.key);
    if (!entry) return null;
    return {
      q: entry.q,
      subject: entry.subject,
      key: saved.key,
      options: saved.options.map((text) => ({ text: String(text) })),
      correctIndex: Number(saved.correctIndex)
    };
  }

  function resumeSnapshot() {
    const data = {
      v: 1,
      at: Date.now(),
      state: {
        subjectId: state.subjectId,
        mode: state.mode,
        countMode: state.countMode,
        shuffleQuestions: state.shuffleQuestions,
        shuffleOptions: state.shuffleOptions
      },
      selections: {}
    };
    subjectList.forEach((subject) => {
      data.selections[subject.id] = Array.from(topicSelections.get(subject.id) || []);
    });

    if (round && !round.finished) {
      data.view = "quiz";
      data.round = {
        mode: round.mode,
        face: round.face,
        faceMode: round.faceMode,
        livesLeft: round.livesLeft,
        livesTotal: round.livesTotal,
        seconds: round.seconds,
        subjectId: round.subject.id,
        isRetry: round.isRetry,
        items: round.items.map(savedItem),
        answers: round.answers.slice(),
        typed: round.typed.slice(),
        revealed: round.revealed.slice(),
        index: round.index,
        elapsed: Math.floor((Date.now() - round.startedAt) / 1000)
      };
    } else if (deck && !deck.finished) {
      data.view = "flashcards";
      data.deck = {
        subjectId: deck.subject.id,
        items: deck.items.map(savedItem),
        baseItems: deck.baseItems.map(savedItem),
        index: deck.index,
        marks: deck.marks.slice()
      };
    } else if (guide && !els.viewGuide.hidden) {
      data.view = "guide";
      data.guide = {
        mode: guide.mode,
        index: guide.index,
        scrollY: Math.max(0, Math.round(window.scrollY))
      };
    } else {
      data.view = "home";
    }
    return data;
  }

  function saveResume() {
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(writeResume, 160);
  }

  function writeResume() {
    window.clearTimeout(resumeTimer);
    resumeTimer = null;
    try {
      localStorage.setItem(RESUME_KEY, JSON.stringify(resumeSnapshot()));
    } catch (error) {
      /* storage unavailable — resuming simply will not work */
    }
  }

  function clearResume() {
    window.clearTimeout(resumeTimer);
    resumeTimer = null;
    try {
      localStorage.removeItem(RESUME_KEY);
    } catch (error) {
      /* ignore */
    }
  }

  function restoreSelection(saved) {
    if (!saved || typeof saved !== "object") return;
    subjectList.forEach((subject) => {
      const topics = saved[subject.id];
      if (!Array.isArray(topics)) return;
      topicSelections.set(subject.id, new Set(topics.filter((topic) => subject.topics.includes(topic))));
    });
  }

  function restoreRound(saved) {
    const items = (saved.items || []).map(restoreItem);
    if (!items.length || items.some((item) => !item)) return false;
    const subject = subjectMap.get(saved.subjectId) || mixedSubject;
    const elapsed = Math.max(0, Number(saved.elapsed) || 0);
    round = {
      items,
      index: Math.max(0, Math.min(Number(saved.index) || 0, items.length - 1)),
      answers: items.map((item, index) => {
        const value = saved.answers ? saved.answers[index] : null;
        if (value === -1) return -1;
        if (isTyped(item)) return value === 0 ? value : null;
        return Number.isInteger(value) && value >= 0 && value < item.options.length ? value : null;
      }),
      typed: items.map((item, index) => {
        const value = saved.typed ? saved.typed[index] : "";
        return typeof value === "string" ? value : "";
      }),
      revealed: items.map((item, index) => Boolean(saved.revealed && saved.revealed[index])),
      mode: saved.mode === "test" ? "test" : "study",
      face: saved.face || (saved.mode === "study" ? "Practice" : "Test"),
      faceMode: saved.faceMode || (saved.mode === "test" ? "test" : "study"),
      livesLeft: Number.isFinite(saved.livesLeft) ? saved.livesLeft : null,
      livesTotal: Number.isFinite(saved.livesTotal) ? saved.livesTotal : null,
      seconds: Number(saved.seconds) || 0,
      endedByLives: false,
      subject,
      isRetry: Boolean(saved.isRetry),
      startedAt: Date.now() - elapsed * 1000,
      elapsed,
      finished: false,
      review: null,
      result: null,
      filter: "all"
    };
    mountRound();
    showToast("↩️ Resumed at question " + (round.index + 1) + " of " + round.items.length + ".");
    return true;
  }

  function restoreDeck(saved) {
    const items = (saved.items || []).map(restoreItem);
    const baseItems = (saved.baseItems || []).map(restoreItem);
    if (!items.length || items.some((item) => !item) || baseItems.some((item) => !item)) return false;
    deck = {
      items,
      baseItems: baseItems.filter(Boolean),
      index: Math.max(0, Math.min(Number(saved.index) || 0, items.length - 1)),
      marks: items.map((item, index) => {
        const value = saved.marks ? saved.marks[index] : null;
        return value === true || value === false ? value : null;
      }),
      flipped: false,
      subject: subjectMap.get(saved.subjectId) || mixedSubject,
      finished: false
    };
    state.mode = "flashcards";
    renderModes();
    applyAccent(deck.subject.accent);
    els.viewHome.hidden = true;
    els.viewQuiz.hidden = true;
    els.viewGuide.hidden = true;
    els.viewResults.hidden = true;
    els.viewFlashcards.hidden = false;
    els.cardsShell.hidden = false;
    els.cardsComplete.hidden = true;
    renderFlashcard();
    window.scrollTo({ top: 0, behavior: "auto" });
    showToast("↩️ Resumed at card " + (deck.index + 1) + " of " + deck.items.length + ".");
    return true;
  }

  function restoreResume() {
    const saved = loadJSON(RESUME_KEY, null);
    if (!saved || saved.v !== 1) return;
    if (Date.now() - (Number(saved.at) || 0) > 14 * 24 * 60 * 60 * 1000) {
      clearResume();
      return;
    }

    const setup = saved.state || {};
    if (subjectMap.has(setup.subjectId)) state.subjectId = setup.subjectId;
    if (["study", "speed", "arena", "boss", "test", "flashcards", "guide"].includes(setup.mode)) {
      state.mode = setup.mode;
    }
    if (setup.countMode === "all" || Number.isFinite(Number(setup.countMode))) {
      state.countMode = setup.countMode === "all" ? "all" : Math.max(1, Math.floor(Number(setup.countMode)));
    }
    if (typeof setup.shuffleQuestions === "boolean") state.shuffleQuestions = setup.shuffleQuestions;
    if (typeof setup.shuffleOptions === "boolean") state.shuffleOptions = setup.shuffleOptions;
    restoreSelection(saved.selections);

    els.shuffleQuestions.checked = state.shuffleQuestions;
    els.shuffleOptions.checked = state.shuffleOptions;
    syncVoiceRateSelects();
    renderSubjectGrid();
    renderTopics();
    renderModes();
    renderCountChips();
    renderSummary();
    applyAccent(currentSubject().accent);

    if (saved.view === "quiz" && saved.round && restoreRound(saved.round)) return;
    if (saved.view === "flashcards" && saved.deck && restoreDeck(saved.deck)) return;
    if (saved.view === "guide" && saved.guide) {
      const index = Math.max(0, Number(saved.guide.index) || 0);
      openGuide({
        mode: saved.guide.mode === "all" ? "all" : "topic",
        index,
        scrollY: Math.max(0, Number(saved.guide.scrollY) || 0)
      });
      showToast("↩️ Resumed at “" + (guide.topics[guide.index] || guide.topics[0]).data.title + "”.");
    }
  }

  function startFromSetup() {
    if (state.mode === "guide") {
      openGuide();
      return;
    }
    if (state.mode === "flashcards") {
      startFlashcards();
      return;
    }
    startRoundFromSetup();
  }

  function startRoundFromSetup() {
    const pool = getPool();
    if (!pool.length) {
      showToast("Select at least one topic first.");
      return;
    }
    const count = effectiveCount(pool.length);
    if (!count) {
      showToast("Choose how many questions you want.");
      return;
    }

    const ordered = pool.slice();
    if (state.shuffleQuestions) shuffle(ordered);
    const rules = roundRules(state.mode);
    if (!guestNoted && state.mode === "study") {
      guestNoted = true;
      showToast("This round stays on this device until accounts are connected.");
    }
    beginRound(ordered.slice(0, count), {
      mode: rules ? rules.engine : "study",
      face: rules ? rules.face : "Practice",
      faceMode: rules ? rules.faceMode : "study",
      lives: rules ? rules.lives : null,
      seconds: rules ? rules.seconds : 0,
      subject: currentSubject(),
      isRetry: false
    });
  }

  function beginRound(sources, meta) {
    if (!sources || !sources.length) {
      showToast("There is nothing to practise in this selection.");
      return;
    }

    stopTimer();
    const items = sources.map((source) => makeItem(source.q, source.subject));
    const lives = Number.isFinite(meta.lives) ? meta.lives : null;

    round = {
      items,
      index: 0,
      answers: new Array(items.length).fill(null),
      typed: new Array(items.length).fill(""),
      revealed: new Array(items.length).fill(false),
      mode: meta.mode || "study",
      face: meta.face || (meta.mode === "study" ? "Practice" : "Test"),
      faceMode: meta.faceMode || (meta.mode === "study" ? "study" : "test"),
      livesLeft: lives,
      livesTotal: lives,
      seconds: Number(meta.seconds) || 0,
      endedByLives: false,
      subject: meta.subject || currentSubject(),
      isRetry: Boolean(meta.isRetry),
      startedAt: Date.now(),
      elapsed: 0,
      finished: false,
      review: null,
      result: null,
      filter: "all"
    };

    mountRound();
    saveResume();
  }

  function mountRound() {
    if (!round) return;
    state.mode = round.faceMode || round.mode;
    renderModes();
    applyAccent(round.subject.accent);
    hideLobby();

    els.quizModePill.textContent = round.face || faceLabel(round.faceMode);
    els.viewHome.hidden = true;
    els.viewFlashcards.hidden = true;
    els.viewGuide.hidden = true;
    els.viewResults.hidden = true;
    els.viewQuiz.hidden = false;
    if (els.paceRow) els.paceRow.hidden = false;

    els.feedback.hidden = true;
    els.feedback.innerHTML = "";
    buildMap();
    renderMapLegend();
    renderQuestion();
    startTimer();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderMapLegend() {
    if (round.mode === "study") {
      els.mapLegend.innerHTML =
        '<span><i class="legend-dot current"></i>Current</span>' +
        '<span><i class="legend-dot correct"></i>Correct</span>' +
        '<span><i class="legend-dot wrong"></i>Incorrect</span>' +
        '<span><i class="legend-dot"></i>Unseen</span>';
    } else {
      els.mapLegend.innerHTML =
        '<span><i class="legend-dot current"></i>Current</span>' +
        '<span><i class="legend-dot answered"></i>Answered</span>' +
        '<span><i class="legend-dot"></i>Unseen</span>';
    }
  }

  function buildMap() {
    els.questionMap.innerHTML = round.items
      .map((item, index) => {
        return (
          '<button type="button" class="map-btn" data-index="' + index + '"' +
          ' aria-label="Go to question ' + (index + 1) + '">' + (index + 1) + "</button>"
        );
      })
      .join("");
  }

  function padMapIntoView() {
    const map = els.questionMap;
    if (map.scrollHeight <= map.clientHeight + 2) return;
    const current = map.querySelector(".map-btn.is-current");
    if (!current) return;
    const mapRect = map.getBoundingClientRect();
    const currentRect = current.getBoundingClientRect();
    if (currentRect.top < mapRect.top || currentRect.bottom > mapRect.bottom) {
      map.scrollTop += currentRect.top - mapRect.top - (map.clientHeight - currentRect.height) / 2;
    }
  }

  /* ---------- quiz rendering ---------- */

  function renderQuestion() {
    stopQuizSpeech(true);
    const item = round.items[round.index];
    applyAccent(item.subject.accent);

    els.quizSubjectPill.innerHTML = subjectIcon(item.subject.id, "pill-icon") + esc(courseName(item.subject));
    els.quizSubjectPill.title = courseName(item.subject);
    els.questionTopic.textContent = item.q.t;

    els.difficultyTag.textContent = difficultyLabel(item.q.d);
    els.difficultyTag.className = "diff-tag" +
      (item.q.d === "applied" ? " is-applied" : "") +
      (item.q.d === "calc" ? " is-calc" : "");

    els.sourceTag.textContent = "";
    els.sourceTag.hidden = true;
    els.questionText.textContent = item.q.q;
    /* Wrap the stem's words up front so each one is tappable: tapping a
       word starts the quiz reader from that word. The reader's own
       wrap call later is a cache hit on these same spans. */
    if (speechSupported()) wrapSpeechWords(els.questionText);
    renderQuestionFigure();

    els.progressText.textContent = "Question " + (round.index + 1) + " of " + round.items.length;
    const progress = ((round.index + 1) / round.items.length) * 100;
    els.progressFill.style.width = progress + "%";
    els.progressBar.setAttribute("aria-valuenow", String(Math.round(progress)));
    els.progressBar.setAttribute("aria-valuetext", "Question " + (round.index + 1) + " of " + round.items.length);

    els.prevBtn.disabled = round.index === 0;
    renderOptions(item);
    renderFeedback();
    updateNextButton();
    updateQuizChrome();
    paintMap();
    padMapIntoView();
    armQuestionClock();
  }

  function renderQuestionFigure() {
    if (!round) return;
    const item = round.items[round.index];
    const figure = questionFigure(item.q);
    const revealed = round.mode === "study" && round.revealed[round.index];
    const show = Boolean(figure) && revealed;
    els.questionFigure.hidden = !show;
    els.questionFigure.innerHTML = show ? figureMarkup(figure) : "";
  }

  function renderOptions(item) {
    if (isTyped(item)) {
      renderTypedAnswer(item);
      return;
    }
    els.optionsList.innerHTML = item.options
      .map((option, index) => {
        return (
          '<button type="button" class="option" data-index="' + index + '" aria-pressed="false">' +
          '<span class="option-letter">' + LETTERS[index] + "</span>" +
          '<span class="option-text">' + esc(option.text) + "</span>" +
          '<span class="option-speak" role="button" aria-label="Read aloud from this answer" title="Read from this answer">' + icon("i-volume") + "</span>" +
          '<svg class="icon option-mark" aria-hidden="true"><use href="#i-check"></use></svg>' +
          "</button>"
        );
      })
      .join("");
    paintOptions();
  }

  function renderTypedAnswer(item) {
    const chosen = round.answers[round.index];
    const text = round.typed[round.index] || "";
    const revealed = round.mode === "study" && round.revealed[round.index];
    const saved = chosen !== null && !revealed;
    const stateClass = revealed
      ? (chosen === item.correctIndex ? " is-correct" : " is-wrong")
      : (saved ? " is-saved" : "");
    const ty = item.q.ty || {};

    els.optionsList.innerHTML =
      '<div class="typed-answer' + stateClass + '">' +
      '<label class="typed-label" for="typedInput">Type your answer</label>' +
      '<div class="typed-row">' +
      '<input class="typed-input" id="typedInput" type="text" autocomplete="off" ' +
      'autocapitalize="none" autocorrect="off" spellcheck="false" ' +
      'value="' + esc(text) + '" placeholder="' + esc(ty.hint || "Votre réponse…") + '"' +
      (revealed ? " disabled" : "") + ">" +
      (revealed
        ? ""
        : '<button type="button" class="btn btn-primary typed-submit" id="typedSubmit">' +
          (saved ? "Update" : "Check") + "</button>") +
      "</div>" +
      (revealed
        ? ""
        : '<p class="typed-hint">' +
          (saved
            ? "Answer saved. You can edit it before you finish."
            : "Press Enter to check. Capital letters and accents are optional.") +
          "</p>") +
      "</div>";
  }

  function submitTypedInput() {
    if (!round || round.finished) return;
    const item = round.items[round.index];
    if (!isTyped(item)) return;
    if (round.mode === "study" && round.revealed[round.index]) return;

    const input = els.optionsList.querySelector("#typedInput");
    const text = (input ? input.value : round.typed[round.index] || "").trim();
    if (!text) {
      showToast("Type an answer first.");
      if (input) input.focus();
      return;
    }

    const ok = typedMatches(text, item.q.ty);
    round.typed[round.index] = text;
    round.answers[round.index] = ok ? item.correctIndex : -1;
    if (round.mode === "study") {
      round.revealed[round.index] = true;
      renderQuestion();
      els.feedback.focus({ preventScroll: true });
      saveResume();
      return;
    }
    afterLockedAnswer(!ok);
  }

  function paintOptions() {
    const item = round.items[round.index];
    if (isTyped(item)) return;
    const chosen = round.answers[round.index];
    const revealed = round.mode === "study" && round.revealed[round.index];

    Array.prototype.forEach.call(els.optionsList.children, (button, index) => {
      const isChosen = chosen === index;
      const isCorrect = index === item.correctIndex;
      button.classList.toggle("is-selected", !revealed && isChosen);
      button.classList.toggle("is-correct", revealed && isCorrect);
      button.classList.toggle("is-wrong", revealed && isChosen && !isCorrect);
      button.classList.toggle("is-dim", revealed && !isCorrect && !isChosen);
      button.disabled = revealed;
      button.setAttribute("aria-pressed", isChosen ? "true" : "false");

      const markUse = button.querySelector(".option-mark use");
      if (revealed && isCorrect) {
        markUse.setAttribute("href", "#i-check");
      } else if (revealed && isChosen) {
        markUse.setAttribute("href", "#i-x");
      }
    });
  }

  function renderFeedback() {
    const item = round.items[round.index];
    const revealed = round.mode === "study" && round.revealed[round.index];

    if (!revealed) {
      els.feedback.hidden = true;
      els.feedback.innerHTML = "";
      return;
    }

    const chosen = round.answers[round.index];
    const correct = chosen === item.correctIndex;
    const typed = isTyped(item);
    const badge = correct
      ? "+1 point"
      : typed
        ? "Expected: " + esc(expectedAnswer(item))
        : "Answer: " + LETTERS[item.correctIndex];

    els.feedback.className = "feedback " + (correct ? "is-correct" : "is-wrong");
    els.feedback.innerHTML =
      '<div class="feedback-head">' +
      '<span class="feedback-icon" aria-hidden="true">' + (correct ? "✓" : "✕") + "</span>" +
      '<span class="feedback-title">' + (correct ? "🎉 Correct" : "💡 Not quite") + "</span>" +
      '<span class="feedback-badge">' + badge + "</span>" +
      '<button type="button" class="speak-btn" id="feedbackSpeakBtn" aria-label="Listen to the explanation">' +
      icon("i-volume") + "<span>Listen</span></button></div>" +
      '<p class="feedback-text">' + (item.q.e || "") + "</p>" +
      (typed
        ? '<p class="feedback-note">Your answer: « ' +
          esc(round.typed[round.index] || "—") + " »</p>"
        : "") +
      '<p class="feedback-note">' + esc(item.q.t) + "</p>";
    /* Wrap the explanation's words so tapping one starts the explanation
       reader from that word (the reader's wrap call is a cache hit). */
    const feedbackText = els.feedback.querySelector(".feedback-text");
    if (feedbackText && speechSupported()) wrapSpeechWords(feedbackText);
    els.feedback.tabIndex = -1;
    els.feedback.hidden = false;
  }

  function updateNextButton() {
    const last = round.index === round.items.length - 1;
    const needsAnswer = round.mode === "study" && round.answers[round.index] === null;
    els.nextBtn.disabled = needsAnswer;

    let label = "Next question";
    if (last) label = round.mode === "study" ? "See results 🏁" : "Finish round 🏁";
    els.nextBtn.innerHTML = label + " " + icon("i-arrow-right");
  }

  function updateQuizChrome() {
    const answered = round.answers.filter((answer) => answer !== null).length;
    const correct = round.answers.reduce((sum, answer, index) => {
      return sum + (answer !== null && answer === round.items[index].correctIndex ? 1 : 0);
    }, 0);

    els.answeredText.textContent = answered + " answered";
    els.mapCount.textContent = round.index + 1 + " / " + round.items.length;

    if (round.mode === "study") {
      const pct = answered ? Math.round((correct / answered) * 100) : 0;
      els.liveKicker.textContent = "Running score";
      els.liveScore.textContent = correct + " / " + answered;
      els.liveNote.textContent = answered ? pct + "% of answered questions correct." : "No answers yet.";
      els.liveFill.style.width = pct + "%";
    } else if (typeof round.livesLeft === "number" && round.livesTotal) {
      els.liveKicker.textContent = "Lives";
      els.liveScore.textContent = round.livesLeft + " / " + round.livesTotal;
      els.liveNote.textContent = "A wrong answer costs a life. Answers stay hidden until the end.";
      els.liveFill.style.width = Math.round((round.livesLeft / round.livesTotal) * 100) + "%";
    } else {
      const pct = Math.round((answered / round.items.length) * 100);
      els.liveKicker.textContent = round.face || "Progress";
      els.liveScore.textContent = answered + " / " + round.items.length;
      els.liveNote.textContent = round.seconds
        ? "45 seconds on each question. Answers stay hidden until the end."
        : "Answers stay hidden until the end.";
      els.liveFill.style.width = pct + "%";
    }
    if (els.quizModePill) {
      els.quizModePill.textContent = (round.face || faceLabel(round.faceMode)) +
        (typeof round.livesLeft === "number" ? " · " + round.livesLeft + " lives" : "");
    }
  }

  function paintMap() {
    Array.prototype.forEach.call(els.questionMap.children, (button, index) => {
      const item = round.items[index];
      const chosen = round.answers[index];
      let className = "map-btn";
      let status = "unanswered";

      if (index === round.index) className += " is-current";

      if (chosen !== null) {
        if (round.mode === "study") {
          if (chosen === item.correctIndex) {
            className += " is-correct";
            status = "correct";
          } else {
            className += " is-wrong";
            status = "incorrect";
          }
        } else {
          className += " is-answered";
          status = "answered";
        }
      }

      button.className = className;
      if (index === round.index) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
      button.setAttribute("aria-label", "Go to question " + (index + 1) + " — " + status);
    });
  }

  function selectOption(index) {
    if (!round || round.finished) return;
    if (round.mode === "study" && round.revealed[round.index]) return;
    const item = round.items[round.index];
    if (!item.options[index]) return;

    round.answers[round.index] = index;
    afterLockedAnswer(index !== item.correctIndex);
  }

  function afterLockedAnswer(wrong) {
    if (round.mode === "study") {
      stopQuizSpeech(true);
      round.revealed[round.index] = true;
      paintOptions();
      renderFeedback();
      renderQuestionFigure();
      updateQuizChrome();
      paintMap();
      updateNextButton();
      els.feedback.focus({ preventScroll: true });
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
      if (round.index === round.items.length - 1) {
        finishRound(false);
        return;
      }
      round.index += 1;
      renderQuestion();
      scrollQuizTop();
    }
    saveResume();
  }

  function missCurrentQuestion() {
    if (!round || round.finished) return;
    if (round.answers[round.index] !== null) return;
    const item = round.items[round.index];
    round.answers[round.index] = isTyped(item) ? -1 : -1;
    afterLockedAnswer(true);
  }

  function goNext() {
    if (!round || round.finished) return;

    if (round.index === round.items.length - 1) {
      const unanswered = round.items.length - round.answers.filter((answer) => answer !== null).length;
      if (unanswered > 0) {
        askConfirm({
          title: "Finish this round?",
          message:
            unanswered + (unanswered === 1 ? " question is" : " questions are") +
            " still unanswered. " +
            (unanswered === 1 ? "It will be counted" : "They will be counted") + " as skipped.",
          confirmText: "Finish round",
          cancelText: "Keep going"
        }).then((confirmed) => {
          if (confirmed) finishRound(false);
        });
      } else {
        finishRound(false);
      }
      return;
    }

    round.index += 1;
    renderQuestion();
    scrollQuizTop();
    saveResume();
  }

  function goPrevious() {
    if (!round || round.index === 0) return;
    round.index -= 1;
    renderQuestion();
    scrollQuizTop();
    saveResume();
  }

  function scrollQuizTop() {
    if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    }
  }

  /* ---------- timer ---------- */

  function startTimer() {
    stopTimer();
    updateTimer();
    timerId = window.setInterval(updateTimer, 1000);
    armQuestionClock();
  }

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
    clearQuestionClock();
  }

  function clearQuestionClock() {
    if (questionTimer) {
      window.clearInterval(questionTimer);
      questionTimer = null;
    }
  }

  function armQuestionClock() {
    clearQuestionClock();
    if (!round || round.finished || !round.seconds) return;
    if (round.answers[round.index] !== null) return;
    round.questionDeadline = Date.now() + round.seconds * 1000;
    questionTimer = window.setInterval(() => {
      if (!round || round.finished || !round.questionDeadline) return;
      if (Date.now() < round.questionDeadline) return;
      clearQuestionClock();
      missCurrentQuestion();
    }, 200);
  }

  function updateTimer() {
    if (!round) return;
    round.elapsed = Math.floor((Date.now() - round.startedAt) / 1000);
    els.timer.textContent = formatClock(round.elapsed);
    updatePaceBar();
  }

  /* Soft pace guide only: 60 seconds per question, no hard limit. */
  function updatePaceBar() {
    if (!els.paceFill || !round || round.finished) return;
    if (round.seconds && round.questionDeadline) {
      const leftMs = Math.max(0, round.questionDeadline - Date.now());
      const left = Math.ceil(leftMs / 1000);
      const pct = Math.max(0, Math.min(100, (leftMs / (round.seconds * 1000)) * 100));
      els.paceFill.style.width = pct + "%";
      els.paceFill.classList.toggle("is-low", left <= 10 && left > 0);
      els.paceFill.classList.toggle("is-done", left <= 0);
      if (els.paceBar) {
        els.paceBar.setAttribute("aria-valuenow", String(Math.round(pct)));
        els.paceBar.setAttribute("aria-valuetext", left + " seconds left on this question");
      }
      if (els.paceLabel) els.paceLabel.textContent = left + "s left on this question";
      return;
    }
    const budget = Math.max(1, round.items.length) * 60;
    const remaining = Math.max(0, budget - round.elapsed);
    const pct = Math.max(0, Math.min(100, (remaining / budget) * 100));
    els.paceFill.style.width = pct + "%";
    els.paceFill.classList.toggle("is-low", pct <= 20 && remaining > 0);
    els.paceFill.classList.toggle("is-done", remaining <= 0);
    if (els.paceBar) {
      els.paceBar.setAttribute("aria-valuenow", String(Math.round(pct)));
      els.paceBar.setAttribute("aria-valuetext", remaining > 0
        ? formatClock(remaining) + " of pace guide left"
        : "Pace guide used up — the clock is only a guide, keep going");
    }
    if (els.paceLabel) {
      els.paceLabel.textContent = remaining > 0
        ? "Pace guide · " + formatClock(remaining) + " left at 1 min per question"
        : "Pace guide used up · no limit, keep going";
    }
  }

  /* ---------- finishing & results ---------- */

  function finishRound(early) {
    if (!round || round.finished) return;
    stopQuizSpeech(true);
    clearResume();

    round.elapsed = Math.floor((Date.now() - round.startedAt) / 1000);
    stopTimer();
    round.finished = true;

    const review = [];
    round.items.forEach((item, index) => {
      const chosen = round.answers[index];
      if (early && chosen === null) return;
      let status = "skipped";
      if (chosen !== null) status = chosen === item.correctIndex ? "correct" : "wrong";
      review.push({ item, chosen, status, n: index + 1 });
    });

    if (!review.length) {
      round = null;
      showHome();
      return;
    }

    const correct = review.filter((entry) => entry.status === "correct").length;
    const wrong = review.filter((entry) => entry.status === "wrong").length;
    const skipped = review.filter((entry) => entry.status === "skipped").length;
    const scored = early ? review.length : round.items.length;
    const pct = scored ? Math.round((correct / scored) * 100) : 0;
    let newBest = false;

    if (!early && !round.isRetry && scored >= 5) {
      const key = round.subject.id + "|" + (round.faceMode || round.mode);
      const previous = bests[key];
      if (!previous || pct > previous.pct) {
        bests[key] = { pct, correct, total: scored, at: Date.now() };
        saveJSON(BEST_KEY, bests);
        newBest = true;
      }
    }

    round.review = review;
    round.result = {
      correct,
      wrong,
      skipped,
      scored,
      pct,
      early,
      endedByLives: Boolean(round.endedByLives),
      answered: round.answers.filter((answer) => answer !== null).length,
      newBest
    };
    round.filter = "all";

    applyAccent(round.subject.accent);
    els.viewQuiz.hidden = true;
    els.viewHome.hidden = true;
    els.viewResults.hidden = false;
    renderResults();
    window.scrollTo({ top: 0, behavior: "auto" });

    els.resultTitle.tabIndex = -1;
    els.resultTitle.focus({ preventScroll: true });
  }

  function resultCopy(pct, correct, scored) {
    if (pct === 100) {
      return {
        title: "Perfect paper. 🏆",
        message: scored === 1
          ? "That one is correct. Run a mixed round to keep the recall sharp."
          : "Every one of the " + scored + " questions is correct. Run a mixed round to keep the recall sharp."
      };
    }
    if (pct >= 85) {
      return {
        title: "Exam-ready. 🎯",
        message: "You answered " + correct + " of " + scored + " correctly. Skim the misses below, then move on to another paper."
      };
    }
    if (pct >= 70) {
      return {
        title: "Strong work. 💪",
        message: "A solid " + pct + "%. Tighten the topics below and this becomes comfortable exam territory."
      };
    }
    if (pct >= 55) {
      return {
        title: "Getting there. 📈",
        message: "You have the foundations. The review below is your shortlist for the next study block."
      };
    }
    return {
      title: "Worth another pass. 🔁",
      message: "Read the explanations below, then use Retry missed while it is still fresh."
    };
  }

  function renderResults() {
    const result = round.result;
    const copy = resultCopy(result.pct, result.correct, result.scored);

    els.resultsEyebrow.textContent =
      courseName(round.subject) + " · " + (round.face || faceLabel(round.faceMode)) + " complete";
    els.scorePct.textContent = result.pct + "%";
    els.scoreFraction.textContent = result.correct + " / " + result.scored;
    els.scoreRing.style.setProperty("--pct", String(result.pct));
    els.scoreRing.className = "score-ring" +
      (result.pct >= 70 ? "" : result.pct >= 50 ? " is-mid" : " is-weak");

    els.resultTitle.textContent = copy.title;
    let message = copy.message;
    if (result.endedByLives) {
      message = "You ran out of lives after " + result.answered + " of " + round.items.length + " questions. " + message;
    } else if (result.early) {
      message = "You ended early after " + result.answered + " of " + round.items.length + " questions. " + message;
    }
    if (result.skipped > 0) {
      message += " " + result.skipped + (result.skipped === 1 ? " question was" : " questions were") +
        " left blank, so " + (result.skipped === 1 ? "it counted" : "they counted") + " as zero.";
    }
    els.resultMessage.textContent = message;
    els.newBest.hidden = !result.newBest;

    els.statCorrect.textContent = result.correct;
    els.statWrong.textContent = result.wrong;
    els.statSkipped.textContent = result.skipped;
    els.statTime.textContent = formatClock(round.elapsed);

    const missed = round.review.filter((entry) => entry.status !== "correct");
    els.retryMissedBtn.hidden = missed.length === 0;
    els.shareMissedBtn.hidden = missed.length === 0;

    els.reviewSub.textContent =
      round.review.length + (round.review.length === 1 ? " question" : " questions") +
      " in this round · every answer explained.";

    renderTopicBreakdown();
    renderRoundDetails();
    renderReviewFilters();
    renderReviewList();
  }

  function renderTopicBreakdown() {
    const groups = new Map();
    round.review.forEach((entry) => {
      const item = entry.item;
      const key = item.subject.id + "|" + item.q.t;
      if (!groups.has(key)) {
        const label = (round.subject.id === "all" ? courseName(item.subject) + " · " : "") + item.q.t;
        groups.set(key, { label, correct: 0, total: 0 });
      }
      const group = groups.get(key);
      group.total += 1;
      if (entry.status === "correct") group.correct += 1;
    });

    const rows = Array.from(groups.values()).sort((a, b) => {
      const ratioA = a.correct / a.total;
      const ratioB = b.correct / b.total;
      if (ratioA !== ratioB) return ratioA - ratioB;
      return b.total - a.total;
    });

    if (!rows.length) {
      els.topicBreakdown.innerHTML = '<p class="empty-state">No topics to break down.</p>';
      return;
    }

    els.topicBreakdown.innerHTML = rows
      .map((row) => {
        const pct = Math.round((row.correct / row.total) * 100);
        const fillClass = pct >= 80 ? "is-strong" : pct >= 50 ? "is-mid" : "is-weak";
        return (
          '<div class="topic-row">' +
          '<div class="topic-head">' +
          '<span class="topic-name">' + esc(row.label) + "</span>" +
          '<span class="topic-score">' + row.correct + " / " + row.total + " · " + pct + "%</span>" +
          "</div>" +
          '<div class="topic-track"><div class="topic-fill ' + fillClass + '" style="width:' + pct + '%"></div></div>' +
          "</div>"
        );
      })
      .join("");
  }

  function renderRoundDetails() {
    const result = round.result;
    const topics = new Set(round.review.map((entry) => entry.item.q.t)).size;
    const pace = result.answered ? Math.round(round.elapsed / result.answered) : 0;
    const subjectLabel = courseName(round.subject);
    const modeLabel = round.mode === "study"
      ? "Practice (explanation after each question)"
      : (round.face || "Feedback at the end");

    const rows = [
      ["Course", subjectLabel],
      ["Mode", modeLabel],
      ["Round type", round.isRetry ? "Retry missed questions" : "Standard round"],
      ["Questions", result.early
        ? result.answered + " answered of " + round.items.length
        : result.scored + " scored"],
      ["Topics covered", String(topics)],
      ["Time", formatDuration(round.elapsed)],
      ["Pace", pace + "s per answered question"],
      ["Date", new Date(round.startedAt).toLocaleString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })]
    ];

    els.roundDetails.innerHTML = rows
      .map((row) => "<div><dt>" + esc(row[0]) + "</dt><dd>" + esc(row[1]) + "</dd></div>")
      .join("");
  }

  function renderReviewFilters() {
    const counts = {
      all: round.review.length,
      wrong: round.review.filter((entry) => entry.status === "wrong").length,
      skipped: round.review.filter((entry) => entry.status === "skipped").length
    };
    const definitions = [
      ["all", "All"],
      ["wrong", "❌ Incorrect"],
      ["skipped", "⬜ Skipped"]
    ];

    els.reviewFilters.innerHTML = definitions
      .map((definition) => {
        const key = definition[0];
        const active = round.filter === key;
        return (
          '<button type="button" class="filter-chip' + (active ? " is-active" : "") + '"' +
          ' data-filter="' + key + '" aria-pressed="' + (active ? "true" : "false") + '">' +
          definition[1] + " · " + counts[key] +
          "</button>"
        );
      })
      .join("");
  }

  function reviewStatusLabel(status) {
    if (status === "correct") return "Correct";
    if (status === "wrong") return "Incorrect";
    return "Skipped";
  }

  function typedReviewHTML(item, entry) {
    const mine = (round.typed[entry.n - 1] || "").trim();
    const expected = expectedAnswer(item);
    const accepted = ((item.q.ty && item.q.ty.accept) || [])
      .filter((candidate) => candidate && candidate !== expected);
    const stateClass = entry.status === "correct" ? " is-correct" : " is-wrong";
    const mark = entry.status === "correct"
      ? icon("i-check")
      : entry.status === "wrong"
        ? icon("i-x")
        : "";

    let html = '<div class="review-typed">';
    html +=
      '<div class="review-option' + stateClass + '">' +
      '<span class="review-option-letter">✎</span>' +
      '<span class="review-option-text">' +
      (mine ? "Your answer: " + esc(mine) : "Not answered") +
      "</span>" + mark + "</div>";
    if (entry.status !== "correct") {
      html +=
        '<div class="review-option is-correct">' +
        '<span class="review-option-letter">✓</span>' +
        '<span class="review-option-text">Expected: ' + esc(expected) + "</span>" +
        icon("i-check") + "</div>";
    }
    if (accepted.length) {
      html += '<p class="review-accepted">Also accepted: ' + esc(accepted.join(" · ")) + "</p>";
    }
    return html + "</div>";
  }

  function renderReviewList() {
    const filtered = round.review.filter((entry) => {
      return round.filter === "all" || entry.status === round.filter;
    });

    if (!filtered.length) {
      const message = round.filter === "wrong"
        ? "🎉 No incorrect answers. Nicely done."
        : round.filter === "skipped"
          ? "✨ Nothing was skipped."
          : "There is nothing to review.";
      els.reviewList.innerHTML = '<p class="empty-state">' + message + "</p>";
      return;
    }

    els.reviewList.innerHTML = filtered
      .map((entry) => {
        const item = entry.item;
        const topicLabel = round.subject.id === "all"
          ? courseName(item.subject) + " · " + item.q.t
          : item.q.t;

        const options = isTyped(item)
          ? typedReviewHTML(item, entry)
          : item.options
          .map((option, index) => {
            const isCorrect = index === item.correctIndex;
            const isChosen = entry.chosen === index;
            let className = "review-option";
            if (isCorrect) className += " is-correct";
            if (isChosen) className += " is-chosen";
            if (isChosen && !isCorrect) className += " is-wrong";

            let tag = "";
            if (isChosen) tag = '<span class="review-option-tag">Your answer</span>';
            else if (isCorrect) tag = '<span class="review-option-tag">Correct answer</span>';

            let mark = "";
            if (isCorrect) mark = icon("i-check");
            else if (isChosen) mark = icon("i-x");

            return (
              '<div class="' + className + '">' +
              '<span class="review-option-letter">' + LETTERS[index] + "</span>" +
              '<span class="review-option-text">' + esc(option.text) + "</span>" +
              tag + mark +
              "</div>"
            );
          })
          .join("");

        return (
          '<article class="review-item">' +
          '<div class="review-item-head">' +
          '<span class="review-index">Q' + entry.n + "</span>" +
          '<span class="review-topic">' + esc(topicLabel) + "</span>" +
          '<span class="review-status is-' + entry.status + '">' + reviewStatusLabel(entry.status) + "</span>" +
          "</div>" +
          '<h3 class="review-q">' + esc(item.q.q) + "</h3>" +
          '<div class="review-options">' + options + "</div>" +
          '<p class="review-explain">' + (item.q.e || "") + "</p>" +
          (questionFigure(item.q)
            ? '<figure class="q-figure review-figure">' + figureMarkup(questionFigure(item.q)) + "</figure>"
            : "") +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- flashcards ---------- */

  function startFlashcards() {
    const questions = getPool();
    const points = buildPointCards();
    if (!questions.length && !points.length) {
      showToast("Select at least one topic first.");
      return;
    }
    const count = effectiveCount(questions.length + points.length);
    if (!count) {
      showToast("Choose how many cards you want.");
      return;
    }

    const mixed = [];
    const longest = Math.max(questions.length, points.length);
    for (let index = 0; index < longest; index += 1) {
      if (points[index]) mixed.push(points[index]);
      if (questions[index]) mixed.push(questions[index]);
    }
    if (state.shuffleQuestions) shuffle(mixed);
    const items = mixed.slice(0, count).map((source) =>
      source.isPoint ? makePointItem(source) : makeItem(source.q, source.subject)
    );

    deck = {
      items,
      baseItems: items.slice(),
      index: 0,
      marks: new Array(items.length).fill(null),
      flipped: false,
      subject: currentSubject(),
      finished: false
    };

    state.mode = "flashcards";
    renderModes();
    applyAccent(deck.subject.accent);
    els.viewHome.hidden = true;
    els.viewQuiz.hidden = true;
    els.viewGuide.hidden = true;
    els.viewResults.hidden = true;
    els.viewFlashcards.hidden = false;
    els.cardsShell.hidden = false;
    els.cardsComplete.hidden = true;
    renderFlashcard();
    window.scrollTo({ top: 0, behavior: "auto" });
    saveResume();
  }

  const CLOZE_STOP = /\b(the|a|an|this|that|these|those|it|its|in|on|at|for|from|with|by|to|of|and|or|but|is|are|was|were|be|been|as|which|when|where|while|most|some|all|each|their|they|has|have|can|may|not|only|also|more|than|about|into|during|between|because|used|use)\b/i;

  function pickClozeTarget(text) {
    const unit = text.match(/\b\d+(?:[.,]\d+)?\s?(?:nm|cm|dm|mm|µm|°C|°|%|g\/100 mL|g|mg|mL|kg|M|mM|V|mV|kJ|kcal|seconds?|minutes?|hours?|days?|weeks?|months?|years?)\b/i);
    if (unit) return unit[0];
    const proper = text.match(/(?<!^)(?<!\. )[A-Z][a-z]{2,}/g);
    if (proper && proper.length) {
      const pick = proper.find((word) => !CLOZE_STOP.test(word) && !/^(Greek|Roman|Plant|Animal|Mineral)$/.test(word));
      if (pick) return pick;
    }
    const words = text.match(/[A-Za-z][A-Za-z-]{4,}/g) || [];
    const candidates = words.filter((word) => !CLOZE_STOP.test(word));
    candidates.sort((a, b) => b.length - a.length);
    return candidates[0] || "";
  }

  function clozePoint(text) {
    const source = String(text || "").trim();
    if (source.length < 12) return null;
    const target = pickClozeTarget(source);
    if (!target || target.length < 3) return null;
    const at = source.indexOf(target);
    if (at < 0) return null;
    return {
      prompt: "Fill in the blank: " + source.slice(0, at) + "_____" + source.slice(at + target.length),
      answer: target,
      detail: source
    };
  }

  function buildPointCards() {
    const subject = currentSubject();
    const selected = topicSelections.get(subject.id) || new Set();
    const topics = subject.topics.filter((topic) => selected.has(topic));
    const cards = [];
    const seen = new Set();

    topics.forEach((topic) => {
      const owner = subject.id === "all"
        ? rawSubjects.find((item) => item.topics.includes(topic))
        : subject;
      if (!owner) return;
      const key = owner.code + "|" + topic;
      const guideData = guideMap.get(key);
      if (!guideData) return;
      const lines = (guideData.points || []).concat(guideData.numbers || []);
      lines.forEach((line) => {
        const cloze = clozePoint(line);
        if (!cloze || seen.has(cloze.prompt)) return;
        seen.add(cloze.prompt);
        cards.push({
          isPoint: true,
          subject: owner,
          key: "point::" + key + "::" + cards.length,
          point: {
            prompt: cloze.prompt,
            answer: cloze.answer,
            detail: cloze.detail,
            topic,
            subjectId: owner.id,
            key
          }
        });
      });
    });
    return cards;
  }

  function makePointItem(source) {
    const point = source.point;
    return {
      q: { q: point.prompt, e: point.detail, t: point.topic, s: "" },
      subject: source.subject,
      key: source.key,
      options: [{ text: point.answer }],
      correctIndex: 0,
      isPoint: true,
      point
    };
  }

  function cardTopicLabel(item) {
    return (deck.subject.id === "all" ? courseName(item.subject) + " · " : "") + item.q.t;
  }

  function renderFlashcard() {
    if (!deck) return;
    const item = deck.items[deck.index];
    const figure = questionFigure(item.q);

    els.cardsSubjectPill.innerHTML = subjectIcon(item.subject.id, "pill-icon") + esc(courseName(item.subject));
    els.cardsSubjectPill.title = courseName(item.subject);
    els.cardTopic.textContent = cardTopicLabel(item);
    els.cardSource.textContent = "";
    els.cardSource.hidden = true;
    els.cardQuestion.textContent = item.q.q;
    if (els.cardKicker) els.cardKicker.textContent = item.isPoint ? "🃏 Key point" : "🃏 Question";
    els.cardAnswer.textContent = expectedAnswer(item);
    els.cardExplanation.textContent = item.isPoint ? "📌 " + (item.q.e || "") : (item.q.e || "");
    els.cardFigure.hidden = !figure;
    els.cardFigure.innerHTML = figure ? figureMarkup(figure) : "";
    els.cardBackSource.textContent = item.q.t;

    deck.flipped = false;
    els.flashcard.classList.remove("is-flipped");
    els.flashcard.setAttribute("aria-pressed", "false");
    faces().forEach((face, index) => {
      face.setAttribute("aria-hidden", index === 0 ? "false" : "true");
    });
    els.cardAgainBtn.disabled = true;
    els.cardGotBtn.disabled = true;
    els.cardPrevBtn.disabled = deck.index === 0;
    els.cardNextBtn.innerHTML =
      (deck.index === deck.items.length - 1 ? "Finish deck" : "Skip") + " " + icon("i-arrow-right");
    updateCardChrome();
  }

  function faces() {
    return Array.prototype.slice.call(els.flashcard.querySelectorAll(".flash-face"));
  }

  function updateCardChrome() {
    if (!deck) return;
    const total = deck.items.length;
    const marked = deck.marks.filter((mark) => mark !== null).length;
    const got = deck.marks.filter((mark) => mark === true).length;
    const again = deck.marks.filter((mark) => mark === false).length;
    const pct = Math.round((marked / total) * 100);

    els.cardsClock.textContent = marked + " / " + total;
    els.cardsProgressText.textContent = "Card " + (deck.index + 1) + " of " + total;
    els.cardsKnownText.textContent = got + " got it · " + again + " again";
    els.cardsProgressFill.style.width = pct + "%";
    els.cardsProgressBar.setAttribute("aria-valuenow", String(pct));
    els.cardsProgressBar.setAttribute("aria-valuetext", marked + " of " + total + " cards marked");
  }

  function flipCard() {
    if (!deck || deck.finished) return;
    deck.flipped = !deck.flipped;
    els.flashcard.classList.toggle("is-flipped", deck.flipped);
    els.flashcard.setAttribute("aria-pressed", deck.flipped ? "true" : "false");
    els.flashcard.setAttribute(
      "aria-label",
      deck.flipped ? "Flashcard answer — activate to flip back" : "Flashcard prompt — activate to flip"
    );
    faces().forEach((face, index) => {
      face.setAttribute("aria-hidden", deck.flipped ? (index === 0 ? "true" : "false") : index === 0 ? "false" : "true");
    });
    els.cardAgainBtn.disabled = !deck.flipped;
    els.cardGotBtn.disabled = !deck.flipped;
  }

  function nextUnmarked(from) {
    const total = deck.items.length;
    for (let step = 1; step <= total; step += 1) {
      const index = (from + step) % total;
      if (deck.marks[index] === null) {
        deck.index = index;
        renderFlashcard();
        scrollCardsTop();
        return;
      }
    }
    finishDeck(false);
  }

  function markCard(value) {
    if (!deck || deck.finished) return;
    if (!deck.flipped) {
      showToast("Flip the card before marking it.");
      return;
    }
    deck.marks[deck.index] = value;
    updateCardChrome();
    saveResume();
    if (deck.marks.every((mark) => mark !== null)) {
      finishDeck(false);
      return;
    }
    nextUnmarked(deck.index);
  }

  function goNextCard() {
    if (!deck || deck.finished) return;
    if (deck.index === deck.items.length - 1) {
      const unmarked = deck.marks.filter((mark) => mark === null).length;
      if (unmarked > 0) {
        askConfirm({
          title: "Finish this deck?",
          message:
            unmarked + (unmarked === 1 ? " card is" : " cards are") +
            " still unmarked. " + (unmarked === 1 ? "It will count" : "They will count") +
            " as skipped.",
          confirmText: "Finish deck",
          cancelText: "Keep flipping"
        }).then((confirmed) => {
          if (confirmed) finishDeck(true);
        });
      } else {
        finishDeck(false);
      }
      return;
    }
    deck.index += 1;
    renderFlashcard();
    scrollCardsTop();
    saveResume();
  }

  function goPrevCard() {
    if (!deck || deck.index === 0) return;
    deck.index -= 1;
    renderFlashcard();
    scrollCardsTop();
    saveResume();
  }

  function scrollCardsTop() {
    if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    }
  }

  function finishDeck(early) {
    if (!deck || deck.finished) return;
    clearResume();
    deck.finished = true;

    const total = deck.items.length;
    const got = deck.marks.filter((mark) => mark === true).length;
    const again = deck.marks.filter((mark) => mark === false).length;
    const skipped = deck.marks.filter((mark) => mark === null).length;
    const pct = total ? Math.round((got / total) * 100) : 0;

    let title = "Keep these in rotation. 🔁";
    let message = "Run the Again deck while the explanations are still fresh.";
    if (pct === 100) {
      title = "Deck mastered. 🏆";
      message = "Every card was marked Got it. Run the deck again later to keep the recall sharp.";
    } else if (pct >= 70) {
      title = "Good recall. 🎯";
      message = "You marked " + got + " of " + total + " cards Got it. A quick pass over the Again cards will finish the job.";
    } else if (pct >= 50) {
      title = "Coming together. 📈";
      message = "You marked " + got + " of " + total + " cards Got it. The Again deck is your shortlist for the next pass.";
    }
    if (early) {
      message = "You ended early after " + (total - skipped) + " of " + total + " cards. " + message;
    }
    if (skipped > 0) {
      message += " " + skipped + (skipped === 1 ? " card was" : " cards were") + " left unmarked.";
    }

    els.cardsShell.hidden = true;
    els.cardsComplete.hidden = false;
    els.cardsDoneTitle.textContent = title;
    els.cardsDoneMessage.textContent = message;
    els.doneGot.textContent = got;
    els.doneAgain.textContent = again;
    els.doneSkipped.textContent = skipped;
    els.reviewAgainBtn.hidden = again === 0;
    els.reviewAgainBtn.textContent = "🔁 Review " + again + " again card" + (again === 1 ? "" : "s");
    els.cardsComplete.scrollIntoView({ behavior: "auto", block: "start" });
    els.cardsDoneTitle.tabIndex = -1;
    els.cardsDoneTitle.focus({ preventScroll: true });
  }

  function reviewAgainCards() {
    if (!deck) return;
    const items = deck.items.filter((item, index) => deck.marks[index] === false);
    if (!items.length) {
      showToast("No cards were marked Again.");
      return;
    }
    const subject = deck.subject;
    deck = {
      items,
      baseItems: items.slice(),
      index: 0,
      marks: new Array(items.length).fill(null),
      flipped: false,
      subject,
      finished: false
    };
    els.cardsShell.hidden = false;
    els.cardsComplete.hidden = true;
    renderFlashcard();
    scrollCardsTop();
    saveResume();
  }

  function restartDeck() {
    if (!deck) return;
    const items = deck.baseItems.slice();
    const subject = deck.subject;
    deck = {
      items,
      baseItems: items.slice(),
      index: 0,
      marks: new Array(items.length).fill(null),
      flipped: false,
      subject,
      finished: false
    };
    els.cardsShell.hidden = false;
    els.cardsComplete.hidden = true;
    renderFlashcard();
    scrollCardsTop();
    saveResume();
  }

  function exitCards() {
    if (!deck || deck.finished) {
      showHome();
      return;
    }
    const marked = deck.marks.filter((mark) => mark !== null).length;
    if (marked === 0) {
      showHome();
      return;
    }
    askConfirm({
      title: "End this deck?",
      message:
        "You have marked " + marked + " of " + deck.items.length +
        " cards. You will see the deck summary, but it is not saved.",
      confirmText: "End deck",
      cancelText: "Keep flipping"
    }).then((confirmed) => {
      if (confirmed) finishDeck(true);
    });
  }

  /* ---------- study guide ---------- */

  function buildGuideTopics() {
    const pool = getPool();
    const seen = new Set();
    const topics = [];
    pool.forEach((entry) => {
      const key = entry.subject.code + "|" + entry.q.t;
      if (seen.has(key)) return;
      const data = guideMap.get(key);
      if (!data) return;
      seen.add(key);
      topics.push({ key, data, notes: guideNoteMap.get(key) || [], subject: entry.subject });
    });
    return topics;
  }

  function openGuide(options) {
    const topics = buildGuideTopics();
    if (!topics.length) {
      showToast("No guide sections match this selection yet.");
      return;
    }
    const opts = options || {};
    guide = {
      topics,
      mode: opts.mode === "all" ? "all" : "topic",
      index: Math.max(0, Math.min(Number(opts.index) || 0, topics.length - 1)),
      mixed: state.subjectId === "all"
    };
    applyAccent(topics[guide.index].subject.accent);
    els.viewHome.hidden = true;
    els.viewQuiz.hidden = true;
    els.viewFlashcards.hidden = true;
    els.viewResults.hidden = true;
    els.viewGuide.hidden = false;
    renderGuide();
    if (opts.scrollY) {
      const target = opts.scrollY;
      window.scrollTo({ top: 0, behavior: "auto" });
      window.requestAnimationFrame(() => window.scrollTo({ top: target, behavior: "auto" }));
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    saveResume();
  }

  function renderGuide() {
    if (!guide) return;
    const current = guide.topics[guide.index] || guide.topics[0];
    els.guideSubjectPill.innerHTML = guide.mixed
      ? subjectIcon("all", "pill-icon") + "All courses"
      : subjectIcon(current.subject.id, "pill-icon") + esc(courseName(current.subject));
    els.guideSubjectPill.title = current.subject.title;
    renderGuideToc();
    renderGuideContent();
  }

  function renderGuideToc() {
    if (!guide) return;
    els.guideTopicCount.textContent = guide.topics.length + (guide.topics.length === 1 ? " topic" : " topics");
    let html = "";
    let lastSubject = null;

    guide.topics.forEach((topic, index) => {
      if (guide.mixed && (!lastSubject || lastSubject.id !== topic.subject.id)) {
        html +=
          '<p class="guide-toc-group">' + subjectIcon(topic.subject.id, "toc-icon") + esc(courseName(topic.subject)) + "</p>";
        lastSubject = topic.subject;
      }
      const active = guide.mode === "topic" && guide.index === index;
      html +=
        '<button type="button" class="guide-toc-item' + (active ? " is-active" : "") + '"' +
        ' data-index="' + index + '" aria-current="' + (active ? "true" : "false") + '">' +
        '<span class="guide-toc-num">' + (index + 1) + "</span>" +
        '<span class="guide-toc-title">' + esc(topic.data.title) + "</span>" +
        "</button>";
    });
    els.guideToc.innerHTML = html;

    Array.prototype.forEach.call(document.querySelectorAll("[data-guide-view]"), (button) => {
      const active = button.dataset.guideView === guide.mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function guideNoteHTML(notes) {
    if (!notes || !notes.length) return "";
    const sections = notes
      .map((note) => {
        const paragraphs = String(note.p || "")
          .split(/\n{2,}/)
          .map((text) => text.trim())
          .filter(Boolean)
          .map((text) => '<p class="guide-note-p">' + esc(text) + "</p>")
          .join("");
        const list = Array.isArray(note.list) && note.list.length
          ? '<ul class="guide-note-list">' +
            note.list.map((item) => "<li>" + esc(item) + "</li>").join("") +
            "</ul>"
          : "";
        let table = "";
        if (note.table && Array.isArray(note.table.rows) && note.table.rows.length) {
          const head = Array.isArray(note.table.head) && note.table.head.length
            ? "<thead><tr>" +
              note.table.head.map((cell) => "<th>" + esc(cell) + "</th>").join("") +
              "</tr></thead>"
            : "";
          const body = "<tbody>" +
            note.table.rows
              .map(
                (row) =>
                  "<tr>" + row.map((cell) => "<td>" + esc(cell) + "</td>").join("") + "</tr>"
              )
              .join("") +
            "</tbody>";
          table =
            '<div class="guide-note-table">' +
            "<table>" +
            head +
            body +
            "</table>" +
            "</div>";
        }
        if (!paragraphs && !list && !table) return "";
        return (
          '<section class="guide-note">' +
          "<h2>" + esc(note.h || "") + "</h2>" +
          paragraphs +
          list +
          table +
          "</section>"
        );
      })
      .join("");
    if (!sections) return "";
    return (
      '<section class="guide-notes">' +
      '<p class="guide-note-kicker">📝 The note</p>' +
      sections +
      "</section>"
    );
  }

  function guideSectionHTML(topic, index) {
    const data = topic.data;
    const numbers = (data.numbers || []).filter((entry) => /\d/.test(entry));
    const points = (data.points || [])
      .map((point) => "<li>" + esc(point) + "</li>")
      .join("");
    const traps = (data.traps || [])
      .map((trap) => "<li>" + esc(trap) + "</li>")
      .join("");
    const numberItems = numbers.map((entry) => "<li>" + esc(entry) + "</li>").join("");

    return (
      '<article class="guide-section" id="guide-sec-' + index + '">' +
      '<header class="guide-section-head">' +
      '<p class="eyebrow"><span class="eyebrow-line"></span> ' + subjectIcon(topic.subject.id, "eyebrow-icon") +
      esc(courseName(topic.subject)) + " · Topic " + (index + 1) + " of " + guide.topics.length + "</p>" +
      "<h1>" + esc(data.title) + "</h1>" +
      '<p class="guide-intro">' + esc(data.intro) + "</p>" +
      "</header>" +
      (data.figure
        ? '<figure class="q-figure guide-figure">' + figureMarkup(data.figure) + "</figure>"
        : "") +
      guideNoteHTML(topic.notes) +
      '<section class="guide-block"><h2>🔑 Quick recall</h2><ul class="guide-list">' + points + "</ul></section>" +
      (traps
        ? '<section class="guide-block is-traps"><h2>⚠️ Don\'t mix these up</h2><ul class="guide-list">' + traps + "</ul></section>"
        : "") +
      (numberItems
        ? '<section class="guide-block is-numbers"><h2>🔢 Numbers &amp; values</h2><ul class="guide-list">' + numberItems + "</ul></section>"
        : "") +
      '<footer class="guide-section-foot">' + subjectIcon(topic.subject.id, "eyebrow-icon") +
      esc(courseName(topic.subject)) + "</footer>" +
      "</article>"
    );
  }

  function guidePagerHTML() {
    const prevDisabled = guide.index === 0 ? " disabled" : "";
    const nextDisabled = guide.index === guide.topics.length - 1 ? " disabled" : "";
    return (
      '<div class="guide-pager">' +
      '<button type="button" class="btn btn-ghost" data-guide-prev' + prevDisabled + ">" +
      icon("i-arrow-left") + " Previous topic</button>" +
      '<button type="button" class="btn btn-ghost" data-guide-view="all">📚 Read all instead</button>' +
      '<button type="button" class="btn btn-primary" data-guide-next' + nextDisabled + ">Next topic " +
      icon("i-arrow-right") + "</button>" +
      "</div>"
    );
  }

  /* Flag the guide as reader-ready (drives the pointer affordance in CSS)
     and, in single-topic mode, wrap the visible section's words up front
     so every word is hoverable and tappable before reading starts. In
     "all" mode the words are wrapped on demand by the tap handler, which
     keeps rendering 66 sections cheap. Tables are left to spokenForTable,
     which wraps their cells itself. */
  function markGuideReaderReady() {
    els.guideContent.classList.toggle("has-reader", speechSupported());
    if (!speechSupported() || !guide || guide.mode === "all") return;
    speechQueueForGuide().forEach((element) => {
      if (element.tagName !== "TABLE") wrapSpeechWords(element);
    });
  }

  function renderGuideContent() {
    if (!guide) return;
    stopGuideSpeech(true);
    if (guide.mode === "all") {
      let html =
        '<div class="guide-all-intro panel">' +
        '<p class="eyebrow">📚 Read all</p>' +
        "<h1>" + guide.topics.length + (guide.topics.length === 1 ? " topic," : " topics,") + " start to finish</h1>" +
        "<p>Scroll straight through, or use the topic list to jump ahead. Every section keeps its figure, key ideas and traps together.</p>" +
        "</div>";
      html += guide.topics.map((topic, index) => guideSectionHTML(topic, index)).join("");
      html +=
        '<div class="guide-end"><p>✅ You have reached the end of the guide.</p>' +
        '<div class="guide-end-actions">' +
        '<button type="button" class="btn btn-ghost" data-guide-topic="0">Back to one topic</button>' +
        '<button type="button" class="btn btn-primary" data-guide-print>🖨️ Print all</button>' +
        "</div></div>";
      els.guideContent.innerHTML = html;
      markGuideReaderReady();
      return;
    }

    els.guideContent.innerHTML =
      guideSectionHTML(guide.topics[guide.index], guide.index) + guidePagerHTML();
    markGuideReaderReady();
  }

  function goGuideTopic(index) {
    if (!guide) return;
    const next = Math.max(0, Math.min(index, guide.topics.length - 1));
    guide.mode = "topic";
    guide.index = next;
    applyAccent(guide.topics[next].subject.accent);
    renderGuide();
    window.scrollTo({ top: 0, behavior: "auto" });
    saveResume();
  }

  function setGuideMode(mode) {
    if (!guide) return;
    guide.mode = mode === "all" ? "all" : "topic";
    renderGuide();
    window.scrollTo({ top: 0, behavior: "auto" });
    saveResume();
  }

  function printGuide() {
    if (!guide) return;
    guide.mode = "all";
    renderGuide();
    showToast("🖨️ Opening the print view — choose a printer or Save as PDF.");
    window.setTimeout(() => window.print(), 320);
  }

  function exitGuide() {
    showHome();
  }

  /* ---------- read aloud ---------- */

  const guideVoices = new Map();

  function speechSupported() {
    return (
      typeof window.speechSynthesis !== "undefined" &&
      typeof window.SpeechSynthesisUtterance !== "undefined"
    );
  }

  /* ---------- shared voice settings & text prep ---------- */

  const voiceSettings = (() => {
    const saved = loadJSON(VOICE_KEY, {});
    const rate = saved && Number(saved.rate);
    return { rate: [0.75, 1, 1.25, 1.5].includes(rate) ? rate : 1 };
  })();

  function currentVoiceRate() {
    return voiceSettings.rate || 1;
  }

  function applyVoiceRate(rate, source) {
    const value = Number(rate);
    if (![0.75, 1, 1.25, 1.5].includes(value)) return;
    voiceSettings.rate = value;
    saveJSON(VOICE_KEY, { rate: value });
    [els.guideRate, els.quizRate, els.audioBarRate].forEach((select) => {
      if (select && select !== source) select.value = String(value);
    });
    if (source) source.value = String(value);
    /* A speed change mid-reading re-times the word highlight fallback. */
    if (typeof restartGuidePacer === "function") restartGuidePacer();
    if (typeof restartQuizPacer === "function") restartQuizPacer();
  }

  function syncVoiceRateSelects() {
    [els.guideRate, els.quizRate, els.audioBarRate].forEach((select) => {
      if (select) select.value = String(currentVoiceRate());
    });
  }

  const SUBSCRIPT_DIGITS = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  const SUPERSCRIPT_DIGITS = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };

  /* ---------- tables, spoken row by row ---------- */

  /* Spoken lines for a table: announce the size, then read each data row
     as "Row N: <header>: <value>, <header>: <value>." Empty cells are
     skipped; columns without a header fall back to "Column N". */
  function speechLinesForTable(headers, rows) {
    const head = (headers || []).map((cell) =>
      String(cell == null ? "" : cell).replace(/\s+/g, " ").trim()
    );
    const body = (rows || [])
      .map((row) => (row || []).map((cell) =>
        String(cell == null ? "" : cell).replace(/\s+/g, " ").trim()
      ))
      .filter((row) => row.some((cell) => cell));
    if (!body.length) return "";
    const cols = Math.max(head.length, ...body.map((row) => row.length));
    if (!cols) return "";
    const lines = [
      "Table with " + body.length + (body.length === 1 ? " row" : " rows") +
      " and " + cols + (cols === 1 ? " column." : " columns.")
    ];
    body.forEach((row, index) => {
      const parts = [];
      for (let col = 0; col < cols; col += 1) {
        if (!row[col]) continue;
        parts.push((head[col] || "Column " + (col + 1)) + ": " + row[col]);
      }
      if (parts.length) lines.push("Row " + (index + 1) + ": " + parts.join(", ") + ".");
    });
    return lines.join(" ");
  }

  /* Split a rendered table element into header labels + body cell elements. */
  function parseTableElement(table) {
    const cellText = (cell) => cell.textContent.replace(/\s+/g, " ").trim();
    let headers = [];
    const headRow = table.querySelector("thead tr");
    if (headRow) headers = Array.prototype.map.call(headRow.children, cellText);
    let rowEls = Array.prototype.slice.call(table.querySelectorAll("tbody tr"));
    if (!rowEls.length) {
      rowEls = Array.prototype.slice.call(table.querySelectorAll("tr"));
      if (!headRow && rowEls.length && rowEls[0].querySelector("th")) {
        headers = Array.prototype.map.call(rowEls[0].children, cellText);
        rowEls = rowEls.slice(1);
      } else if (headRow) {
        rowEls = rowEls.filter((tr) => tr !== headRow);
      }
    }
    return {
      headers,
      rows: rowEls.map((tr) => Array.prototype.slice.call(tr.children))
    };
  }

  /* Replace any HTML tables in a markup string with their spoken lines and
     return the plain text of the whole string. */
  function expandHtmlTables(text) {
    const host = document.createElement("div");
    host.innerHTML = text;
    Array.prototype.forEach.call(host.querySelectorAll("table"), (table) => {
      const parsed = parseTableElement(table);
      const lines = speechLinesForTable(
        parsed.headers,
        parsed.rows.map((row) => row.map((cell) => cell.textContent))
      );
      table.replaceWith(document.createTextNode(" " + lines + " "));
    });
    return host.textContent;
  }

  /* Markdown pipe tables (a run of 2+ lines carrying 2+ pipes, with an
     optional |---|---| separator row) become spoken lines too. A single
     pipe-bearing line, like a Daniell cell "Zn | Zn2+ || Cu2+ | Cu", is
     notation, not a table, and is left untouched. */
  function expandMarkdownTables(text) {
    const isPipeRow = (line) => {
      const trimmed = line.trim();
      return trimmed.includes("|") && (trimmed.match(/\|/g) || []).length >= 2;
    };
    const isSeparator = (line) => {
      const trimmed = line.trim();
      return trimmed.includes("-") && /^\|?[\s:|-]+\|?$/.test(trimmed);
    };
    const lines = String(text).split("\n");
    const out = [];
    let index = 0;
    while (index < lines.length) {
      if (
        isPipeRow(lines[index]) &&
        index + 1 < lines.length &&
        (isPipeRow(lines[index + 1]) || isSeparator(lines[index + 1]))
      ) {
        const block = [];
        while (index < lines.length && (isPipeRow(lines[index]) || isSeparator(lines[index]))) {
          block.push(lines[index]);
          index += 1;
        }
        const rows = block
          .filter((line) => !isSeparator(line))
          .map((line) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
        if (rows.length >= 2) {
          out.push(speechLinesForTable(rows[0], rows.slice(1)));
          continue;
        }
        out.push(...block);
        continue;
      }
      out.push(lines[index]);
      index += 1;
    }
    return out.join("\n");
  }

  function cleanSpeechText(value) {
    let text = String(value == null ? "" : value);
    if (/<table[\s>]/i.test(text)) {
      text = expandHtmlTables(text);
    } else {
      text = text.replace(/<[^>]*>/g, " ");
      const scratch = document.createElement("textarea");
      scratch.innerHTML = text;
      text = scratch.value;
    }
    text = expandMarkdownTables(text);
    text = text
      .replace(/°C/g, " degrees Celsius ")
      .replace(/°F/g, " degrees Fahrenheit ")
      .replace(/→|⟶/g, " gives ")
      .replace(/↔|⇌/g, " in equilibrium with ")
      .replace(/↑/g, " increases ")
      .replace(/↓/g, " decreases ")
      .replace(/≤/g, " at most ")
      .replace(/≥/g, " at least ")
      .replace(/±/g, " plus or minus ")
      .replace(/×/g, " by ")
      .replace(/÷/g, " divided by ")
      .replace(/Δ/g, " delta ")
      .replace(/%/g, " percent ")
      .replace(/&/g, " and ")
      .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => SUBSCRIPT_DIGITS[ch] || ch)
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (ch) => SUPERSCRIPT_DIGITS[ch] || ch)
      .replace(/⁻/g, "-")
      .replace(/\s+/g, " ")
      .trim();
    return text;
  }

  /* Split into sentence sized chunks (keeps Chrome happy on long text). */
  function splitSpeechChunks(text) {
    const source = String(text || "");
    const chunks = [];
    const pattern = /[^.!?;:\n]+(?:[.!?;:]+["')\]]*)?\s*/g;
    let match;
    while ((match = pattern.exec(source))) {
      if (!match[0]) break;
      if (!match[0].trim()) continue;
      let start = match.index;
      let piece = match[0];
      while (piece.trim().length > 200) {
        const cut = piece.lastIndexOf(" ", 200);
        const at = cut > 60 ? cut : 200;
        chunks.push({ start, text: piece.slice(0, at) });
        start += at;
        piece = piece.slice(at);
      }
      if (piece.trim()) chunks.push({ start, text: piece });
    }
    return chunks.filter((chunk) => chunk.text.trim().length > 0);
  }

  /* ---------- word highlight timing fallback ----------

     Some voices and browsers never fire utterance boundary events, so the
     word highlight also runs on an estimated clock: at rate 1 speech runs
     at roughly 14 characters per second, and each word owns a slice of the
     chunk duration proportional to its character offset. The moment a real
     boundary event arrives the readers stop the pacer and let the browser
     drive the highlight instead. */
  const SPEECH_CHARS_PER_SECOND = 14;

  function startWordPacer(args) {
    const tokens = (args.tokens || []).filter(
      (token) => token.end > args.fromChar && token.start < args.toChar
    );
    if (!tokens.length) return null;
    const span = Math.max(1, args.toChar - args.fromChar);
    const rate = currentVoiceRate() || 1;
    const duration = (span / SPEECH_CHARS_PER_SECOND / rate) * 1000;
    const startedAt = Date.now();
    let current = null;
    let stopped = false;
    const timer = window.setInterval(() => {
      if (stopped) return;
      const elapsed = Date.now() - startedAt;
      let target = null;
      for (let index = 0; index < tokens.length; index += 1) {
        const at = ((tokens[index].start - args.fromChar) / span) * duration;
        if (at <= elapsed) target = tokens[index];
        else break;
      }
      if (target && target !== current) {
        current = target;
        args.onWord(target);
      }
      if (elapsed > duration + 300) stop();
    }, 60);
    function stop() {
      if (stopped) return;
      stopped = true;
      window.clearInterval(timer);
    }
    return { stop };
  }

  function stopWordPacer(holder) {
    if (holder && holder.pacer) {
      holder.pacer.stop();
      holder.pacer = null;
    }
  }

  const FRENCH_MARKERS = /\b(le|la|les|des|du|une|est|vous|nous|dans|avec|pour|que|qui|cette|ces|aux|pas|plus|sur|par|sont|être|avoir|ne|mais|comme|tout|aussi|votre|notre|leur|ses|son|sa|au|je|tu|ils|elles|on|se|ce|cet)\b/gi;
  const ENGLISH_MARKERS = /\b(the|and|is|are|of|to|in|that|this|with|for|you|your|it|as|be|or|an|not|but|from|they|we|have|has|was|were|will|can|use|used|when|which|what|how|more|than|there|their|its)\b/gi;

  function looksFrench(text) {
    const sample = String(text || "").slice(0, 400);
    const french = (sample.match(FRENCH_MARKERS) || []).length;
    const english = (sample.match(ENGLISH_MARKERS) || []).length;
    return french > 0 && french * 1.5 >= english;
  }

  function guideTopicFor(element) {
    if (!guide || !guide.topics) return null;
    let index = guide.index;
    const section = element && element.closest ? element.closest(".guide-section") : null;
    if (section) {
      const parsed = Number(String(section.id || "").replace("guide-sec-", ""));
      if (Number.isFinite(parsed)) index = parsed;
    }
    return guide.topics[index] || null;
  }

  function guideSpeechLang(element) {
    const topic = guideTopicFor(element);
    if (!topic || !topic.subject || topic.subject.id !== "kaf103") return "en-GB";
    return looksFrench(element && element.textContent) ? "fr-FR" : "en-GB";
  }

  function pickGuideVoice(lang) {
    const wanted = lang || "en-GB";
    if (guideVoices.has(wanted)) return guideVoices.get(wanted);
    if (!speechSupported()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    let chosen = null;
    if (wanted === "fr-FR") {
      const french = voices.filter((voice) => /^fr[-_]/i.test(voice.lang || ""));
      chosen =
        french.find((voice) => /google/i.test(voice.name || "")) ||
        french.find((voice) => /natural/i.test(voice.name || "")) ||
        french.find((voice) => /^fr[-_]FR/i.test(voice.lang || "") && /amelie|amélie|audrey|denise|henri|thomas/i.test(voice.name || "")) ||
        french.find((voice) => /^fr[-_]FR/i.test(voice.lang || "")) ||
        french[0];
    } else {
      const english = voices.filter((voice) => /^en[-_]/i.test(voice.lang || ""));
      const british = english.filter((voice) => /^en[-_]GB/i.test(voice.lang || ""));
      chosen =
        english.find((voice) => /google us english/i.test(voice.name || "")) ||
        english.find((voice) => /^en[-_]US/i.test(voice.lang || "") && /natural/i.test(voice.name || "")) ||
        english.find((voice) => /natural/i.test(voice.name || "")) ||
        english.find((voice) => /google uk english female/i.test(voice.name || "")) ||
        british.find((voice) => /female|sonia|libby|hazel|serena|kate/i.test(voice.name || "")) ||
        british[0] ||
        english.find((voice) => /^en[-_]US/i.test(voice.lang || "")) ||
        english[0];
    }
    if (chosen) guideVoices.set(wanted, chosen);
    return chosen;
  }

  /* The elements the guide reader reads, in reading order. Shared by the
     queue builder and the tap-a-word click handler so both always agree
     on what counts as readable content. */
  const GUIDE_SPEECH_SELECTOR = [
    ".guide-all-intro h1",
    ".guide-all-intro p",
    ".guide-section-head h1",
    ".guide-intro",
    ".guide-note h2",
    ".guide-note-p",
    ".guide-note-list li",
    ".guide-note-table table",
    ".guide-block h2",
    ".guide-block li",
    ".guide-figure figcaption"
  ].join(", ");

  function speechQueueForGuide() {
    if (!guide) return [];
    const scope = guide.mode === "all"
      ? els.guideContent
      : els.guideContent.querySelector(".guide-section");
    if (!scope) return [];
    return Array.prototype.slice.call(scope.querySelectorAll(GUIDE_SPEECH_SELECTOR)).filter((element) => {
      return element.textContent.replace(/\s+/g, " ").trim().length > 1;
    });
  }

  function wrapSpeechWords(element) {
    if (
      element.dataset.ttsWrapped === "true" &&
      element._ttsSpoken &&
      element._ttsSpoken.raw === element.textContent
    ) {
      return element._ttsSpoken;
    }
    const text = element.textContent;
    const fragment = document.createDocumentFragment();
    const tokens = [];
    const allWords = [];
    let spoken = "";
    const pattern = /\S+/g;
    let match;
    let cursor = 0;

    while ((match = pattern.exec(text))) {
      if (match.index > cursor) {
        fragment.appendChild(document.createTextNode(text.slice(cursor, match.index)));
      }
      const span = document.createElement("span");
      span.className = "tts-word";
      span.textContent = match[0];
      fragment.appendChild(span);
      allWords.push({ text: match[0], span });
      if (/[0-9A-Za-z\u00C0-\u024F\u0370-\u03FF]/.test(match[0])) {
        if (spoken) spoken += " ";
        tokens.push({ start: spoken.length, end: spoken.length + match[0].length, span });
        spoken += match[0];
      }
      cursor = match.index + match[0].length;
    }
    if (cursor < text.length) fragment.appendChild(document.createTextNode(text.slice(cursor)));

    element.innerHTML = "";
    element.appendChild(fragment);
    element.dataset.ttsWrapped = "true";
    element._ttsSpoken = { text: spoken, tokens, allWords, raw: text };
    return element._ttsSpoken;
  }

  function tokenAt(tokens, charIndex) {
    if (!tokens.length) return null;
    for (let index = 0; index < tokens.length; index += 1) {
      if (charIndex < tokens[index].end) return tokens[index];
    }
    return tokens[tokens.length - 1];
  }

  /* Spoken form of a rendered table, with word tokens aligned to the cell
     word spans so the highlight can walk the table cell by cell. The
     announcement, row labels and repeated headers are virtual words: they
     occupy space in the spoken text but carry no span, which simply clears
     the word highlight while they are read. */
  function spokenForTable(table) {
    if (table._ttsSpoken) return table._ttsSpoken;
    const parsed = parseTableElement(table);
    const headers = parsed.headers;
    const rows = parsed.rows.filter((row) =>
      row.some((cell) => cell.textContent.replace(/\s+/g, " ").trim())
    );
    if (!rows.length) {
      table._ttsSpoken = { text: "", tokens: [] };
      return table._ttsSpoken;
    }
    const cols = Math.max(headers.length, ...rows.map((row) => row.length));
    const segments = [];
    const pushWords = (text, span) => {
      String(text).split(/\s+/).filter(Boolean).forEach((word) => {
        segments.push({ word, span: span || null });
      });
    };
    const pushSuffix = (suffix) => {
      if (segments.length) segments[segments.length - 1].word += suffix;
    };
    pushWords(
      "Table with " + rows.length + (rows.length === 1 ? " row" : " rows") +
      " and " + cols + (cols === 1 ? " column" : " columns")
    );
    pushSuffix(".");
    rows.forEach((row, rowIndex) => {
      const cells = [];
      row.forEach((cell, colIndex) => {
        const cellSpoken = wrapSpeechWords(cell);
        if (cellSpoken.tokens.length) cells.push({ colIndex, cellSpoken });
      });
      if (!cells.length) return;
      pushWords("Row " + (rowIndex + 1));
      pushSuffix(":");
      cells.forEach((entry, position) => {
        pushWords(headers[entry.colIndex] || "Column " + (entry.colIndex + 1));
        pushSuffix(":");
        entry.cellSpoken.tokens.forEach((token) => {
          segments.push({
            word: entry.cellSpoken.text.slice(token.start, token.end),
            span: token.span
          });
        });
        pushSuffix(position === cells.length - 1 ? "." : ",");
      });
    });
    let text = "";
    const tokens = [];
    segments.forEach((segment, index) => {
      if (index) text += " ";
      const start = text.length;
      text += segment.word;
      tokens.push({ start, end: text.length, span: segment.span });
    });
    table._ttsSpoken = { text, tokens };
    return table._ttsSpoken;
  }

  function spokenForElement(element) {
    if (element.tagName === "TABLE") return spokenForTable(element);
    return wrapSpeechWords(element);
  }

  function markSpeechWord(token) {
    if (!speech || !token) return;
    if (!token.span) {
      /* Virtual word (a table label, a spoken prefix): nothing on the page
         to light up, so the previous word simply goes dark. */
      if (speech.activeWord) {
        speech.activeWord.classList.remove("is-speaking");
        speech.activeWord = null;
      }
      return;
    }
    if (speech.activeWord === token.span) return;
    if (speech.activeWord) speech.activeWord.classList.remove("is-speaking");
    token.span.classList.add("is-speaking");
    speech.activeWord = token.span;
    if (!speech.follow) return;

    const rect = token.span.getBoundingClientRect();
    const bottomLimit = window.innerHeight - 130;
    if (rect.top >= 90 && rect.bottom <= bottomLimit) return;
    if (rect.top < 90) return;
    const target = window.scrollY + rect.top - window.innerHeight * 0.45;
    if (target > window.scrollY + 2) {
      window.scrollTo({ top: target, behavior: "auto" });
    }
  }

  function clearSpeechMark() {
    if (speech && speech.activeWord) {
      speech.activeWord.classList.remove("is-speaking");
      speech.activeWord = null;
      return;
    }
    Array.prototype.forEach.call(document.querySelectorAll(".tts-word.is-speaking"), (word) => {
      word.classList.remove("is-speaking");
    });
  }

  function guideSpeechStatus() {
    if (!speech) {
      els.guideListenStatus.textContent = "Reads every heading and paragraph aloud, highlighting each word. Tip: tap any word to start reading from there.";
      return;
    }
    if (speech.status === "playing") {
      const current = speech.queue[speech.index];
      const section = current && current.closest ? current.closest(".guide-section") : null;
      const title = section ? section.querySelector(".guide-section-head h1") : null;
      const where = title ? "Reading: " + title.textContent.trim() : "Reading the note…";
      els.guideListenStatus.textContent = speech.follow
        ? where
        : where + " Scroll follow is off — tap Follow to jump back to the highlighted word.";
      return;
    }
    if (speech.status === "paused") {
      els.guideListenStatus.textContent = "Paused. Scroll freely, then tap Resume to carry on from the highlighted word.";
      return;
    }
    if (speech.status === "done") {
      els.guideListenStatus.textContent = "Finished this note. Tap Read aloud to hear it again.";
    }
  }

  function updateSpeechControls() {
    const active = speech && (speech.status === "playing" || speech.status === "paused");
    els.guidePlayBtn.textContent =
      speech && speech.status === "playing"
        ? "⏸ Pause"
        : speech && speech.status === "paused"
          ? "▶ Resume"
          : "🔊 Read aloud";
    els.guidePlayBtn.setAttribute("aria-label",
      speech && speech.status === "playing" ? "Pause reading" : "Read the note aloud");
    els.guideStopBtn.disabled = !active;
    if (els.guideFollowBtn) els.guideFollowBtn.hidden = !active || speech.follow;
    els.guidePlayBtn.setAttribute("aria-pressed", active ? "true" : "false");
    guideSpeechStatus();
    updateAudioBar();
  }

  /* ---------- floating audio bar ----------

     One compact control bar, fixed to the bottom of the screen, that
     mirrors whichever reader is active (guide or quiz). It exists so a
     listener deep in a long note never has to scroll back to the top
     just to pause. It owns no state of its own: every render reads the
     live speech / quizSpeech objects, and its buttons call the same
     pause / resume / stop functions as the top controls, so the two
     surfaces can never disagree. */

  function guideReadingLabel() {
    if (!speech) return "";
    const current = speech.queue[speech.index];
    const section = current && current.closest ? current.closest(".guide-section") : null;
    const title = section ? section.querySelector(".guide-section-head h1") : null;
    if (title && title.textContent.trim()) return title.textContent.trim();
    const topic = guide && guide.topics ? guide.topics[guide.index] : null;
    if (topic && topic.data && topic.data.title) return topic.data.title;
    return "Reading the note";
  }

  function quizReadingLabel() {
    if (!quizSpeech) return "";
    const base = round ? "Question " + (round.index + 1) : "Question";
    return quizSpeech.kind === "explanation" ? base + " explanation" : base;
  }

  function activeSpeechSession() {
    if (speech && (speech.status === "playing" || speech.status === "paused")) {
      return { owner: "guide", status: speech.status, label: guideReadingLabel() };
    }
    if (quizSpeech && (quizSpeech.status === "playing" || quizSpeech.status === "paused")) {
      return { owner: "quiz", status: quizSpeech.status, label: quizReadingLabel() };
    }
    return null;
  }

  function updateAudioBar() {
    if (!els.audioBar) return;
    const session = activeSpeechSession();
    if (!session) {
      els.audioBar.hidden = true;
      document.body.classList.remove("has-audio-bar");
      return;
    }
    els.audioBar.hidden = false;
    document.body.classList.add("has-audio-bar");
    if (els.audioBarLabel.textContent !== session.label) {
      els.audioBarLabel.textContent = session.label;
    }
    const playing = session.status === "playing";
    els.audioBarToggle.textContent = playing ? "⏸ Pause" : "▶ Resume";
    els.audioBarToggle.setAttribute("aria-label", playing ? "Pause reading" : "Resume reading");
    els.audioBarToggle.setAttribute("aria-pressed", playing ? "true" : "false");
  }

  function toggleAudioBar() {
    const session = activeSpeechSession();
    if (!session) return;
    if (session.owner === "guide") {
      if (session.status === "playing") pauseGuideSpeech();
      else resumeGuideSpeech();
    } else if (session.status === "playing") {
      pauseQuizSpeech();
    } else {
      resumeQuizSpeech();
    }
  }

  function stopAudioBar() {
    const session = activeSpeechSession();
    if (!session) return;
    if (session.owner === "guide") stopGuideSpeech(false);
    else stopQuizSpeech(false);
  }

  function stopGuideSpeech(silent) {
    if (!speech) {
      updateSpeechControls();
      return;
    }
    const current = speech;
    speech = null;
    current.token = -1;
    stopWordPacer(current);
    clearSpeechMark();
    if (speechSupported()) window.speechSynthesis.cancel();
    updateSpeechControls();
    if (!silent) els.guideListenStatus.textContent = "Stopped. Tap Read aloud to start again.";
  }

  function pauseGuideSpeech() {
    if (!speech || speech.status !== "playing") return;
    speech.status = "paused";
    speech.token = -1;
    stopWordPacer(speech);
    if (speechSupported()) window.speechSynthesis.cancel();
    updateSpeechControls();
  }

  function resumeGuideSpeech() {
    if (!speech || speech.status !== "paused") return;
    speech.status = "playing";
    speech.token = Date.now();
    updateSpeechControls();
    speakQueueItem();
  }

  function followGuideSpeech() {
    if (!speech) return;
    speech.follow = true;
    updateSpeechControls();
    if (speech.activeWord) {
      speech.activeWord.scrollIntoView({ behavior: "auto", block: "center" });
    }
  }

  /* Speed changed mid-chunk: re-time the fallback pacer from the word the
     highlight is currently on, at the new rate. */
  function restartGuidePacer() {
    if (!speech || speech.status !== "playing" || !speech.pacer || !speech.pacerArgs) return;
    if (speech.boundaryHeard) return;
    const args = speech.pacerArgs;
    stopWordPacer(speech);
    speech.pacer = startWordPacer({
      tokens: args.tokens,
      fromChar: Math.max(args.fromChar, Number(speech.offset) || args.fromChar),
      toChar: args.toChar,
      onWord: args.onWord
    });
  }

  function speakQueueItem() {
    if (!speech || speech.status !== "playing") return;
    if (speech.index >= speech.queue.length) {
      speech.status = "done";
      speech.activeWord = null;
      speech.chunks = null;
      updateSpeechControls();
      return;
    }

    const element = speech.queue[speech.index];
    if (!element || !element.isConnected) {
      speech.index += 1;
      speech.offset = 0;
      speech.chunks = null;
      speakQueueItem();
      return;
    }

    const spoken = spokenForElement(element);
    if (!spoken.text) {
      speech.index += 1;
      speech.offset = 0;
      speech.chunks = null;
      speakQueueItem();
      return;
    }

    /* Sentence sized chunks: short utterances keep Chrome speech reliable
       and make pause / resume exact instead of restarting whole paragraphs. */
    if (!speech.chunks || speech.chunkFor !== speech.index) {
      speech.chunks = splitSpeechChunks(spoken.text);
      speech.chunkFor = speech.index;
      speech.chunkIndex = 0;
      const offset = Number(speech.offset) || 0;
      while (
        speech.chunkIndex < speech.chunks.length - 1 &&
        speech.chunks[speech.chunkIndex].start + speech.chunks[speech.chunkIndex].text.length <= offset
      ) {
        speech.chunkIndex += 1;
      }
    }
    if (speech.chunkIndex >= speech.chunks.length) {
      speech.index += 1;
      speech.offset = 0;
      speech.chunks = null;
      speakQueueItem();
      return;
    }

    const chunk = speech.chunks[speech.chunkIndex];
    const localOffset = Math.max(0, (Number(speech.offset) || 0) - chunk.start);
    const text = localOffset ? chunk.text.slice(localOffset) : chunk.text;
    if (!text.trim()) {
      speech.chunkIndex += 1;
      speech.offset = chunk.start + chunk.text.length;
      speakQueueItem();
      return;
    }

    const token = speech.token;
    const utterance = new SpeechSynthesisUtterance(text);
    const lang = guideSpeechLang(element);
    utterance.lang = lang;
    utterance.rate = currentVoiceRate();
    utterance.pitch = 1;
    const voice = pickGuideVoice(lang);
    if (voice) utterance.voice = voice;

    speech.spoken = spoken;
    speech.pacerArgs = {
      tokens: spoken.tokens,
      fromChar: chunk.start + localOffset,
      toChar: chunk.start + chunk.text.length,
      onWord: (wordToken) => {
        if (!speech || speech.token !== token) return;
        markSpeechWord(wordToken);
        speech.offset = wordToken.start;
      }
    };
    speech.boundaryHeard = false;

    utterance.onstart = () => {
      if (!speech || speech.token !== token) return;
      markSpeechWord(tokenAt(spoken.tokens, chunk.start + localOffset));
      /* Until a real boundary event proves this voice reports word
         positions, the estimated pacer walks the highlight word by word. */
      stopWordPacer(speech);
      speech.pacer = startWordPacer(speech.pacerArgs);
      guideSpeechStatus();
      /* The reading may have moved into a new section: refresh the
         floating bar's label so it still names what is being read. */
      updateAudioBar();
    };
    utterance.onboundary = (event) => {
      if (!speech || speech.token !== token) return;
      if (event.name && event.name !== "word") return;
      if (typeof event.charIndex !== "number") return;
      if (!speech.boundaryHeard) {
        /* The browser is reporting word positions itself now; it takes
           over from the estimated pacer and corrects it. */
        speech.boundaryHeard = true;
        stopWordPacer(speech);
      }
      const at = chunk.start + localOffset + event.charIndex;
      markSpeechWord(tokenAt(spoken.tokens, at));
      speech.offset = at;
    };
    utterance.onend = () => {
      if (!speech || speech.token !== token) return;
      stopWordPacer(speech);
      speech.chunkIndex += 1;
      speech.offset = chunk.start + chunk.text.length;
      if (speech.chunkIndex >= speech.chunks.length) {
        clearSpeechMark();
        speech.index += 1;
        speech.offset = 0;
        speech.chunks = null;
      }
      speakQueueItem();
    };
    utterance.onerror = (event) => {
      if (!speech || speech.token !== token) return;
      if (event.error === "interrupted" || event.error === "canceled") return;
      stopGuideSpeech(true);
      showToast("Read aloud stopped: " + (event.error || "speech error"));
    };

    speech.utterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  function toggleGuideSpeech() {
    if (!guide) return;
    if (!speechSupported()) {
      showToast("This browser cannot read text aloud. Try Chrome or Edge.");
      return;
    }
    if (speech && speech.status === "paused") {
      resumeGuideSpeech();
      return;
    }
    if (speech && speech.status === "playing") {
      pauseGuideSpeech();
      return;
    }
    stopGuideSpeech(true);
    stopQuizSpeech(true);
    const queue = speechQueueForGuide();
    if (!queue.length) {
      showToast("There is no note to read on this screen.");
      return;
    }
    speech = {
      queue,
      index: 0,
      offset: 0,
      chunks: null,
      chunkFor: -1,
      chunkIndex: 0,
      token: Date.now(),
      status: "playing",
      activeWord: null,
      utterance: null,
      follow: true,
      pacer: null,
      pacerArgs: null,
      boundaryHeard: false,
      spoken: null
    };
    updateSpeechControls();
    speakQueueItem();
  }

  /* ---------- guide: start reading from any word ----------

     Tapping a word in the guide starts (or jumps) playback at that exact
     word: the queue is rebuilt exactly as Read aloud builds it, then the
     reader is dropped into the tapped element at the tapped word's
     spoken offset, and reads on to the end of the section from there. */

  /* The spoken token that owns a word span. A tapped word that produced
     no token of its own (punctuation only) borrows the next tokened
     word's token, or the previous one when it is the last word. */
  function guideTokenForSpan(spoken, span) {
    if (!spoken || !span) return null;
    const bySpan = new Map();
    (spoken.tokens || []).forEach((token) => {
      if (token.span && !bySpan.has(token.span)) bySpan.set(token.span, token);
    });
    if (bySpan.has(span)) return bySpan.get(span);
    const words = spoken.allWords || [];
    const at = words.findIndex((entry) => entry.span === span);
    if (at >= 0) {
      for (let i = at + 1; i < words.length; i += 1) {
        if (bySpan.has(words[i].span)) return bySpan.get(words[i].span);
      }
      for (let i = at - 1; i >= 0; i -= 1) {
        if (bySpan.has(words[i].span)) return bySpan.get(words[i].span);
      }
    }
    return null;
  }

  /* Index of the word at a point inside an element whose words are not
     wrapped yet, counted over the element's text in the same order
     wrapSpeechWords will wrap it. Returns -1 when the point cannot be
     resolved; the caller then starts from the element's beginning. */
  function guideWordIndexAtPoint(element, clientX, clientY) {
    if (!document.caretRangeFromPoint) return -1;
    let range = null;
    try {
      range = document.caretRangeFromPoint(clientX, clientY);
    } catch (err) {
      return -1;
    }
    if (!range || range.startContainer.nodeType !== 3) return -1;
    if (!element.contains(range.startContainer)) return -1;
    let pos = 0;
    let found = false;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node === range.startContainer) {
        pos += range.startOffset;
        found = true;
        break;
      }
      pos += node.nodeValue.length;
    }
    if (!found) return -1;
    const pattern = /\S+/g;
    let match;
    let index = 0;
    let last = -1;
    const text = element.textContent;
    while ((match = pattern.exec(text))) {
      if (pos <= match.index + match[0].length) return index;
      last = index;
      index += 1;
    }
    return last;
  }

  /* Resolve a tap to the word span it landed on, wrapping the element's
     words first when they are not wrapped yet. Returns null when no word
     can be identified (the caller starts the element from its top). */
  function guideClickedWordSpan(element, event) {
    const direct = event.target && event.target.closest
      ? event.target.closest(".tts-word")
      : null;
    if (direct && element.contains(direct)) return direct;
    const wordIndex = guideWordIndexAtPoint(element, event.clientX, event.clientY);
    if (wordIndex < 0) return null;
    const spoken = spokenForElement(element);
    if (!spoken.allWords || !spoken.allWords[wordIndex]) return null;
    return spoken.allWords[wordIndex].span;
  }

  /* Start guide playback at a queue element and a spoken char offset. */
  function startGuideSpeechFrom(element, offset) {
    if (!guide || !element) return;
    if (!speechSupported()) {
      showToast("This browser cannot read text aloud. Try Chrome or Edge.");
      return;
    }
    const queue = speechQueueForGuide();
    const index = queue.indexOf(element);
    if (index < 0) return;
    stopQuizSpeech(true);
    stopGuideSpeech(true);
    speech = {
      queue,
      index,
      offset: Math.max(0, Number(offset) || 0),
      chunks: null,
      chunkFor: -1,
      chunkIndex: 0,
      token: Date.now(),
      status: "playing",
      activeWord: null,
      utterance: null,
      follow: true,
      pacer: null,
      pacerArgs: null,
      boundaryHeard: false,
      spoken: null
    };
    updateSpeechControls();
    speakQueueItem();
  }

  function onGuideContentWordClick(event) {
    if (!guide || els.viewGuide.hidden) return;
    if (!speechSupported()) return;
    if (event.target.closest("button, a, select, input, textarea, [data-guide-view], [data-guide-prev], [data-guide-next], [data-guide-print], [data-guide-topic]")) return;
    const selection = window.getSelection ? window.getSelection() : null;
    if (selection && !selection.isCollapsed) return;
    const element = event.target.closest(GUIDE_SPEECH_SELECTOR);
    if (!element || !els.guideContent.contains(element)) return;
    if (speechQueueForGuide().indexOf(element) < 0) return;
    const span = guideClickedWordSpan(element, event);
    const spoken = spokenForElement(element);
    const token = guideTokenForSpan(spoken, span);
    startGuideSpeechFrom(element, token ? token.start : 0);
  }

  function noteManualScroll() {
    if (!speech || els.viewGuide.hidden) return;
    if (speech.status !== "playing" && speech.status !== "paused") return;
    if (!speech.follow) return;
    speech.follow = false;
    updateSpeechControls();
  }

  window.addEventListener("wheel", noteManualScroll, { passive: true });
  window.addEventListener("touchmove", noteManualScroll, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (/^(PageUp|PageDown|Home|End|ArrowUp|ArrowDown| )$/.test(event.key)) noteManualScroll();
  }, { passive: true });



  /* ---------- quiz read aloud ---------- */

  function clearQuizReading() {
    Array.prototype.forEach.call(
      document.querySelectorAll("#view-quiz .is-reading"),
      (element) => element.classList.remove("is-reading")
    );
    Array.prototype.forEach.call(
      document.querySelectorAll("#view-quiz .tts-word.is-speaking"),
      (word) => word.classList.remove("is-speaking")
    );
    if (quizSpeech) {
      quizSpeech.activeEl = null;
      quizSpeech.activeWord = null;
    }
  }

  function markQuizReading(element) {
    if (!element) return;
    if (quizSpeech && quizSpeech.activeEl === element) return;
    clearQuizReading();
    element.classList.add("is-reading");
    if (quizSpeech) quizSpeech.activeEl = element;
  }

  /* Light up exactly one spoken word inside the quiz view. Tokens without
     a span (the spoken "Question." / "Option A." prefixes and symbol
     expansions) simply clear the previous word. */
  function markQuizWord(token) {
    if (!quizSpeech || !token) return;
    if (!token.span) {
      if (quizSpeech.activeWord) {
        quizSpeech.activeWord.classList.remove("is-speaking");
        quizSpeech.activeWord = null;
      }
      return;
    }
    if (quizSpeech.activeWord === token.span) return;
    if (quizSpeech.activeWord) quizSpeech.activeWord.classList.remove("is-speaking");
    token.span.classList.add("is-speaking");
    quizSpeech.activeWord = token.span;
  }

  function quizSpeechStatus() {
    if (!els.quizListenStatus) return;
    if (!quizSpeech) {
      els.quizListenStatus.textContent = "Reads the question and each answer aloud. Tip: tap a word in the question to start reading from there, or tap the speaker icon on an answer to hear it from that answer.";
      return;
    }
    if (quizSpeech.status === "playing") {
      els.quizListenStatus.textContent = quizSpeech.kind === "explanation"
        ? "Reading the explanation…"
        : "Reading… the highlighted word is where the voice is.";
      return;
    }
    if (quizSpeech.status === "paused") {
      els.quizListenStatus.textContent = "Paused. Tap Resume to carry on.";
      return;
    }
    if (quizSpeech.status === "done") {
      els.quizListenStatus.textContent = "Finished. Tap Read aloud to hear it again.";
    }
  }

  function updateQuizSpeechControls() {
    if (els.quizPlayBtn) {
      els.quizPlayBtn.textContent =
        quizSpeech && quizSpeech.kind === "question" && quizSpeech.status === "playing"
          ? "Pause"
          : quizSpeech && quizSpeech.kind === "question" && quizSpeech.status === "paused"
            ? "Resume"
            : "Read aloud";
    }
    if (els.quizStopBtn) {
      els.quizStopBtn.disabled = !(
        quizSpeech && (quizSpeech.status === "playing" || quizSpeech.status === "paused")
      );
    }
    const speakBtn = els.feedback ? els.feedback.querySelector("#feedbackSpeakBtn") : null;
    if (speakBtn) {
      const label = speakBtn.querySelector("span");
      const text =
        quizSpeech && quizSpeech.kind === "explanation" && quizSpeech.status === "playing"
          ? "Pause"
          : quizSpeech && quizSpeech.kind === "explanation" && quizSpeech.status === "paused"
            ? "Resume"
            : "Listen";
      if (label) label.textContent = text;
    }
    quizSpeechStatus();
    updateAudioBar();
  }

  function stopQuizSpeech(silent) {
    if (!quizSpeech) {
      updateQuizSpeechControls();
      return;
    }
    const current = quizSpeech;
    quizSpeech = null;
    stopWordPacer(current);
    clearQuizReading();
    if (speechSupported()) window.speechSynthesis.cancel();
    updateQuizSpeechControls();
    if (!silent && els.quizListenStatus) {
      els.quizListenStatus.textContent = "Stopped. Tap Read aloud to start again.";
    }
  }

  function pauseQuizSpeech() {
    if (!quizSpeech || quizSpeech.status !== "playing") return;
    quizSpeech.status = "paused";
    quizSpeech.token = -1;
    stopWordPacer(quizSpeech);
    if (speechSupported()) window.speechSynthesis.cancel();
    updateQuizSpeechControls();
  }

  function resumeQuizSpeech() {
    if (!quizSpeech || quizSpeech.status !== "paused") return;
    quizSpeech.status = "playing";
    quizSpeech.token = Date.now();
    updateQuizSpeechControls();
    speakQuizChunk();
  }

  /* Build one spoken part (question stem, one option, the explanation)
     whose word tokens point at the very word spans shown on screen. The
     element's words are wrapped in spans, then each word is run through
     the same cleaning the old reader applied to the whole string, so
     symbols are still spoken as words ("→" becomes "gives"); a cleaned
     expansion keeps its source word's span, and the spoken prefix
     ("Question.", "Option A.") becomes span-less virtual tokens. */
  function buildSpeechPart(markEl, wrapEl, prefix, lang) {
    if (!markEl || !wrapEl) return null;
    const spoken = wrapSpeechWords(wrapEl);
    if (!spoken.allWords || !spoken.allWords.length) return null;
    const segments = [];
    if (prefix) {
      prefix.split(/\s+/).filter(Boolean).forEach((word) => {
        segments.push({ word, span: null });
      });
    }
    spoken.allWords.forEach((entry) => {
      const cleaned = cleanSpeechText(entry.text);
      if (!cleaned) return;
      cleaned.split(/\s+/).filter(Boolean).forEach((word) => {
        segments.push({ word, span: entry.span });
      });
    });
    if (!segments.length) return null;
    let text = "";
    const tokens = [];
    segments.forEach((segment, index) => {
      if (index) text += " ";
      const start = text.length;
      text += segment.word;
      tokens.push({ start, end: text.length, span: segment.span });
    });
    return { el: markEl, text, lang, tokens };
  }

  /* Split a part into sentence sized chunks, keeping each chunk's word
     tokens aligned to the chunk text. */
  function chunkSpeechPart(part) {
    return splitSpeechChunks(part.text)
      .map((chunk) => {
        const chunkEnd = chunk.start + chunk.text.length;
        return {
          el: part.el,
          lang: part.lang,
          text: chunk.text,
          tokens: part.tokens
            .filter((token) => token.start >= chunk.start && token.start < chunkEnd)
            .map((token) => ({
              start: token.start - chunk.start,
              end: Math.min(token.end, chunkEnd) - chunk.start,
              span: token.span
            }))
        };
      })
      .filter((entry) => entry.text.trim().length > 0);
  }

  function buildQuestionSpeechQueue() {
    if (!round) return [];
    const item = round.items[round.index];
    const lang = item.subject && item.subject.id === "kaf103" ? "fr-FR" : "en-GB";
    const parts = [];
    const questionPart = buildSpeechPart(els.questionText, els.questionText, "Question.", lang);
    if (questionPart) parts.push(questionPart);
    if (!isTyped(item)) {
      item.options.forEach((option, index) => {
        const button = els.optionsList.children[index] || null;
        const textEl = button && button.querySelector ? button.querySelector(".option-text") : null;
        const part = buildSpeechPart(button, textEl, "Option " + LETTERS[index] + ".", lang);
        if (part) parts.push(part);
      });
    }
    return parts.reduce((queue, part) => queue.concat(chunkSpeechPart(part)), []);
  }

  function buildExplanationSpeechQueue() {
    if (!round) return [];
    const item = round.items[round.index];
    if (!item.q.e) return [];
    const element = els.feedback.querySelector(".feedback-text") || els.feedback;
    const lang = looksFrench(item.q.e) ? "fr-FR" : "en-GB";
    const part = buildSpeechPart(element, element, "Explanation.", lang);
    return part ? chunkSpeechPart(part) : [];
  }

  function speakQuizChunk() {
    if (!quizSpeech || quizSpeech.status !== "playing") return;
    if (quizSpeech.index >= quizSpeech.queue.length) {
      quizSpeech.status = "done";
      clearQuizReading();
      updateQuizSpeechControls();
      return;
    }
    const entry = quizSpeech.queue[quizSpeech.index];
    markQuizReading(entry.el);
    /* Resume mid-chunk from the last highlighted word, like the guide. */
    const from = Math.max(0, Number(quizSpeech.charOffset) || 0);
    const text = from ? entry.text.slice(from) : entry.text;
    if (!text.trim()) {
      quizSpeech.index += 1;
      quizSpeech.charOffset = 0;
      speakQuizChunk();
      return;
    }
    const token = quizSpeech.token;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = entry.lang;
    utterance.rate = currentVoiceRate();
    utterance.pitch = 1;
    const voice = pickGuideVoice(entry.lang);
    if (voice) utterance.voice = voice;

    quizSpeech.pacerArgs = {
      tokens: entry.tokens,
      fromChar: from,
      toChar: entry.text.length,
      onWord: (wordToken) => {
        if (!quizSpeech || quizSpeech.token !== token) return;
        markQuizWord(wordToken);
        quizSpeech.charOffset = wordToken.start;
      }
    };
    quizSpeech.boundaryHeard = false;

    utterance.onstart = () => {
      if (!quizSpeech || quizSpeech.token !== token) return;
      markQuizWord(tokenAt(entry.tokens, from));
      stopWordPacer(quizSpeech);
      quizSpeech.pacer = startWordPacer(quizSpeech.pacerArgs);
    };
    utterance.onboundary = (event) => {
      if (!quizSpeech || quizSpeech.token !== token) return;
      if (event.name && event.name !== "word") return;
      if (typeof event.charIndex !== "number") return;
      if (!quizSpeech.boundaryHeard) {
        quizSpeech.boundaryHeard = true;
        stopWordPacer(quizSpeech);
      }
      const wordToken = tokenAt(entry.tokens, from + event.charIndex);
      markQuizWord(wordToken);
      if (wordToken) quizSpeech.charOffset = wordToken.start;
    };
    utterance.onend = () => {
      if (!quizSpeech || quizSpeech.token !== token) return;
      stopWordPacer(quizSpeech);
      quizSpeech.index += 1;
      quizSpeech.charOffset = 0;
      speakQuizChunk();
    };
    utterance.onerror = (event) => {
      if (!quizSpeech || quizSpeech.token !== token) return;
      if (event.error === "interrupted" || event.error === "canceled") return;
      stopQuizSpeech(true);
      showToast("Read aloud stopped: " + (event.error || "speech error"));
    };
    quizSpeech.utterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  /* Speed changed mid-chunk: re-time the fallback pacer from the word the
     highlight is currently on, at the new rate. */
  function restartQuizPacer() {
    if (!quizSpeech || quizSpeech.status !== "playing" || !quizSpeech.pacer || !quizSpeech.pacerArgs) return;
    if (quizSpeech.boundaryHeard) return;
    const args = quizSpeech.pacerArgs;
    stopWordPacer(quizSpeech);
    quizSpeech.pacer = startWordPacer({
      tokens: args.tokens,
      fromChar: Math.max(args.fromChar, Number(quizSpeech.charOffset) || args.fromChar),
      toChar: args.toChar,
      onWord: args.onWord
    });
  }

  /* Start quiz reading. `start` optionally picks where playback begins:
     { span } begins at that word span (a tapped word in the stem or the
     explanation); { el } begins at the first chunk belonging to that
     element (the speaker icon on an answer begins at that answer, prefix
     included). Without `start`, reading begins at the top as before. */
  function startQuizSpeech(kind, start) {
    if (!speechSupported()) {
      showToast("This browser cannot read text aloud. Try Chrome or Edge.");
      return;
    }
    stopGuideSpeech(true);
    stopQuizSpeech(true);
    const queue = kind === "explanation"
      ? buildExplanationSpeechQueue()
      : buildQuestionSpeechQueue();
    if (!queue.length) {
      showToast("There is nothing to read on this question.");
      return;
    }
    let index = 0;
    let charOffset = 0;
    if (start && start.span) {
      for (let i = 0; i < queue.length; i += 1) {
        const hit = queue[i].tokens.find((token) => token.span === start.span);
        if (hit) {
          index = i;
          charOffset = hit.start;
          break;
        }
      }
    } else if (start && start.el) {
      const at = queue.findIndex((entry) => entry.el === start.el);
      if (at >= 0) index = at;
    }
    quizSpeech = {
      queue,
      index,
      charOffset,
      status: "playing",
      token: Date.now(),
      kind,
      activeEl: null,
      activeWord: null,
      utterance: null,
      pacer: null,
      pacerArgs: null,
      boundaryHeard: false
    };
    updateQuizSpeechControls();
    speakQuizChunk();
  }

  /* The speaker icon on an answer: hear the question read from that
     answer onward ("Option B. …" included), without selecting it. */
  function startQuizSpeechFromOption(optionIndex) {
    if (!round || els.viewQuiz.hidden) return;
    const button = els.optionsList.children[optionIndex] || null;
    if (!button || !button.classList.contains("option")) return;
    startQuizSpeech("question", { el: button });
  }

  function toggleQuizSpeech() {
    if (!round || els.viewQuiz.hidden) return;
    if (quizSpeech && quizSpeech.kind === "question") {
      if (quizSpeech.status === "playing") {
        pauseQuizSpeech();
        return;
      }
      if (quizSpeech.status === "paused") {
        resumeQuizSpeech();
        return;
      }
    }
    startQuizSpeech("question");
  }

  function toggleExplanationSpeech() {
    if (!round || els.viewQuiz.hidden) return;
    if (quizSpeech && quizSpeech.kind === "explanation") {
      if (quizSpeech.status === "playing") {
        pauseQuizSpeech();
        return;
      }
      if (quizSpeech.status === "paused") {
        resumeQuizSpeech();
        return;
      }
    }
    startQuizSpeech("explanation");
  }

  function shareSubjectLabel() {
    if (!round) return "";
    return round.subject.id === "all"
      ? "All " + subjectCount + " courses"
      : courseName(round.subject);
  }

  function formatShareDate(timestamp) {
    try {
      return new Date(timestamp).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch (error) {
      return "";
    }
  }

  function trimShareText(value, max) {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    if (text.length <= max) return text;
    return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
  }

  function weakestTopics(limit) {
    if (!round || !round.review) return [];
    const groups = new Map();
    round.review.forEach((entry) => {
      const item = entry.item;
      const key = item.subject.id + "|" + item.q.t;
      if (!groups.has(key)) groups.set(key, { label: "", correct: 0, total: 0 });
      const group = groups.get(key);
      group.total += 1;
      if (entry.status === "correct") group.correct += 1;
    });
    return Array.from(groups.values())
      .filter((group) => group.correct < group.total)
      .sort((a, b) => (a.correct / a.total) - (b.correct / b.total) || b.total - a.total)
      .slice(0, limit)
      .map((group) => group.label);
  }

  function buildScoreShare() {
    const result = round.result;
    const modeLabel = round.isRetry
      ? "Retry round"
      : (round.face || (round.mode === "study" ? "Practice" : "Feedback at the end"));
    const lines = [
      "Soma · Pharmacy · Level 200 · Semester 1",
      subjectEmoji(round.subject.id) + " " + shareSubjectLabel(),
      modeLabel + " · " + result.correct + "/" + result.scored + " (" + result.pct + "%)",
      "✅ " + result.correct + " correct · ❌ " + result.wrong + " wrong" +
        (result.skipped ? " · ⬜ " + result.skipped + " skipped" : ""),
      "⏱️ " + formatDuration(round.elapsed) + " · 📅 " + formatShareDate(round.startedAt)
    ];
    if (result.early) {
      lines.push("⏹️ Ended early after " + result.answered + " of " + round.items.length + " questions");
    }
    if (result.newBest) lines.push("⭐ New personal best");
    const weak = weakestTopics(2);
    if (weak.length) lines.push("🧭 Weak spots: " + weak.join(" · "));
    return lines.join("\n");
  }

  function buildMissedShare() {
    if (!round || !round.review) return "";
    const missed = round.review.filter((entry) => entry.status !== "correct");
    if (!missed.length) return "";

    const result = round.result;
    const shown = missed.slice(0, 5);
    const lines = [
      "🧩 Hard questions I missed",
      subjectEmoji(round.subject.id) + " " + shareSubjectLabel() +
        " · " + result.correct + "/" + result.scored,
      ""
    ];

    shown.forEach((entry, index) => {
      const item = entry.item;
      const correct = item.options[item.correctIndex];
      const topic = (round.subject.id === "all" ? courseName(item.subject) + " · " : "") + item.q.t;
      lines.push((index + 1) + ". " + item.q.q);
      lines.push("📌 " + topic);
      if (isTyped(item)) {
        lines.push("✅ " + expectedAnswer(item));
        if (entry.status === "wrong") {
          const mine = (round.typed[entry.n - 1] || "").trim();
          lines.push("❌ My answer: " + (mine || "—"));
        }
      } else {
        lines.push("✅ " + LETTERS[item.correctIndex] + ". " + correct.text);
        if (entry.chosen !== null && entry.status === "wrong") {
          const chosen = item.options[entry.chosen];
          lines.push("❌ My answer: " + LETTERS[entry.chosen] + ". " + chosen.text);
        }
      }
      if (item.q.e) lines.push("💡 " + trimShareText(item.q.e, 280));
      lines.push("");
    });

    if (missed.length > shown.length) {
      lines.push("➕ " + (missed.length - shown.length) + " more waiting in the review.");
      lines.push("");
    }

    const weak = weakestTopics(2);
    if (weak.length) lines.push("🧭 Revise next: " + weak.join(" · "));
    return lines.join("\n").trim();
  }

  function appShareUrl() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      return "";
    }
    return window.location.origin + window.location.pathname;
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    try {
      document.body.appendChild(area);
      area.focus();
      area.select();
      return document.execCommand("copy");
    } catch (error) {
      return false;
    } finally {
      area.remove();
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text)
        .then(() => true)
        .catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const lines = [];
    String(text || "").split("\n").forEach((paragraph) => {
      if (!paragraph.trim()) {
        lines.push("");
        return;
      }
      const words = paragraph.trim().split(/\s+/);
      let current = "";
      words.forEach((word) => {
        const next = current ? current + " " + word : word;
        if (ctx.measureText(next).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = next;
        }
      });
      if (current) lines.push(current);
    });
    return lines;
  }

  function renderShareCanvas(canvas, text, kind) {
    const width = 1080;
    const pad = 64;
    const header = 220;
    const footer = 118;
    const lineHeight = 45;
    const bodyFont = '500 30px "Segoe UI", "Helvetica Neue", Arial, "Segoe UI Emoji", sans-serif';
    const ctx = canvas.getContext("2d");

    ctx.font = bodyFont;
    const lines = wrapCanvasLines(ctx, text, width - pad * 2);
    const body = Math.max(250, lines.length * lineHeight + 64);
    const height = header + body + footer;

    canvas.width = width;
    canvas.height = height;

    ctx.fillStyle = "#fffdf6";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#145c38";
    ctx.fillRect(0, 0, width, header);
    ctx.fillStyle = "#e3a857";
    ctx.fillRect(0, header - 8, width, 8);

    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff";
    ctx.font = '750 34px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    ctx.fillText("SOMA", pad, 70);
    ctx.fillStyle = "rgba(255, 255, 255, .72)";
    ctx.font = '500 23px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    ctx.fillText("Pharmacy · Level 200 · Semester 1", pad, 107);

    ctx.fillStyle = "#f6f1e7";
    ctx.font = 'italic 600 42px Georgia, "Times New Roman", serif';
    ctx.fillText(kind === "missed" ? "Questions to conquer" : "My practice round", pad, 176);

    if (kind === "score" && round && round.result) {
      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = '700 62px Georgia, "Times New Roman", serif';
      ctx.fillText(round.result.pct + "%", width - pad, 116);
      ctx.fillStyle = "rgba(255, 255, 255, .74)";
      ctx.font = '600 21px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
      ctx.fillText(round.result.correct + " of " + round.result.scored + " correct", width - pad, 149);
      ctx.textAlign = "left";
    }

    ctx.fillStyle = "#1b2420";
    ctx.font = bodyFont;
    let y = header + 62;
    lines.forEach((line) => {
      if (line) ctx.fillText(line, pad, y);
      y += lineHeight;
    });

    const footY = height - footer;
    ctx.fillStyle = "#e2dacb";
    ctx.fillRect(pad, footY + 16, width - pad * 2, 1);
    ctx.fillStyle = "#6e7a71";
    ctx.font = '500 21px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    ctx.fillText(
      totalQuestions + " questions · " + subjectCount + " subjects · built from your lecture notes",
      pad,
      footY + 55
    );

    const url = appShareUrl();
    if (url) {
      ctx.fillStyle = "#0e5741";
      ctx.font = '600 21px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
      ctx.fillText(url, pad, footY + 88);
    } else {
      ctx.fillStyle = "#98a198";
      ctx.font = '500 21px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
      ctx.fillText("Works offline · Exam Practice", pad, footY + 88);
    }

    return canvas;
  }

  function canvasBlob(canvas) {
    return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1600);
  }

  function openShareComposer(kind) {
    if (!round || !round.result) return;
    if (document.querySelector(".modal-backdrop")) return;

    const initialText = kind === "missed" ? buildMissedShare() : buildScoreShare();
    if (!initialText) {
      showToast("⚠️ Nothing to share from this round.");
      return;
    }

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const filename = "kaaf-ia-" + (kind === "missed" ? "hard-questions" : "score") + ".png";
    const wrap = document.createElement("div");
    wrap.className = "modal-backdrop";
    wrap.innerHTML =
      '<div class="modal-card share-modal-card" role="dialog" aria-modal="true" aria-labelledby="shareComposerTitle">' +
      '<div class="share-modal-head">' +
      '<div><h3 id="shareComposerTitle" tabindex="-1">' +
      (kind === "missed" ? "🧩 Share hard questions" : "📤 Share your score") +
      "</h3><p>Edit the text below — the image updates live.</p></div>" +
      '<button type="button" class="share-modal-close" data-act="close" aria-label="Close share card">✕</button>' +
      "</div>" +
      '<div class="share-preview"><canvas id="shareCanvas" role="img" aria-label="Share card preview"></canvas></div>' +
      '<label class="share-edit-label" for="shareText">Text on the image</label>' +
      '<textarea class="share-textarea" id="shareText" spellcheck="false"></textarea>' +
      '<p class="summary-note">Share image opens your device share sheet, or downloads the PNG on desktop.</p>' +
      '<div class="share-modal-actions">' +
      '<button type="button" class="btn btn-ghost" data-act="close">Close</button>' +
      '<button type="button" class="btn btn-ghost" data-act="copy">📋 Copy text</button>' +
      '<button type="button" class="btn btn-ghost" data-act="download">⬇️ Download PNG</button>' +
      '<button type="button" class="btn btn-primary" data-act="share">🖼️ Share image</button>' +
      "</div></div>";

    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";

    const modal = wrap.querySelector(".share-modal-card");
    const canvas = wrap.querySelector("#shareCanvas");
    const textarea = wrap.querySelector("#shareText");
    const titleEl = wrap.querySelector("#shareComposerTitle");
    textarea.value = initialText;
    renderShareCanvas(canvas, textarea.value, kind);

    let renderTimer = null;
    const refresh = () => {
      window.clearTimeout(renderTimer);
      renderTimer = window.setTimeout(() => {
        renderShareCanvas(canvas, textarea.value, kind);
      }, 140);
    };

    const close = () => {
      window.clearTimeout(renderTimer);
      document.removeEventListener("keydown", onKey, true);
      wrap.remove();
      document.body.style.overflow = previousOverflow;
      if (previousFocus && document.contains(previousFocus) && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    };

    const copyComposerText = async () => {
      const url = appShareUrl();
      const copied = await copyText(url ? textarea.value + "\n\n" + url : textarea.value);
      showToast(copied ? "✅ Copied — or share it as an image." : "⚠️ Copy blocked on this browser.");
    };

    const downloadComposerImage = async () => {
      renderShareCanvas(canvas, textarea.value, kind);
      const blob = await canvasBlob(canvas);
      if (!blob) {
        showToast("⚠️ Could not build the image.");
        return;
      }
      downloadBlob(blob, filename);
      showToast("🖼️ Image downloaded — attach it in any chat.");
    };

    const shareComposerImage = async () => {
      renderShareCanvas(canvas, textarea.value, kind);
      const blob = await canvasBlob(canvas);
      if (!blob) {
        showToast("⚠️ Could not build the image.");
        return;
      }
      const file = new File([blob], filename, { type: "image/png" });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: titleEl.textContent });
          showToast("✅ Image shared!");
          return;
        } catch (error) {
          if (error && error.name === "AbortError") return;
        }
      }
      downloadBlob(blob, filename);
      showToast("🖼️ Image downloaded — attach it in any chat.");
    };

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = Array.from(modal.querySelectorAll("button, textarea"));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    textarea.addEventListener("input", refresh);
    document.addEventListener("keydown", onKey, true);
    wrap.addEventListener("click", (event) => {
      if (event.target === wrap) {
        close();
        return;
      }
      const action = event.target.closest("[data-act]");
      if (!action) return;
      if (action.dataset.act === "close") close();
      else if (action.dataset.act === "copy") copyComposerText();
      else if (action.dataset.act === "download") downloadComposerImage();
      else if (action.dataset.act === "share") shareComposerImage();
    });

    titleEl.focus({ preventScroll: true });
  }

  /* ---------- navigation ---------- */

  function showHome() {
    stopTimer();
    stopGuideSpeech(true);
    stopQuizSpeech(true);
    clearResume();
    round = null;
    deck = null;
    guide = null;
    els.viewQuiz.hidden = true;
    els.viewFlashcards.hidden = true;
    els.viewGuide.hidden = true;
    els.viewResults.hidden = true;
    els.viewExam.hidden = true;
    resetExamState();
    els.viewHome.hidden = false;
    applyAccent(currentSubject().accent);
    renderSummary();
    renderBest();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function showLobbyScreen(screenId) {
    const screens = ["home", "programme", "level", "empty"];
    screens.forEach((name) => {
      const screen = document.getElementById("screen-" + name);
      if (screen) screen.hidden = name !== screenId;
    });
  }

  function openLevel(level) {
    const levelName = "Level " + level;
    document.getElementById("levelCrumb").textContent = levelName;
    document.getElementById("levelHeading").textContent = levelName;

    const semGrid = document.getElementById("semGrid");
    if (level === "200") {
      document.getElementById("levelLede").textContent = "Semester 1 holds the courses. Semester 2 is the flagship space, open and empty.";
      semGrid.innerHTML =
        '<button class="subject-card is-selected" type="button" id="openSemester1"><span class="subject-body"><span class="subject-name">Semester 1</span><span class="subject-meta"><span>9 courses</span><span>' + subjectCount + ' with material loaded</span></span></span></button>' +
        '<button class="subject-card" type="button" id="openSemester2"><span class="subject-body"><span class="subject-name">Semester 2</span><span class="subject-meta"><span>Flagship space</span><span>No courses listed yet</span></span></span></button>';
    } else {
      document.getElementById("levelLede").textContent = "This level is an empty space and ready for verified courses.";
      semGrid.innerHTML =
        '<button class="subject-card" type="button" id="openEmptySemester1"><span class="subject-body"><span class="subject-name">Semester 1</span><span class="subject-meta"><span>No courses yet</span></span></span></button>' +
        '<button class="subject-card" type="button" id="openEmptySemester2"><span class="subject-body"><span class="subject-name">Semester 2</span><span class="subject-meta"><span>No courses yet</span></span></span></button>';
    }
    showLobbyScreen("level");

    const semester1 = document.getElementById("openSemester1");
    if (semester1) semester1.addEventListener("click", () => {
      els.viewLobby.hidden = true;
      els.viewHome.hidden = false;
      window.scrollTo({ top: 0, behavior: "auto" });
    });

    const semester2 = document.getElementById("openSemester2");
    if (semester2) semester2.addEventListener("click", () => showEmptyLevel(levelName, "Semester 2"));

    ["openEmptySemester1", "openEmptySemester2"].forEach((id) => {
      const button = document.getElementById(id);
      if (button) button.addEventListener("click", () => showEmptyLevel(levelName, id.endsWith("1") ? "Semester 1" : "Semester 2"));
    });
  }

  function showEmptyLevel(levelName, semesterName) {
    document.getElementById("emptyCrumb").textContent = "Home · Pharmacy · " + levelName + " · " + semesterName;
    document.getElementById("emptyHeading").textContent = semesterName + ": no courses yet";
    document.getElementById("emptyLede").textContent = "This space is visible and ready. Courses will appear only after their names and verified material are confirmed.";
    showLobbyScreen("empty");
  }

  function wireLobbyNavigation() {
    const goProgrammes = document.getElementById("goProgrammes");
    const openPharmacy = document.getElementById("openPharmacy");
    if (goProgrammes) goProgrammes.addEventListener("click", () => showLobbyScreen("programme"));
    if (openPharmacy) openPharmacy.addEventListener("click", () => showLobbyScreen("programme"));

    document.querySelectorAll("[data-level]").forEach((button) => {
      button.addEventListener("click", () => openLevel(button.dataset.level));
    });

    document.querySelectorAll("[data-screen]").forEach((button) => {
      button.addEventListener("click", () => showLobbyScreen(button.dataset.screen));
    });

    const semesterBack = document.getElementById("semesterBack");
    if (semesterBack) semesterBack.addEventListener("click", () => {
      els.viewHome.hidden = true;
      els.viewLobby.hidden = false;
      openLevel("200");
    });

    const emptyBack = document.getElementById("emptyBack");
    if (emptyBack) emptyBack.addEventListener("click", () => showLobbyScreen("level"));

    els.viewLobby.hidden = false;
    els.viewHome.hidden = true;
  }
  /* ---------- boot ---------- */

  function init() {
    if (!rawSubjects.length) {
      els.subjectGrid.innerHTML =
        '<p class="empty-state">The question banks could not be loaded. Check that the data files are beside index.html.</p>';
      els.topicChips.innerHTML = "";
      els.startBtn.disabled = true;
      return;
    }

    els.statQuestions.textContent = String(totalQuestions);
    els.statSubjects.textContent = String(subjectCount);
    els.statTopics.textContent = String(unionTopics.length);

    const theme = document.documentElement.getAttribute("data-theme");
    setTheme(theme === "dark" ? "dark" : "light", false);

    els.shuffleQuestions.checked = state.shuffleQuestions;
    els.shuffleOptions.checked = state.shuffleOptions;
    syncVoiceRateSelects();

    applyAccent(currentSubject().accent);
    renderSubjectGrid();
    renderPaperCards();
    renderTopics();
    renderModes();
    renderCountChips();
    renderSummary();
    renderBest();
    els.feedback.tabIndex = -1;
    restoreResume();
    wireLobbyNavigation();
  }

  init();
})();

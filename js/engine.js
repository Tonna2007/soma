/* =========================================================
   KAAF EXAM ARENA — Offline Game Engine
   XP, combos, lives, boss HP, roast feedback, localStorage
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'kaaf_arena_v2';

  // ── Storage ───────────────────────────────────────────
  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultState();
    } catch {
      return defaultState();
    }
  }
  function defaultState() {
    return { xp: 0, level: 1, streak: 0, bestStreak: 0, subjects: {}, badges: [] };
  }
  function saveState(s) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  }
  function addXP(n, subjectId) {
    const s = loadState();
    s.xp += n;
    const newLevel = Math.floor(s.xp / 200) + 1;
    const leveled = newLevel > s.level;
    s.level = newLevel;
    if (subjectId) {
      if (!s.subjects[subjectId]) s.subjects[subjectId] = { xp: 0, best: 0, plays: 0 };
      s.subjects[subjectId].xp += n;
      s.subjects[subjectId].plays += 1;
    }
    saveState(s);
    return { xp: s.xp, level: s.level, leveled };
  }
  function recordScore(subjectId, pct) {
    const s = loadState();
    if (!s.subjects[subjectId]) s.subjects[subjectId] = { xp: 0, best: 0, plays: 0 };
    if (pct > (s.subjects[subjectId].best || 0)) s.subjects[subjectId].best = pct;
    saveState(s);
  }
  function getState() { return loadState(); }

  // ── Audio (tiny offline beeps) ────────────────────────
  let audioCtx = null;
  function beep(freq, dur, type) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.value = 0.06;
      o.connect(g); g.connect(audioCtx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }
  function sfxCorrect() { beep(660, 0.08); setTimeout(() => beep(880, 0.1), 70); }
  function sfxWrong() { beep(180, 0.18, 'sawtooth'); }
  function sfxLevel() { beep(523, 0.1); setTimeout(() => beep(659, 0.1), 90); setTimeout(() => beep(784, 0.15), 180); }
  function sfxCombo() { beep(990, 0.06); }

  // ── Roast / Hype banks ────────────────────────────────
  const HYPE = [
    '🔥 Clean hit!', '💅 Main character energy.', '🧠 Big brain unlocked.',
    '⚡ Instant recall — lecturer is shaking.', '🎯 On target!',
    '🚀 PharmD speedrun any%', '✨ That was SMOOTH.',
    '🏆 Future RPh behaviour.', '📚 Notes? You ARE the notes.',
    '💪 Combo food. Keep going!', '👑 Absolute unit of a student.',
    '🔬 Lab-certified correct.', '💥 Unstoppable.'
  ];
  const ROAST = [
    '💀 Oof. That one hurt the GPA.', '🫠 Notes are calling… reverse charge.',
    '📉 Streak evaporates like acetone.', '👀 Reread that slide tonight.',
    '🧪 Experimental result: wrong.', '🚪 The correct answer left the chat.',
    '🐢 Close… in a parallel universe.', '🦴 Skeleton in the closet: that topic.',
    '📵 Brain buffering… try again later.', '🍕 Fuel needed. Then rematch.',
    '😵‍💫 That was a plot twist nobody wanted.', '📝 Highlight this for revenge tomorrow.'
  ];
  const BOSS_TAUNT = [
    'The exam laughs in MCQ…', 'Bold of you to skip this lecture.',
    'I am 60 questions. Fear me.', 'Your WiFi can’t save you offline.',
    'Schools of thought. Schools of pain.', 'Naming error = zero. No mercy.'
  ];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // ── Normalize answers ─────────────────────────────────
  function normalizeAns(s) {
    return String(s || '')
      .toLowerCase()
      .trim()
      .replace(/[–—−]/g, '-')
      .replace(/[''"]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/[^a-z0-9\-\s.,]/g, '')
      .replace(/\s+/g, '');
  }
  function answersMatch(user, correct, alts) {
    const u = normalizeAns(user);
    return [correct].concat(alts || []).some(a => normalizeAns(a) === u);
  }
  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ── Flashcards ────────────────────────────────────────
  let fcData = [], fcIdx = 0;
  function initFlashcards(data) {
    fcData = [...data];
    fcIdx = 0;
    renderFC();
  }
  function renderFC() {
    const scene = document.getElementById('fcScene');
    if (!scene || !fcData.length) return;
    scene.classList.remove('flipped');
    setTimeout(() => {
      const q = document.getElementById('fcQ');
      const a = document.getElementById('fcA');
      const c = document.getElementById('fcCounter');
      if (q) q.textContent = fcData[fcIdx].q;
      if (a) a.textContent = fcData[fcIdx].a;
      if (c) c.textContent = `Card ${fcIdx + 1} / ${fcData.length}`;
    }, 100);
  }
  function fcFlip() { document.getElementById('fcScene')?.classList.toggle('flipped'); }
  function fcPrev() { if (!fcData.length) return; fcIdx = (fcIdx - 1 + fcData.length) % fcData.length; renderFC(); }
  function fcNext() { if (!fcData.length) return; fcIdx = (fcIdx + 1) % fcData.length; renderFC(); }
  function fcShuffle() { fcData = shuffleArr(fcData); fcIdx = 0; renderFC(); }

  // ── Quiz / Arena state ────────────────────────────────
  // qLog[i] = null | { correct, pick, typed, feedbackHtml }
  let qData = [], qIdx = 0, qScore = 0, qAnswered = false, qWrong = [], qLog = [];
  let combo = 0, maxCombo = 0, lives = 0, mode = 'practice';
  let subjectId = 'general', subjectName = 'Subject';
  let xpEarned = 0;
  let furthestIdx = 0; // highest question index reached (prevents skipping ahead)
  let speedLeft = 0;
  let speedTimer = null;
  const SPEED_SECONDS = 45;

  /**
   * initQuiz(data, options)
   * options: { mode: 'practice'|'arena'|'boss'|'speed', subjectId, subjectName, lives, shuffle }
   */
  function initQuiz(data, options) {
    options = options || {};
    mode = options.mode || 'practice';
    subjectId = options.subjectId || document.body.dataset.subject || 'general';
    subjectName = options.subjectName || subjectId;
    const shuffle = options.shuffle !== false;
    qData = shuffle ? shuffleArr(data) : [...data];
    if (mode === 'arena' && qData.length > 30) qData = qData.slice(0, 30);
    qIdx = 0; qScore = 0; qAnswered = false; qWrong = [];
    qLog = new Array(qData.length).fill(null);
    furthestIdx = 0;
    combo = 0; maxCombo = 0; xpEarned = 0;
    lives = options.lives != null ? options.lives : (mode === 'boss' ? 5 : mode === 'arena' ? 3 : 999);
    clearSpeedTimer();

    document.getElementById('qResult')?.classList.remove('show');
    const qcard = document.getElementById('qCard');
    if (qcard) qcard.style.display = '';
    updateHUD();
    renderQ();
    paintModeBanner();
  }

  function paintModeBanner() {
    const el = document.getElementById('modeBanner');
    if (!el) return;
    const labels = {
      practice: 'Practice — infinite lives. The answer and the reason show after each question.',
      arena: 'Arena — 30 questions, 3 lives. Misses show on the Revenge list at the end.',
      boss: 'Boss Fight — the full bank, 5 lives. Misses show on the Revenge list at the end.',
      speed: 'Speed Run — 45 seconds on each question. Results wait until the end.'
    };
    el.textContent = labels[mode] || labels.practice;
    el.dataset.mode = mode;
  }

  function revealNow() { return mode === 'practice'; }

  function clearSpeedTimer() {
    if (speedTimer) { clearInterval(speedTimer); speedTimer = null; }
  }

  function startSpeedTimer() {
    clearSpeedTimer();
    if (mode !== 'speed' || qLog[qIdx]) return;
    speedLeft = SPEED_SECONDS;
    updateHUD();
    speedTimer = setInterval(() => {
      speedLeft -= 1;
      updateHUD();
      if (speedLeft <= 0) {
        clearSpeedTimer();
        timeoutMiss();
      }
    }, 1000);
  }

  function timeoutMiss() {
    if (qLog[qIdx] || qAnswered) return;
    qAnswered = true;
    document.querySelectorAll('.opt').forEach(o => o.classList.add('locked'));
    const inp = document.getElementById('subIn');
    if (inp) inp.disabled = true;
    qLog[qIdx] = { correct: false, pick: -1, feedbackHtml: '' };
    recomputeScore();
    if (qIdx > furthestIdx) furthestIdx = qIdx;
    updateHUD();
    nextQ();
  }

  function recomputeScore() {
    qScore = qLog.filter(x => x && x.correct).length;
    qWrong = [];
    qLog.forEach((entry, i) => {
      if (entry && !entry.correct && qData[i]) {
        const q = qData[i];
        qWrong.push({
          q: q.q,
          correct: q.type === 'sub' ? q.ans : q.opts[q.ans]
        });
      }
    });
  }

  function updateHUD() {
    const hud = document.getElementById('gameHUD');
    if (!hud) return;
    const answeredCount = qLog.filter(Boolean).length;
    hud.innerHTML = `
      <div class="hud-pill">XP +${xpEarned}</div>
      <div class="hud-pill ${combo >= 3 ? 'hot' : ''}">Combo x${combo}</div>
      ${mode === 'speed' ? `<div class="hud-pill ${speedLeft <= 10 ? 'hot' : ''}">${speedLeft}s</div>` : `<div class="hud-pill">${lives > 50 ? 'Lives ∞' : 'Lives ' + lives}</div>`}
      <div class="hud-pill">${qScore}/${answeredCount || 0}</div>
    `;
  }

  function navFooterHtml() {
    const canBack = qIdx > 0;
    const logged = qLog[qIdx];
    const canNext = !!logged || qAnswered;
    const isLast = qIdx >= qData.length - 1;
    const nextLabel = isLast && canNext ? 'Finish 🏁' : 'Next →';
    return `
      <div class="q-footer q-footer-nav">
        <button class="btn" id="qPrev" ${canBack ? '' : 'disabled'} onclick="prevQ()">← Back</button>
        <span class="q-nav-hint">${qIdx + 1} / ${qData.length}${logged ? ' · answered' : ''}</span>
        <button class="btn btn-primary" id="qNext" ${canNext ? '' : 'disabled'} onclick="nextQ()">${nextLabel}</button>
      </div>
    `;
  }

  function renderQ() {
    // Only end if we walked past the end (Finish) or lives are gone while on unanswered frontier
    if (qIdx >= qData.length) {
      showResult();
      return;
    }
    if (lives <= 0 && !qLog[qIdx] && qIdx >= furthestIdx) {
      showResult();
      return;
    }

    const q = qData[qIdx];
    const logged = qLog[qIdx];
    qAnswered = !!logged;

    const fill = Math.round((Math.max(furthestIdx, qIdx) / qData.length) * 100);
    const fillEl = document.getElementById('qFill');
    if (fillEl) fillEl.style.width = Math.min(100, fill) + '%';
    const meta = document.getElementById('qMeta');
    if (meta) {
      const review = logged ? ' · 👀 reviewing' : '';
      meta.textContent = `Q ${qIdx + 1}/${qData.length} · Score ${qScore}${review}`;
    }
    updateHUD();

    const card = document.getElementById('qCard');
    if (!card) return;
    startSpeedTimer();

    const flavor = mode === 'boss' && qIdx % 7 === 0 && !logged
      ? `<div class="q-flavor">${pick(BOSS_TAUNT)}</div>` : '';

    if (q.type === 'sub') {
      card.innerHTML = `
        ${flavor}
        <span class="q-type q-type-sub">⌨️ ORGANIC NAMING · type exact IUPAC</span>
        <div class="q-text">${q.q}</div>
        <div class="sub-row">
          <input id="subIn" class="sub-in" placeholder="Type exact answer…" autocomplete="off" spellcheck="false"
            ${logged ? 'disabled' : ''} value="${logged && logged.typed != null ? escapeAttr(logged.typed) : ''}"
            onkeydown="if(event.key==='Enter') checkSub()">
          <button class="btn btn-primary" onclick="checkSub()" ${logged ? 'disabled' : ''}>Check ↵</button>
        </div>
        <div class="q-feedback" id="qFb"></div>
        ${navFooterHtml()}
      `;
      if (logged && revealNow()) {
        const inp = document.getElementById('subIn');
        if (inp) inp.classList.add(logged.correct ? 'ok' : 'bad');
        const fb = document.getElementById('qFb');
        if (fb) {
          fb.innerHTML = logged.feedbackHtml;
          fb.className = 'q-feedback show ' + (logged.correct ? 'correct' : 'wrong');
        }
      } else if (!logged) {
        setTimeout(() => document.getElementById('subIn')?.focus(), 60);
      }
    } else {
      card.innerHTML = `
        ${flavor}
        <span class="q-type q-type-obj">🎯 MULTIPLE CHOICE</span>
        <div class="q-text">${q.q}</div>
        <div class="opts">
          ${q.opts.map((o, i) => `<button class="opt" onclick="pickOpt(${i})"><span class="opt-letter">${String.fromCharCode(65 + i)}</span> ${o}</button>`).join('')}
        </div>
        <div class="q-feedback" id="qFb"></div>
        ${navFooterHtml()}
      `;
      if (logged) {
        document.querySelectorAll('.opt').forEach(o => o.classList.add('locked'));
        if (revealNow()) {
          if (logged.pick != null && logged.pick !== q.ans) {
            document.querySelectorAll('.opt')[logged.pick]?.classList.add('wrong');
          }
          document.querySelectorAll('.opt')[q.ans]?.classList.add('correct');
          const fb = document.getElementById('qFb');
          if (fb) {
            fb.innerHTML = logged.feedbackHtml;
            fb.className = 'q-feedback show ' + (logged.correct ? 'correct' : 'wrong');
          }
        } else if (logged.pick != null && logged.pick >= 0) {
          document.querySelectorAll('.opt')[logged.pick]?.classList.add('picked');
        }
      }
    }

    card.classList.remove('shake', 'pop');
    void card.offsetWidth;
    card.classList.add('pop');
  }

  function escapeAttr(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;');
  }

  function gainCombo() {
    combo++;
    if (combo > maxCombo) maxCombo = combo;
    if (combo >= 3) sfxCombo();
  }
  function breakCombo() { combo = 0; }

  function awardForCorrect() {
    let pts = 10;
    if (combo >= 5) pts += 15;
    else if (combo >= 3) pts += 8;
    else if (combo >= 2) pts += 4;
    if (mode === 'boss') pts += 5;
    if (mode === 'speed') pts += 3;
    xpEarned += pts;
    const r = addXP(pts, subjectId);
    if (r.leveled) {
      sfxLevel();
      toast(`🆙 LEVEL UP! You are now Level ${r.level}`);
    }
  }

  function whyBox(q, extra) {
    // Crash-course reason — never "go read notes"
    let why = q.why || '';
    if (!why && q.type === 'obj' && q.opts && q.ans != null) {
      why = `${q.opts[q.ans]} is the standard fact for this question — lock the definition/theorist/number to that exact option.`;
    }
    if (!why && q.type === 'sub') {
      why = `Write exactly: ${q.ans}. For organic names, every hyphen, comma, and letter can decide pass/fail.`;
    }
    if (extra) why = extra + (why ? ' ' + why : '');
    if (!why) return '';
    return `<div class="why"><strong>💡 Why:</strong> ${why}</div>`;
  }

  function pickOpt(i) {
    if (qLog[qIdx] || qAnswered) return; // already answered — review only
    qAnswered = true;
    const q = qData[qIdx];
    document.querySelectorAll('.opt').forEach(o => o.classList.add('locked'));
    const fb = document.getElementById('qFb');
    let feedbackHtml = '';
    let correct = false;
    const letter = String.fromCharCode(65 + q.ans);
    clearSpeedTimer();
    if (i === q.ans) {
      correct = true;
      gainCombo();
      awardForCorrect();
      sfxCorrect();
      if (revealNow()) {
        document.querySelectorAll('.opt')[i].classList.add('correct');
        feedbackHtml = `✅ ${pick(HYPE)}<br><strong>You chose ${letter}. ${q.opts[q.ans]}</strong>${whyBox(q)}`;
        fb.innerHTML = feedbackHtml;
        fb.className = 'q-feedback show correct';
      } else {
        document.querySelectorAll('.opt')[i].classList.add('picked');
      }
      spawnFloat('+XP');
    } else {
      breakCombo();
      lives--;
      sfxWrong();
      document.getElementById('qCard')?.classList.add('shake');
      const yours = String.fromCharCode(65 + i);
      if (revealNow()) {
        document.querySelectorAll('.opt')[i].classList.add('wrong');
        document.querySelectorAll('.opt')[q.ans]?.classList.add('correct');
        feedbackHtml = `❌ ${pick(ROAST)}<br><strong>You chose ${yours}. Correct: ${letter}. ${q.opts[q.ans]}</strong>${whyBox(q)}`;
        fb.innerHTML = feedbackHtml;
        fb.className = 'q-feedback show wrong';
      } else {
        document.querySelectorAll('.opt')[i].classList.add('picked');
        if (fb) { fb.innerHTML = ''; fb.className = 'q-feedback'; }
      }
    }
    qLog[qIdx] = { correct, pick: i, feedbackHtml };
    recomputeScore();
    if (qIdx > furthestIdx) furthestIdx = qIdx;
    updateHUD();
    // refresh footer (enable Next)
    const foot = document.querySelector('.q-footer-nav');
    if (foot) foot.outerHTML = navFooterHtml();
  }

  function checkSub() {
    if (qLog[qIdx] || qAnswered) return;
    const inp = document.getElementById('subIn');
    if (!inp || !inp.value.trim()) return;
    qAnswered = true;
    const q = qData[qIdx];
    const fb = document.getElementById('qFb');
    const btn = inp.nextElementSibling;
    if (btn) btn.disabled = true;
    inp.disabled = true;
    const typed = inp.value.trim();
    let feedbackHtml = '';
    let correct = false;
    clearSpeedTimer();
    if (answersMatch(typed, q.ans, q.alts)) {
      correct = true;
      gainCombo();
      awardForCorrect();
      sfxCorrect();
      if (revealNow()) {
        inp.classList.add('ok');
        feedbackHtml = `✅ ${pick(HYPE)} Spelling locked in.<br><strong>Answer: ${q.ans}</strong>${whyBox(q)}`;
        fb.innerHTML = feedbackHtml;
        fb.className = 'q-feedback show correct';
      }
      spawnFloat('+XP');
    } else {
      breakCombo();
      lives--;
      sfxWrong();
      document.getElementById('qCard')?.classList.add('shake');
      if (revealNow()) {
        inp.classList.add('bad');
        feedbackHtml = `❌ ${pick(ROAST)}<br>You typed: <em>${escapeAttr(typed)}</em><br>Correct: <strong style="font-family:monospace">${q.ans}</strong>${whyBox(q)}`;
        fb.innerHTML = feedbackHtml;
        fb.className = 'q-feedback show wrong';
      } else if (fb) {
        fb.innerHTML = '';
        fb.className = 'q-feedback';
      }
    }
    qLog[qIdx] = { correct, typed, feedbackHtml };
    recomputeScore();
    if (qIdx > furthestIdx) furthestIdx = qIdx;
    updateHUD();
    const foot = document.querySelector('.q-footer-nav');
    if (foot) foot.outerHTML = navFooterHtml();
  }

  function prevQ() {
    if (qIdx <= 0) return;
    qIdx--;
    renderQ();
  }

  function nextQ() {
    // must have answered current question before moving forward into new territory
    if (!qLog[qIdx] && !qAnswered) return;
    if (qIdx >= qData.length - 1) {
      // finish
      qIdx = qData.length;
      showResult();
      return;
    }
    qIdx++;
    if (qIdx > furthestIdx) furthestIdx = qIdx;
    renderQ();
  }

  function showResult() {
    clearSpeedTimer();
    const card = document.getElementById('qCard');
    if (card) card.style.display = 'none';
    const fillEl = document.getElementById('qFill');
    if (fillEl) fillEl.style.width = '100%';
    const res = document.getElementById('qResult');
    if (!res) return;
    res.classList.add('show');
    const attempted = Math.min(qIdx + (lives <= 0 && !qAnswered ? 0 : 0), qData.length);
    const total = qData.length;
    const done = lives <= 0 && qIdx < total;
    const pct = total ? Math.round((qScore / Math.max(qIdx, 1)) * 100) : 0;
    const pctFull = total ? Math.round((qScore / total) * 100) : 0;
    recordScore(subjectId, pctFull);
    const st = getState();

    let title = '🎉 Run Complete!';
    if (done) title = '💀 Out of lives — boss wins this round';
    else if (pctFull >= 85) title = '👑 LEGENDARY — Exam ready';
    else if (pctFull >= 70) title = '🔥 Strong clear — keep stacking XP';
    else if (pctFull >= 50) title = '💪 Mid-clear — revenge arc unlocked';
    else title = '🛠️ Tutorial complete — now go read the notes tab';

    const scoreEl = document.getElementById('resScore');
    const msgEl = document.getElementById('resMsg');
    if (scoreEl) scoreEl.textContent = `${qScore} / ${total}`;
    let html = `
      <div class="res-title">${title}</div>
      <div class="res-stats">
        <div><b>${pctFull}%</b><span>accuracy</span></div>
        <div><b>x${maxCombo}</b><span>max combo</span></div>
        <div><b>+${xpEarned}</b><span>XP earned</span></div>
        <div><b>Lv ${st.level}</b><span>total XP ${st.xp}</span></div>
      </div>
    `;
    if (qWrong.length) {
      html += `<div class="miss-box"><strong>Revenge list (missed):</strong><ul>`;
      qWrong.slice(0, 12).forEach(w => {
        html += `<li>${w.q}<br><span class="miss-ans">→ ${w.correct}</span></li>`;
      });
      if (qWrong.length > 12) html += `<li>…+${qWrong.length - 12} more — retake to crush them</li>`;
      html += `</ul></div>`;
    }
    if (msgEl) msgEl.innerHTML = html;
    confettiLite();
  }

  function spawnFloat(txt) {
    const card = document.getElementById('qCard');
    if (!card) return;
    const el = document.createElement('div');
    el.className = 'float-xp';
    el.textContent = txt;
    card.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
  }

  function confettiLite() {
    const wrap = document.createElement('div');
    wrap.className = 'confetti-wrap';
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = ['#145C38','#E3A857','#0B3D26','#A96F14','#EDF3EA'][i % 5];
      p.style.animationDelay = (Math.random() * 0.5) + 's';
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 2200);
  }

  // ── Tabs ──────────────────────────────────────────────
  function switchTab(btn, id) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(id)?.classList.add('active');
  }
  function toggleModel(id) {
    document.getElementById(id)?.classList.toggle('open');
  }

  // ── Mode launchers used by subject pages ──────────────
  function startMode(modeName, bank, opts) {
    opts = opts || {};
    initQuiz(bank, Object.assign({ mode: modeName }, opts));
    // jump to quiz tab if present
    const quizBtn = document.querySelector('[data-tab="tabQuiz"], .tab-btn[onclick*="tabQuiz"]');
    if (quizBtn) quizBtn.click();
    else {
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      document.getElementById('tabQuiz')?.classList.add('active');
    }
  }

  // ── Home page player card ─────────────────────────────
  function renderPlayerCard(elId) {
    const el = document.getElementById(elId || 'playerCard');
    if (!el) return;
    const s = getState();
    const next = s.level * 200;
    const into = s.xp % 200;
    const pct = Math.round((into / 200) * 100);
    el.innerHTML = `
      <div class="player-card">
        <div class="pc-left">
          <div class="pc-avatar">★</div>
          <div>
            <div class="pc-title">Soma · Level ${s.level}</div>
            <div class="pc-sub">${s.xp} XP on this device</div>
          </div>
        </div>
        <div class="pc-bar"><div class="pc-fill" style="width:${pct}%"></div></div>
        <div class="pc-xp">${into} / 200 XP to next level</div>
      </div>
    `;
  }

  // expose globals for inline handlers
  window.initFlashcards = initFlashcards;
  window.fcFlip = fcFlip;
  window.fcPrev = fcPrev;
  window.fcNext = fcNext;
  window.fcShuffle = fcShuffle;
  window.initQuiz = initQuiz;
  window.pickOpt = pickOpt;
  window.checkSub = checkSub;
  window.nextQ = nextQ;
  window.prevQ = prevQ;
  window.switchTab = switchTab;
  window.toggleModel = toggleModel;
  window.startMode = startMode;
  window.renderPlayerCard = renderPlayerCard;
  window.getArenaState = getState;
  window.shuffleArr = shuffleArr;
})();

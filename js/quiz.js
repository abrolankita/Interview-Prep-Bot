/**
 * quiz.js — All-5-questions-on-one-screen layout.
 * Questions are rendered as cards stacked vertically.
 * User answers all 5, submits each individually, then sees results summary.
 */

const Quiz = (() => {

  let state = {
    questions:          [],
    answers:            {},    // { questionIndex: selectedOptionIndex }
    submitted:          {},    // { questionIndex: true } — which have been submitted
    correct:            0,
    wrong:              0,
    sessionNumber:      1,
    profile:            null,
    usedIds:            new Set(),
    onSessionComplete:  null,
    resumeData:         null,
    jdData:             null,
    aiMode:             false
  };

  let dom = {};

  // ── Init ───────────────────────────────────────
  function init(onSessionComplete) {
    state.onSessionComplete = onSessionComplete;
    dom = {
      quizPage:       document.getElementById('page-quiz'),
      questionsList:  document.getElementById('questions-list'),
      sessionComplete:document.getElementById('session-complete'),
      loadingOverlay: document.getElementById('quiz-loading-overlay'),
      interviewerName:document.getElementById('quiz-interviewer-name'),
      interviewerIcon:document.getElementById('quiz-interviewer-icon'),
      sessionNumber:  document.getElementById('quiz-session-number'),
      progressLabel:  document.getElementById('quiz-progress-label'),
      progressBar:    document.getElementById('quiz-progress-bar'),
      correctCount:   document.getElementById('correct-count'),
      wrongCount:     document.getElementById('wrong-count'),
      finalScorePct:  document.getElementById('final-score-pct'),
      finalCorrect:   document.getElementById('final-correct'),
      finalWrong:     document.getElementById('final-wrong'),
      sessionSummary: document.getElementById('session-summary-text'),
      aiModeBadge:    document.getElementById('ai-mode-badge')
    };
  }

  // ── Start session ──────────────────────────────
  async function startSession(profile, resumeData, jdData, sessionNumber) {
    state.profile       = profile;
    state.resumeData    = resumeData;
    state.jdData        = jdData;
    state.sessionNumber = sessionNumber || 1;
    state.answers       = {};
    state.submitted     = {};
    state.correct       = 0;
    state.wrong         = 0;

    // Update header
    dom.interviewerName.textContent = profile.name;
    dom.interviewerIcon.textContent = profile.icon;
    dom.sessionNumber.textContent   = state.sessionNumber;

    // Hide complete, show loading
    dom.sessionComplete.style.display = 'none';
    dom.questionsList.innerHTML       = '';
    showLoading(true);

    try {
      let questions;
      state.aiMode = Gemini.hasApiKey();

      if (state.aiMode) {
        // AI-generated via Gemini
        questions = await Gemini.generateQuestions(profile, resumeData, jdData, state.sessionNumber);
        if (dom.aiModeBadge) dom.aiModeBadge.style.display = 'inline-flex';
      } else {
        // Fallback: local bank
        const raw = Generator.generateBatch(profile, resumeData, jdData, state.usedIds, 5);
        questions  = raw.map(q => Generator.shuffleOptions(q));
        questions.forEach(q => state.usedIds.add(q.id));
        if (dom.aiModeBadge) dom.aiModeBadge.style.display = 'none';
      }

      state.questions = questions;
      showLoading(false);
      renderAllQuestions();
      updateProgress();

    } catch (err) {
      showLoading(false);
      if (err.message === 'NO_API_KEY' || state.aiMode) {
        // Fallback to local bank
        state.aiMode   = false;
        const raw      = Generator.generateBatch(profile, resumeData, jdData, state.usedIds, 5);
        state.questions = raw.map(q => Generator.shuffleOptions(q));
        state.questions.forEach(q => state.usedIds.add(q.id));
        if (dom.aiModeBadge) dom.aiModeBadge.style.display = 'none';
        renderAllQuestions();
        updateProgress();
        if (err.message !== 'NO_API_KEY') {
          console.warn('Gemini error, fell back to local bank:', err.message);
        }
      } else {
        dom.questionsList.innerHTML = '<p style="color:var(--md-error);padding:24px">Error: ' + err.message + '</p>';
      }
    }
  }

  function showLoading(show) {
    if (dom.loadingOverlay) dom.loadingOverlay.style.display = show ? 'flex' : 'none';
  }

  // ── Render all 5 questions ─────────────────────
  function renderAllQuestions() {
    dom.questionsList.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    state.questions.forEach((q, qIdx) => {
      const card = document.createElement('div');
      card.className = 'mdc-card question-card-multi';
      card.id = 'question-card-' + qIdx;

      // Difficulty class
      const diffCls = (q.difficulty || 'medium').toLowerCase();

      card.innerHTML = `
        <div class="qm-header">
          <div class="qm-meta">
            <span class="mdc-chip question-number-chip">
              <span class="material-icons mdc-chip__icon">help_outline</span>
              Q${qIdx + 1}
            </span>
            <span class="mdc-chip question-category-chip">${q.category || ''}</span>
            <span class="mdc-chip question-difficulty-chip ${diffCls}">${q.difficulty || 'Medium'}</span>
            ${q.aiGenerated ? '<span class="mdc-chip ai-chip"><span class="material-icons" style="font-size:13px;margin-right:3px">auto_awesome</span>AI</span>' : ''}
          </div>
        </div>
        <h3 class="qm-question-text">${escHtml(q.text)}</h3>
        <div class="qm-options" id="options-${qIdx}">
          ${q.options.map((opt, i) => `
            <div class="option-item" data-qidx="${qIdx}" data-oidx="${i}">
              <span class="option-letter">${letters[i]}</span>
              <span class="option-text">${escHtml(opt)}</span>
              <span class="option-result-icon material-icons" style="display:none"></span>
            </div>
          `).join('')}
        </div>
        <div class="qm-actions">
          <button class="mdc-button mdc-button--outlined qm-submit-btn" id="submit-btn-${qIdx}" disabled>
            <span class="mdc-button__ripple"></span>
            <span class="mdc-button__label">Submit Answer</span>
          </button>
        </div>
        <div class="feedback-panel" id="feedback-${qIdx}" style="display:none"></div>
      `;

      dom.questionsList.appendChild(card);

      // Wire option clicks
      card.querySelectorAll('.option-item').forEach(function (el) {
        el.addEventListener('click', function () {
          const qi = parseInt(this.dataset.qidx);
          const oi = parseInt(this.dataset.oidx);
          selectOption(qi, oi);
        });
      });

      // Wire submit button
      const submitBtn = card.querySelector('.qm-submit-btn');
      submitBtn.addEventListener('click', function () {
        submitQuestion(qIdx);
      });
    });
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ── Select an option ───────────────────────────
  function selectOption(qIdx, oIdx) {
    if (state.submitted[qIdx]) return;
    state.answers[qIdx] = oIdx;

    // Highlight selected
    const container = document.getElementById('options-' + qIdx);
    if (!container) return;
    container.querySelectorAll('.option-item').forEach(function (el, i) {
      el.classList.toggle('selected', i === oIdx);
    });

    // Enable submit
    const btn = document.getElementById('submit-btn-' + qIdx);
    if (btn) btn.disabled = false;
  }

  // ── Submit one question ────────────────────────
  function submitQuestion(qIdx) {
    if (state.submitted[qIdx]) return;
    const selectedOIdx = state.answers[qIdx];
    if (selectedOIdx === undefined) return;

    state.submitted[qIdx] = true;
    const q          = state.questions[qIdx];
    const isCorrect  = selectedOIdx === q.correctIndex;
    if (isCorrect) state.correct++; else state.wrong++;

    // Update header chips
    dom.correctCount.textContent = state.correct;
    dom.wrongCount.textContent   = state.wrong;

    // Style options
    const container = document.getElementById('options-' + qIdx);
    container.querySelectorAll('.option-item').forEach(function (el, i) {
      el.classList.add('disabled');
      const icon = el.querySelector('.option-result-icon');

      if (i === q.correctIndex) {
        el.classList.add('correct');
        icon.textContent = 'check_circle';
        icon.className   = 'option-result-icon material-icons correct';
        icon.style.display = 'block';
      } else if (i === selectedOIdx && !isCorrect) {
        el.classList.add('wrong');
        icon.textContent = 'cancel';
        icon.className   = 'option-result-icon material-icons wrong';
        icon.style.display = 'block';
      }

      // Wrong explanation per option
      const existing = el.querySelector('.option-wrong-exp');
      if (existing) existing.remove();
      if (i !== q.correctIndex && q.wrongExplanations && q.wrongExplanations[i]) {
        const expEl = document.createElement('span');
        expEl.className   = 'option-wrong-exp';
        expEl.textContent = q.wrongExplanations[i];
        el.appendChild(expEl);
      }
    });

    // Show feedback panel
    renderFeedback(qIdx, q, isCorrect);

    // Hide submit button
    const btn = document.getElementById('submit-btn-' + qIdx);
    if (btn) btn.style.display = 'none';

    // Track answer
    Tracker.recordAnswer({
      questionId: q.id,
      category:   q.category,
      difficulty: q.difficulty,
      correct:    isCorrect,
      profileId:  state.profile.id
    });

    updateProgress();

    // Check if all submitted
    if (Object.keys(state.submitted).length === state.questions.length) {
      setTimeout(showSessionComplete, 600);
    }
  }

  function renderFeedback(qIdx, q, isCorrect) {
    const panel = document.getElementById('feedback-' + qIdx);
    if (!panel) return;

    panel.style.display = 'block';
    panel.className     = 'feedback-panel ' + (isCorrect ? 'correct' : 'wrong');

    let html = `
      <div class="feedback-panel__header">
        <span class="material-icons">${isCorrect ? 'check_circle' : 'cancel'}</span>
        <span class="mdc-typography--subtitle1">${isCorrect ? 'Correct!' : 'Not quite right'}</span>
      </div>
      <div class="feedback-panel__body">
        <p class="mdc-typography--body2">${escHtml(q.explanation)}</p>
    `;

    if (!isCorrect) {
      html += `
        <div class="feedback-panel__correct-answer">
          <span class="material-icons">lightbulb</span>
          <span class="mdc-typography--body2">Correct answer: <strong>${escHtml(q.options[q.correctIndex])}</strong></span>
        </div>
      `;
    }

    html += '</div>';
    panel.innerHTML = html;
  }

  // ── Progress ───────────────────────────────────
  function updateProgress() {
    const total    = state.questions.length || 5;
    const answered = Object.keys(state.submitted).length;
    dom.progressLabel.textContent = answered + ' / ' + total;
    const pct  = answered / total;
    const fill = dom.progressBar && dom.progressBar.querySelector('.mdc-linear-progress__primary-bar');
    if (fill) fill.style.transform = 'scaleX(' + pct + ')';
  }

  // ── Session complete ───────────────────────────
  function showSessionComplete() {
    const total = state.questions.length;
    const pct   = Math.round((state.correct / total) * 100);

    dom.finalScorePct.textContent  = pct + '%';
    dom.finalCorrect.textContent   = state.correct;
    dom.finalWrong.textContent     = state.wrong;
    dom.finalScorePct.style.color  = pct >= 80 ? 'var(--md-success)' : pct >= 50 ? 'var(--md-warning)' : 'var(--md-error)';
    dom.sessionSummary.textContent = pct >= 80
      ? 'Outstanding! You scored ' + pct + '% — you\'re well prepared for this interview.'
      : pct >= 50
      ? 'Good effort! You scored ' + pct + '%. Review the questions you missed and try again.'
      : 'You scored ' + pct + '%. Don\'t worry — review the explanations and keep practicing!';

    dom.sessionComplete.style.display = 'block';
    dom.sessionComplete.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (state.onSessionComplete) {
      state.onSessionComplete({
        sessionNumber: state.sessionNumber,
        profileId:     state.profile.id,
        profileName:   state.profile.name,
        correct:       state.correct,
        wrong:         state.wrong,
        total,
        score:         pct,
        aiGenerated:   state.aiMode,
        timestamp:     Date.now()
      });
    }
  }

  function resetUsedIds() { state.usedIds.clear(); }

  return { init, startSession, resetUsedIds };
})();

/**
 * tracker.js
 * Persists session history and per-question stats in localStorage.
 * Renders the History page: summary stats, score trend chart,
 * category accuracy chart, and session log.
 */

const Tracker = (() => {

  const STORAGE_KEY = 'interview_bot_history';
  const ANSWERS_KEY = 'interview_bot_answers';

  // ── Persistence helpers ────────────────────────
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  }

  function saveHistory(sessions) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }

  function loadAnswers() {
    try { return JSON.parse(localStorage.getItem(ANSWERS_KEY)) || []; }
    catch { return []; }
  }

  function saveAnswers(answers) {
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
  }

  // ── Record a single answer ─────────────────────
  function recordAnswer(data) {
    const answers = loadAnswers();
    answers.push({ ...data, ts: Date.now() });
    saveAnswers(answers);
  }

  // ── Save a completed session ───────────────────
  function saveSession(sessionData) {
    const sessions = loadHistory();
    sessions.push(sessionData);
    saveHistory(sessions);
  }

  // ── Clear all history ──────────────────────────
  function clearAll() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ANSWERS_KEY);
  }

  // ── Compute summary stats ──────────────────────
  function getStats() {
    const sessions = loadHistory();
    const answers  = loadAnswers();
    if (!sessions.length) return null;

    const totalSessions   = sessions.length;
    const totalQuestions  = answers.length;
    const totalCorrect    = answers.filter(a => a.correct).length;
    const accuracy        = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const bestScore       = sessions.reduce((best, s) => Math.max(best, s.score), 0);

    // Per-category accuracy
    const catMap = {};
    answers.forEach(a => {
      if (!catMap[a.category]) catMap[a.category] = { correct: 0, total: 0 };
      catMap[a.category].total++;
      if (a.correct) catMap[a.category].correct++;
    });
    const categoryAccuracy = Object.entries(catMap).map(([cat, v]) => ({
      category: cat,
      accuracy: Math.round((v.correct / v.total) * 100),
      total: v.total
    })).sort((a, b) => b.total - a.total);

    return { totalSessions, totalQuestions, accuracy, bestScore, categoryAccuracy, sessions };
  }

  // ── Render the History page ────────────────────
  let scoreTrendChart = null;
  let categoryChart   = null;

  function renderHistory() {
    const stats = getStats();
    const sessions = loadHistory();

    // Summary stats
    document.getElementById('stat-total-sessions').textContent  = stats ? stats.totalSessions  : 0;
    document.getElementById('stat-total-questions').textContent = stats ? stats.totalQuestions : 0;
    document.getElementById('stat-accuracy').textContent        = stats ? `${stats.accuracy}%`  : '0%';
    document.getElementById('stat-best-score').textContent      = stats ? `${stats.bestScore}%` : '0%';

    renderScoreTrendChart(sessions);
    renderCategoryChart(stats ? stats.categoryAccuracy : []);
    renderSessionLog(sessions);
  }

  function renderScoreTrendChart(sessions) {
    const ctx = document.getElementById('score-chart').getContext('2d');
    if (scoreTrendChart) { scoreTrendChart.destroy(); scoreTrendChart = null; }

    if (!sessions.length) {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      return;
    }

    const labels = sessions.map((s, i) => `S${i + 1}`);
    const data   = sessions.map(s => s.score);

    scoreTrendChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Score %',
          data,
          borderColor: '#1a73e8',
          backgroundColor: 'rgba(26,115,232,0.1)',
          pointBackgroundColor: data.map(v => v >= 80 ? '#1e8e3e' : v >= 50 ? '#f29900' : '#d93025'),
          pointRadius: 5,
          tension: 0.3,
          fill: true
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 0, max: 100, ticks: { callback: v => `${v}%` } }
        }
      }
    });
  }

  function renderCategoryChart(categoryAccuracy) {
    const ctx = document.getElementById('category-chart').getContext('2d');
    if (categoryChart) { categoryChart.destroy(); categoryChart = null; }

    if (!categoryAccuracy.length) {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      return;
    }

    const top = categoryAccuracy.slice(0, 7);
    const colors = top.map(c =>
      c.accuracy >= 80 ? '#1e8e3e' : c.accuracy >= 50 ? '#f29900' : '#d93025'
    );

    categoryChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: top.map(c => c.category.length > 16 ? c.category.substring(0, 14) + '…' : c.category),
        datasets: [{
          label: 'Accuracy %',
          data: top.map(c => c.accuracy),
          backgroundColor: colors,
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 0, max: 100, ticks: { callback: v => `${v}%` } },
          x: { ticks: { font: { size: 11 } } }
        }
      }
    });
  }

  function renderSessionLog(sessions) {
    const list  = document.getElementById('session-log-list');
    const empty = document.getElementById('history-empty');

    if (!sessions.length) {
      empty.style.display = 'block';
      list.innerHTML = '';
      return;
    }
    empty.style.display = 'none';

    // Reverse so newest first
    const reversed = [...sessions].reverse();
    const items = reversed.map((s, i) => {
      const num    = sessions.length - i;
      const date   = new Date(s.timestamp).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
      const time   = new Date(s.timestamp).toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit' });
      const cls    = s.score >= 80 ? 'high' : s.score >= 50 ? 'mid' : 'low';
      const profile = Profiles.getById(s.profileId);
      const badgeBg = profile ? profile.bgColor : '#e8f0fe';
      const badgeColor = profile ? profile.color : '#1a73e8';

      return `
        <div class="session-log-item">
          <div class="session-log-item__avatar">#${num}</div>
          <div class="session-log-item__info">
            <div class="session-log-item__title">Session ${num} · ${s.profileName}</div>
            <div class="session-log-item__subtitle">${date} at ${time} &nbsp;·&nbsp; ${s.correct}/${s.total} correct</div>
          </div>
          <span class="session-log-item__badge" style="background:${badgeBg};color:${badgeColor}">${profile ? profile.badge : 'Mixed'}</span>
          <span class="session-log-item__score ${cls}">${s.score}%</span>
        </div>`;
    });

    list.innerHTML = items.join('');
  }

  return { recordAnswer, saveSession, clearAll, getStats, renderHistory };
})();

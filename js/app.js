/**
 * app.js — Main orchestrator
 */

(function () {
  'use strict';

  // ── App state ──────────────────────────────────
  const appState = {
    resumeData: null,
    jdData: null,
    selectedProfileId: 'hiring-manager',
    sessionNumber: 1
  };

  // ── Snackbar ───────────────────────────────────
  function showSnack(message) {
    const label = document.getElementById('snackbar-label');
    const el    = document.getElementById('snackbar');
    if (label) label.textContent = message;
    if (el) {
      el.classList.add('mdc-snackbar--open');
      setTimeout(() => el.classList.remove('mdc-snackbar--open'), 3000);
    }
  }

  // ── Navigation ─────────────────────────────────
  function navigate(target) {
    ['setup', 'quiz', 'history'].forEach(name => {
      const page = document.getElementById('page-' + name);
      const btn  = document.getElementById('nav-' + name);
      if (page) page.classList.toggle('page--active', name === target);
      if (btn)  btn.classList.toggle('nav-btn--active', name === target);
    });
    if (target === 'history') Tracker.renderHistory();
  }

  document.getElementById('nav-setup').addEventListener('click',   () => navigate('setup'));
  document.getElementById('nav-quiz').addEventListener('click',    () => navigate('quiz'));
  document.getElementById('nav-history').addEventListener('click', () => navigate('history'));

  // ── Status helper ──────────────────────────────
  function setStatus(statusId, state, text) {
    const el    = document.getElementById(statusId);
    const icon  = el.querySelector('.status-icon');
    const label = el.querySelector('.status-text');
    el.className = 'upload-status' + (state === 'success' ? ' status--success' : state === 'error' ? ' status--error' : '');
    icon.className = 'material-icons status-icon status-icon--' + (state === 'success' ? 'success' : state === 'error' ? 'error' : 'pending');
    icon.textContent = state === 'success' ? 'check_circle' : state === 'error' ? 'error' : 'hourglass_top';
    label.textContent = text;
  }

  // ── File handler ───────────────────────────────
  async function handleFile(file, type) {
    if (!file) return;
    const statusId = type === 'resume' ? 'resume-status' : 'jd-status';
    setStatus(statusId, 'loading', 'Reading ' + file.name + '…');
    try {
      const text = await Parser.readFile(file);
      if (type === 'resume') {
        appState.resumeData = Parser.parseResume(text);
        if (!appState.resumeData) throw new Error('Could not parse resume — make sure it has text content');
        setStatus(statusId, 'success', 'Resume loaded: ' + file.name);
      } else {
        appState.jdData = Parser.parseJD(text);
        if (!appState.jdData) throw new Error('Could not parse JD — make sure it has text content');
        setStatus(statusId, 'success', 'JD loaded: ' + file.name);
      }
      checkReadyState();
      generatePrepInsights(); // Generate after both uploads
    } catch (err) {
      setStatus(statusId, 'error', err.message);
      showSnack(err.message);
    }
  }

  // ── Wire up file inputs ────────────────────────
  function wireUpload(inputId, dropZoneId, browseBtnId, type) {
    const input     = document.getElementById(inputId);
    const dropZone  = document.getElementById(dropZoneId);
    const browseBtn = document.getElementById(browseBtnId);

    // Browse button click → open file picker
    browseBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      input.click();
    });

    // File selected via picker
    input.addEventListener('change', function () {
      if (this.files && this.files[0]) {
        handleFile(this.files[0], type);
        this.value = ''; // allow re-selecting same file
      }
    });

    // Drag over
    dropZone.addEventListener('dragover', function (e) {
      e.preventDefault();
      e.stopPropagation();
      this.classList.add('drag-over');
    });

    // Drag leave
    dropZone.addEventListener('dragleave', function (e) {
      e.preventDefault();
      this.classList.remove('drag-over');
    });

    // Drop
    dropZone.addEventListener('drop', function (e) {
      e.preventDefault();
      e.stopPropagation();
      this.classList.remove('drag-over');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file, type);
    });

    // Click anywhere on drop zone (not the button) also opens picker
    dropZone.addEventListener('click', function (e) {
      if (e.target === browseBtn || browseBtn.contains(e.target)) return;
      input.click();
    });
  }

  // ── Ready check ────────────────────────────────
  function checkReadyState() {
    const btn  = document.getElementById('start-btn');
    const hint = document.getElementById('setup-hint');
    const ready = !!(appState.resumeData && appState.jdData);
    btn.disabled = !ready;
    if (!appState.resumeData && !appState.jdData) {
      hint.textContent = 'Upload your resume and job description to begin';
    } else if (!appState.resumeData) {
      hint.textContent = 'Now upload your resume to continue';
    } else if (!appState.jdData) {
      hint.textContent = 'Now upload a job description to continue';
    } else {
      hint.textContent = 'Ready! ' + appState.resumeData.skills.length + ' skills in resume · ' + appState.jdData.requiredSkills.length + ' required in JD';
    }
  }

  // ── Interviewer chips ──────────────────────────
  function renderInterviewerChips() {
    const grid = document.getElementById('interviewer-grid');
    grid.innerHTML = '';
    Profiles.getAll().forEach(function (profile) {
      const chip = document.createElement('div');
      chip.className = 'interviewer-chip' + (profile.id === appState.selectedProfileId ? ' selected' : '');
      chip.innerHTML =
        '<span class="material-icons interviewer-chip__icon" style="color:' + profile.color + '">' + profile.icon + '</span>' +
        '<span class="interviewer-chip__name">' + profile.name + '</span>' +
        '<span class="interviewer-chip__desc">' + profile.description + '</span>';
      chip.addEventListener('click', function () {
        document.querySelectorAll('.interviewer-chip').forEach(function (c) { c.classList.remove('selected'); });
        chip.classList.add('selected');
        appState.selectedProfileId = profile.id;
      });
      grid.appendChild(chip);
    });
  }

  // ── Start interview ────────────────────────────
  document.getElementById('start-btn').addEventListener('click', function () {
    if (!appState.resumeData || !appState.jdData) return;
    const profile = Profiles.getById(appState.selectedProfileId);
    appState.sessionNumber = 1;
    Quiz.resetUsedIds();  // fresh start when beginning a new interview setup
    document.getElementById('nav-quiz').disabled = false;
    navigate('quiz');
    Quiz.startSession(profile, appState.resumeData, appState.jdData, appState.sessionNumber);
    showSnack('Interview started with ' + profile.name);
  });

  // ── Post-session buttons ───────────────────────
  document.getElementById('btn-next-session').addEventListener('click', function () {
    appState.sessionNumber++;
    const profile = Profiles.getById(appState.selectedProfileId);
    Quiz.startSession(profile, appState.resumeData, appState.jdData, appState.sessionNumber);
  });

  document.getElementById('btn-view-history').addEventListener('click', function () { navigate('history'); });

  document.getElementById('btn-new-setup').addEventListener('click', function () {
    Quiz.resetUsedIds();
    appState.sessionNumber = 1;
    navigate('setup');
  });

  document.getElementById('btn-clear-history').addEventListener('click', function () {
    if (confirm('Clear all history? This cannot be undone.')) {
      Tracker.clearAll();
      Tracker.renderHistory();
      showSnack('History cleared');
    }
  });

  // ── Init ───────────────────────────────────────
  function init() {
    try {
      renderInterviewerChips();
      wireUpload('resume-file-input', 'resume-drop-zone', 'resume-browse-btn', 'resume');
      wireUpload('jd-file-input',     'jd-drop-zone',     'jd-browse-btn',     'jd');
      Quiz.init(function (sessionData) { Tracker.saveSession(sessionData); });
      wireApiKey();
      checkReadyState();
      navigate('setup');
      console.log('Interview Bot initialised OK');
    } catch (err) {
      console.error('Init error:', err);
    }
  }

  // ── API Key wiring ─────────────────────────────
  function wireApiKey() {
    const input  = document.getElementById('gemini-api-key');
    const toggle = document.getElementById('api-key-toggle');
    const status = document.getElementById('api-key-status');
    if (!input) return;

    // Restore saved key
    const saved = Gemini.getApiKey();
    if (saved) {
      input.value = saved;
      updateApiKeyStatus(saved, status);
    }

    input.addEventListener('input', function () {
      const val = this.value.trim();
      Gemini.setApiKey(val);
      updateApiKeyStatus(val, status);
    });

    toggle.addEventListener('click', function () {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      toggle.querySelector('.material-icons').textContent = show ? 'visibility_off' : 'visibility';
    });
  }

  function updateApiKeyStatus(key, statusEl) {
    if (!statusEl) return;
    if (key && key.length > 8) {
      statusEl.textContent = '\u2713 API key saved \u2014 Gemini AI mode active';
      statusEl.style.color = 'var(--md-success)';
    } else if (key) {
      statusEl.textContent = 'Key looks too short';
      statusEl.style.color = 'var(--md-warning)';
    } else {
      statusEl.textContent = 'No key \u2014 will use built-in question bank';
      statusEl.style.color = 'var(--md-on-surface-medium)';
    }
  }

  // ── Prep Insights ──────────────────────────────
  function generatePrepInsights() {
    if (!appState.resumeData || !appState.jdData) {
      document.getElementById('prep-insights').style.display = 'none';
      return;
    }
    const container = document.getElementById('prep-insights');
    container.style.display = 'block';

    // Reset content so re-upload triggers fresh generation
    document.getElementById('terms-content').innerHTML = '';
    document.getElementById('topics-content').innerHTML = '';

    wireExpandButton('terms-expand-btn',  'terms-body',  generateTerms);
    wireExpandButton('topics-expand-btn', 'topics-body', generateTopics);
  }

  function wireExpandButton(btnId, bodyId, generateFn) {
    const btn  = document.getElementById(btnId);
    const body = document.getElementById(bodyId);
    if (!btn || !body) return;
    // Replace listener cleanly by cloning
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    newBtn.addEventListener('click', function () {
      const isOpen = body.style.display !== 'none';
      body.style.display = isOpen ? 'none' : 'block';
      newBtn.querySelector('.material-icons').textContent = isOpen ? 'expand_more' : 'expand_less';
      if (!isOpen) generateFn();
    });
  }

  async function generateTerms() {
    const loading = document.getElementById('terms-loading');
    const content = document.getElementById('terms-content');
    if (content.innerHTML.trim()) return;
    loading.style.display = 'flex';
    try {
      content.innerHTML = Gemini.hasApiKey()
        ? await Gemini.generateTerms(appState.resumeData, appState.jdData)
        : generateTermsLocal();
    } catch (err) {
      content.innerHTML = '<p class="prep-error">Error: ' + err.message + '</p>';
    }
    loading.style.display = 'none';
  }

  function generateTermsLocal() {
    const allSkills = [...new Set([
      ...appState.resumeData.skills,
      ...appState.jdData.requiredSkills
    ])].slice(0, 18);

    const defs = {
      // ── Languages ──────────────────────────────
      'javascript': 'The programming language of the web — runs in browsers and on servers (via Node.js).',
      'typescript': 'JavaScript with types added. Catches bugs at compile time before code runs.',
      'python': 'A beginner-friendly, readable language popular for data science, scripting, and web backends.',
      'java': 'A statically-typed, object-oriented language widely used in enterprise systems.',
      'go': 'A fast, simple language made by Google, popular for building microservices and CLIs.',
      'rust': 'A systems language focused on speed and memory safety — no garbage collector needed.',
      'swift': 'Apple\'s programming language for building iOS and macOS apps.',
      'kotlin': 'A modern language for Android apps and backends — cleaner syntax than Java.',
      'c++': 'A powerful, low-level language used in game engines, operating systems, and performance-critical software.',
      'c#': 'Microsoft\'s object-oriented language, widely used in enterprise apps and game development with Unity.',
      'bash': 'A scripting language for the command line — automates repetitive system tasks.',
      'html': 'The markup language that defines the structure and content of web pages.',
      'css': 'The language that controls how web pages look — layout, colours, fonts.',
      'sass': 'A CSS extension that adds variables, nesting, and mixins to make stylesheets easier to maintain.',
      // ── Frameworks & Libraries ─────────────────
      'react': 'A JavaScript library for building interactive UIs using reusable components.',
      'angular': 'Google\'s full-featured JavaScript framework for building large-scale web apps.',
      'vue': 'A lightweight, approachable JavaScript framework for building user interfaces.',
      'node': 'Allows JavaScript to run on a server, not just in a browser.',
      'express': 'A minimal Node.js framework for building web APIs and servers quickly.',
      'django': 'A high-level Python web framework that makes it quick to build secure web apps.',
      'flask': 'A lightweight Python web framework — great for small APIs and microservices.',
      'spring': 'A comprehensive Java framework for building enterprise applications and REST APIs.',
      'rails': 'A Ruby framework that prioritises convention over configuration — rapid web development.',
      'tensorflow': 'Google\'s open-source framework for building and training machine learning models.',
      'pytorch': 'Facebook\'s ML framework, popular in research for its flexibility.',
      'scikit': 'A Python library for classic machine learning algorithms — easy to use and well documented.',
      // ── Databases ──────────────────────────────
      'sql': 'A language for querying and managing data in relational databases like PostgreSQL.',
      'mysql': 'One of the most popular open-source relational databases — used by millions of websites.',
      'postgresql': 'A powerful, open-source relational database — stores structured data in tables.',
      'mongodb': 'A database that stores data as flexible JSON-like documents instead of tables.',
      'redis': 'An ultra-fast in-memory store — used for caching, sessions, and real-time features.',
      'elasticsearch': 'A search and analytics engine that makes it easy to search large amounts of data.',
      'dynamodb': 'Amazon\'s fully managed NoSQL database — scales automatically and costs by usage.',
      // ── Cloud & Infrastructure ─────────────────
      'aws': 'Amazon Web Services — renting compute, storage, and dozens of services over the internet.',
      'azure': 'Microsoft\'s cloud platform — similar to AWS, preferred in Microsoft-heavy enterprises.',
      'gcp': 'Google Cloud Platform — Google\'s cloud offering with strong data and ML services.',
      'docker': 'Packages your app and all its dependencies into a container so it runs the same everywhere.',
      'kubernetes': 'Manages many containers automatically — handles scaling, healing, and deployment.',
      'terraform': 'Write code to describe your cloud infrastructure. Apply it, and it builds automatically.',
      'jenkins': 'An automation server that runs your tests and deploys code when you push changes.',
      'ci/cd': 'Automatically building, testing, and deploying code every time a change is made.',
      'linux': 'The open-source operating system that powers most servers and cloud infrastructure.',
      // ── Architecture ───────────────────────────
      'microservices': 'Breaking a large app into many small independent services that each do one thing.',
      'serverless': 'Running code without managing servers — the cloud scales it automatically.',
      'rest': 'A standard for building APIs over HTTP using URLs and JSON.',
      'graphql': 'An API query language where the client asks for exactly the fields it needs.',
      'grpc': 'A high-performance way for services to call each other, using protocol buffers.',
      // ── Practices & Methodology ────────────────
      'agile': 'A way of working in short cycles (sprints) with continuous feedback and adaptation.',
      'scrum': 'An Agile framework with defined roles (Product Owner, Scrum Master) and ceremonies.',
      'git': 'Version control — tracks every change to your code and lets teams collaborate.',
      // ── AI / Data ──────────────────────────────
      'machine learning': 'Teaching computers to learn from data instead of being explicitly programmed.',
      'deep learning': 'A type of machine learning using neural networks inspired by the human brain.',
      'nlp': 'Natural Language Processing — making computers understand and generate human language.',
      'data science': 'Using statistics and code to extract insights from large amounts of data.',
      'analytics': 'Measuring and analysing data to understand what is happening in a product or system.',
      'tableau': 'A data visualisation tool that turns spreadsheets and databases into interactive charts.',
      // ── Product & Business ─────────────────────
      'product management': 'Deciding what a product should do, in what order, and why — owning the roadmap.',
      'roadmap': 'A plan showing what a product will build over the coming months or years.',
      'stakeholder': 'Anyone who has an interest in a project\'s outcome — execs, customers, partners.',
      'kpi': 'Key Performance Indicator — a measurable value that shows how well a goal is being achieved.',
      'okr': 'Objectives and Key Results — a goal-setting framework used by Google and many tech companies.',
      'a/b testing': 'Running two versions of something simultaneously to see which performs better.',
      // ── Leadership & Soft Skills ───────────────
      'leadership': 'Guiding and motivating a team towards a shared goal.',
      'mentoring': 'Helping less experienced teammates grow through guidance, feedback, and knowledge sharing.',
      'cross-functional': 'Working across multiple teams (engineering, design, product, sales) to achieve a shared outcome.',
      'strategy': 'A long-term plan for achieving goals — choosing where to focus and what to deprioritise.',
      'vision': 'A clear picture of where a product or company is heading in the future.',
      'execution': 'The ability to turn plans and strategy into real, shipped outcomes on time.',
      'communication': 'Clearly conveying ideas in writing, speech, and presentations to different audiences.',
    };

    let html = '<div class="terms-grid">';
    allSkills.forEach(skill => {
      const key = skill.toLowerCase();
      const def = defs[key] || `A technology or practice mentioned in your resume or the job description.`;
      html += `
        <div class="term-card">
          <div class="term-card__name">${skill}</div>
          <div class="term-card__def">${def}</div>
        </div>`;
    });
    html += '</div>';
    return html;
  }

  async function generateTopics() {
    const loading = document.getElementById('topics-loading');
    const content = document.getElementById('topics-content');
    if (content.innerHTML.trim()) return;
    loading.style.display = 'flex';
    try {
      content.innerHTML = Gemini.hasApiKey()
        ? await Gemini.generateTopics(appState.resumeData, appState.jdData)
        : generateTopicsLocal();
    } catch (err) {
      content.innerHTML = '<p class="prep-error">Error: ' + err.message + '</p>';
    }
    loading.style.display = 'none';
  }

  function generateTopicsLocal() {
    const jdSkills  = new Set(appState.jdData.requiredSkills.map(s => s.toLowerCase()));
    const mySkills  = new Set(appState.resumeData.skills.map(s => s.toLowerCase()));
    const gaps      = [...jdSkills].filter(s => !mySkills.has(s));
    const strengths = [...jdSkills].filter(s => mySkills.has(s));
    const seniority = appState.jdData.seniority;
    const roleType  = appState.jdData.roleType;

    const generalTopics = {
      engineering: ['System design patterns','REST API design','Database indexing & query optimisation','Debugging and observability','CI/CD pipelines'],
      product:     ['Product metrics & KPIs','Prioritisation frameworks (RICE, ICE)','User research methods','Roadmap planning','Stakeholder management'],
      management:  ['Leadership styles','Performance management','OKR setting','Cross-functional communication','Hiring and team building'],
      data:        ['Machine learning fundamentals','Data pipelines & ETL','Model evaluation metrics','A/B testing','SQL for analytics'],
      frontend:    ['JavaScript fundamentals','Component architecture','Web performance','Accessibility (WCAG)','Browser APIs'],
      backend:     ['API design','Caching strategies','Database transactions','Concurrency','Security best practices'],
      devops:      ['Container orchestration','Infrastructure as code','Monitoring & alerting','Incident response','Cloud cost optimisation']
    };

    const seniorTopics = {
      senior:    ['Architectural trade-offs','Technical strategy','Mentoring & code review','Cross-team collaboration'],
      executive: ['Company vision & mission','Building high-performing teams','P&L awareness','Stakeholder influence','Change management']
    };

    let html = '';

    if (gaps.length) {
      html += '<div class="topics-section">';
      html += '<h3 class="topics-heading gap"><span class="material-icons">priority_high</span> Priority Study Topics</h3>';
      html += '<p class="topics-intro">Required by the JD but not prominent in your resume — study these first:</p>';
      html += '<div class="topics-chips">';
      gaps.slice(0, 10).forEach(g => { html += `<span class="topic-chip gap">${g}</span>`; });
      html += '</div></div>';
    }

    if (strengths.length) {
      html += '<div class="topics-section">';
      html += '<h3 class="topics-heading strength"><span class="material-icons">star</span> Prepare Your Examples</h3>';
      html += '<p class="topics-intro">You have these skills — prepare specific stories and metrics using STAR format:</p>';
      html += '<div class="topics-chips">';
      strengths.slice(0, 10).forEach(s => { html += `<span class="topic-chip strength">${s}</span>`; });
      html += '</div></div>';
    }

    const roleTopics = generalTopics[roleType] || generalTopics.engineering;
    html += '<div class="topics-section">';
    html += '<h3 class="topics-heading general"><span class="material-icons">school</span> Recommended Prep Topics</h3>';
    html += '<p class="topics-intro">Based on the role type (' + roleType + '):</p>';
    html += '<ul class="topics-list">';
    roleTopics.forEach(t => { html += `<li>${t}</li>`; });
    if (seniorTopics[seniority]) {
      seniorTopics[seniority].forEach(t => { html += `<li>${t}</li>`; });
    }
    html += '</ul></div>';

    html += '<div class="topics-section">';
    html += '<h3 class="topics-heading general"><span class="material-icons">record_voice_over</span> Behavioral Prep</h3>';
    html += '<ul class="topics-list">';
    html += '<li>Tell me about yourself — 90-second pitch</li>';
    html += '<li>Your biggest technical challenge and how you solved it</li>';
    html += '<li>A time you disagreed with a decision and what happened</li>';
    html += '<li>Your proudest project — impact and your specific role</li>';
    html += '<li>Why this company and this role specifically</li>';
    html += '</ul></div>';

    return html;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

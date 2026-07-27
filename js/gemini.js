/**
 * gemini.js
 * Calls the Google Gemini 1.5 Flash API to generate 5 MCQ interview questions
 * based on the candidate's resume, job description, and interviewer profile.
 * Falls back to the local question bank if the API call fails.
 */

const Gemini = (() => {

  const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

  function getApiKey() {
    return (localStorage.getItem('gemini_api_key') || '').trim();
  }

  function setApiKey(key) {
    localStorage.setItem('gemini_api_key', key.trim());
  }

  function hasApiKey() {
    return !!getApiKey();
  }

  // ── Build the prompt ──────────────────────────
  function buildPrompt(profile, resumeData, jdData, sessionNumber) {
    const resumeSnippet = resumeData.raw.slice(0, 3000);
    const jdSnippet     = jdData.raw.slice(0, 2000);

    return `You are an expert technical interviewer. Generate exactly 5 unique multiple-choice interview questions.

INTERVIEWER ROLE: ${profile.name}
INTERVIEWER FOCUS: ${profile.focus.join(', ')}
INTERVIEWER TONE: ${profile.tone}
DIFFICULTY BIAS: ${profile.difficultyBias}
SESSION NUMBER: ${sessionNumber} (make questions different from previous sessions)

CANDIDATE RESUME:
${resumeSnippet}

JOB DESCRIPTION:
${jdSnippet}

INSTRUCTIONS:
- Questions must be SPECIFIC to this candidate's actual experience, skills, and the JD requirements
- Reference real technologies, companies, or projects from the resume where relevant
- Each question has exactly 4 answer options (index 0-3), with exactly one correct answer
- The ${profile.name} would ask questions from their perspective: ${profile.description}
- Vary difficulty: mix easy/medium/hard based on the "${profile.difficultyBias}" bias
- Cover different categories from: ${Object.keys(profile.categoryWeights).join(', ')}
- Make distractors (wrong options) plausible but clearly incorrect upon reflection

RETURN ONLY a valid JSON array — no markdown, no backticks, no explanation outside the JSON.
Format:
[
  {
    "text": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 1,
    "explanation": "Detailed explanation of why the correct answer is right (2-3 sentences).",
    "wrongExplanations": [
      "Why option A is wrong (if A is wrong, else null)",
      null,
      "Why option C is wrong (if C is wrong, else null)",
      "Why option D is wrong (if D is wrong, else null)"
    ],
    "category": "System Design",
    "difficulty": "Hard"
  }
]`;
  }

  // ── Call Gemini API ───────────────────────────
  async function generateQuestions(profile, resumeData, jdData, sessionNumber) {
    const apiKey = getApiKey();
    if (!apiKey) throw new Error('NO_API_KEY');

    const prompt = buildPrompt(profile, resumeData, jdData, sessionNumber);

    const response = await fetch(`${API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 4096,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      const msg = (err.error && err.error.message) || `API error ${response.status}`;
      throw new Error(msg);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Parse JSON — strip any accidental markdown fences
    const cleaned = text.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    const questions = JSON.parse(cleaned);

    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error('Gemini returned no questions');
    }

    // Normalise and assign IDs
    return questions.slice(0, 5).map((q, i) => ({
      id: 'ai_' + Date.now() + '_' + i,
      text: q.text || '',
      options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
      correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
      explanation: q.explanation || '',
      wrongExplanations: Array.isArray(q.wrongExplanations) ? q.wrongExplanations : [null, null, null, null],
      category: q.category || profile.badge,
      difficulty: q.difficulty || 'Medium',
      tags: [],
      aiGenerated: true
    }));
  }

  // ── Generate Terms & Definitions ─────────────
  async function generateTerms(resumeData, jdData) {
    const apiKey = getApiKey();
    if (!apiKey) throw new Error('NO_API_KEY');

    const prompt = `You are a helpful career coach explaining technical terms in plain English.

RESUME (excerpt):
${resumeData.raw.slice(0, 2000)}

JOB DESCRIPTION (excerpt):
${jdData.raw.slice(0, 1500)}

Task: Extract the 15-20 most important technical terms, tools, frameworks, and buzzwords from the resume and JD above.
For each term, write a 1-2 sentence plain English definition that someone without a tech background could understand.

RETURN ONLY a valid JSON array, no markdown, no explanation:
[
  { "term": "Kubernetes", "definition": "A system that automatically manages lots of containerised apps — it handles starting them, restarting them if they crash, and scaling them up when traffic increases." },
  ...
]`;

    const data = await callGemini(prompt, apiKey);
    const terms = JSON.parse(cleanJson(data));
    let html = '<div class="terms-grid">';
    terms.forEach(t => {
      html += `<div class="term-card"><div class="term-card__name">${esc(t.term)}</div><div class="term-card__def">${esc(t.definition)}</div></div>`;
    });
    return html + '</div>';
  }

  // ── Generate Topics to Prepare ────────────────
  async function generateTopics(resumeData, jdData) {
    const apiKey = getApiKey();
    if (!apiKey) throw new Error('NO_API_KEY');

    const prompt = `You are an expert interview coach. Analyse the candidate's resume against the job description.

RESUME (excerpt):
${resumeData.raw.slice(0, 2000)}

JOB DESCRIPTION (excerpt):
${jdData.raw.slice(0, 1500)}

Task: Create a personalised study plan with 4 sections:
1. "Priority Gaps" — skills/topics the JD requires but the resume lacks (max 8 items)
2. "Strengths to Showcase" — skills the candidate has that match the JD (max 8 items)
3. "Technical Topics to Study" — specific technical areas to prepare (6-8 items, be specific)
4. "Behavioral Questions to Prepare" — 5 specific behavioral questions likely to be asked based on the role

RETURN ONLY a valid JSON object, no markdown:
{
  "gaps": ["item1", "item2"],
  "strengths": ["item1", "item2"],
  "technical": ["item1", "item2"],
  "behavioral": ["Question 1?", "Question 2?"]
}`;

    const data = await callGemini(prompt, apiKey);
    const result = JSON.parse(cleanJson(data));

    let html = '';
    if (result.gaps && result.gaps.length) {
      html += '<div class="topics-section">';
      html += '<h3 class="topics-heading gap"><span class="material-icons">priority_high</span> Priority Study Topics</h3>';
      html += '<p class="topics-intro">Required by the JD but not prominent in your resume — study these first:</p>';
      html += '<div class="topics-chips">' + result.gaps.map(g => `<span class="topic-chip gap">${esc(g)}</span>`).join('') + '</div></div>';
    }
    if (result.strengths && result.strengths.length) {
      html += '<div class="topics-section">';
      html += '<h3 class="topics-heading strength"><span class="material-icons">star</span> Prepare Your Examples</h3>';
      html += '<p class="topics-intro">You have these — prepare specific stories with measurable results:</p>';
      html += '<div class="topics-chips">' + result.strengths.map(s => `<span class="topic-chip strength">${esc(s)}</span>`).join('') + '</div></div>';
    }
    if (result.technical && result.technical.length) {
      html += '<div class="topics-section">';
      html += '<h3 class="topics-heading general"><span class="material-icons">school</span> Technical Topics to Study</h3>';
      html += '<ul class="topics-list">' + result.technical.map(t => `<li>${esc(t)}</li>`).join('') + '</ul></div>';
    }
    if (result.behavioral && result.behavioral.length) {
      html += '<div class="topics-section">';
      html += '<h3 class="topics-heading general"><span class="material-icons">record_voice_over</span> Likely Behavioral Questions</h3>';
      html += '<ul class="topics-list behavioral">' + result.behavioral.map(q => `<li>${esc(q)}</li>`).join('') + '</ul></div>';
    }
    return html;
  }

  async function callGemini(prompt, apiKey) {
    const response = await fetch(`${API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 2048, responseMimeType: 'application/json' }
      })
    });
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error((err.error && err.error.message) || 'API error ' + response.status);
    }
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  }

  function cleanJson(text) {
    return text.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
  }

  function esc(str) {
    return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  return { generateQuestions, getApiKey, setApiKey, hasApiKey, generateTerms, generateTopics };
})();

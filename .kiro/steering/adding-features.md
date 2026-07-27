---
inclusion: manual
---

# How to Add New Features

Reference this file when planning a new feature with a spec. It maps common feature types to the exact files and patterns to use.

---

## Adding a new interviewer profile

**File:** `js/profiles.js`

Add a new object to the `PROFILES` array:

```js
{
  id:              'unique-id',          // kebab-case, used in localStorage
  name:            'Display Name',
  icon:            'material_icon_name', // from Material Icons font
  color:           '#hex',               // chip text/icon colour
  bgColor:         '#hex',               // chip background colour
  description:     'One-line description shown in the chip',
  focus:           ['keyword1', 'keyword2'],  // used for question scoring
  questionStyle:   'descriptive-style',
  categoryWeights: {                     // must sum to 1.0
    'Category Name': 0.30,
    ...
  },
  difficultyBias:  'easy' | 'medium' | 'hard',
  tone:            'adjective',
  badge:           'Short Label'         // shown in history log
}
```

No other files need to change — the profile grid and quiz wiring pick it up automatically.

---

## Adding a new quiz question

**File:** `js/generator.js`

Call the `q()` helper (see `question-bank.md` steering file for full schema). Append after the relevant category block comment. The question will automatically be eligible for selection in future sessions.

---

## Adding a new AI-powered feature

**Files:** `js/gemini.js` (AI call) + `js/app.js` (trigger + fallback) + `index.html` (UI container) + `css/styles.css` (styles)

Steps:
1. In `gemini.js` — add `async function myFeature(resumeData, jdData)` using the `callGemini()` helper; export it in the return object
2. In `app.js` — add `async function myFeatureLocal()` as the non-AI fallback that produces identical HTML
3. In `app.js` — add the orchestration: `Gemini.hasApiKey() ? await Gemini.myFeature(...) : myFeatureLocal()`
4. In `index.html` — add the container elements inside `#page-setup` or a new section
5. In `css/styles.css` — add styles, appended at the bottom with a comment header

---

## Adding a new Setup page section

**File:** `index.html` (inside `#page-setup`)

Use the collapsible prep-card pattern:

```html
<div class="mdc-card prep-card">
  <div class="prep-card__header">
    <span class="material-icons prep-card__icon" style="color:#hex">icon_name</span>
    <h2 class="mdc-typography--headline6">Section Title</h2>
    <button class="prep-expand-btn" id="my-expand-btn">
      <span class="material-icons">expand_more</span>
    </button>
  </div>
  <div class="prep-card__body" id="my-body" style="display:none">
    <div class="prep-loading" id="my-loading"><div class="prep-spinner"></div><p>Loading...</p></div>
    <div id="my-content" class="prep-content"></div>
  </div>
</div>
```

Wire it in `app.js` using `wireExpandButton('my-expand-btn', 'my-body', myGenerateFn)`.

---

## Adding a new History stat

**File:** `js/tracker.js` — update `renderHistory()` and `getStats()`
**File:** `index.html` — add a `.stat-card` inside `#history-stats-grid`

Keep to a maximum of 4 stat cards (the grid is 4-column).

---

## Adding a new page (nav tab)

This is a larger change. Steps:
1. Add a nav button in the `<header>` in `index.html`
2. Add a `<section id="page-mypage" class="page">` in `<main>`
3. Add `'mypage'` to the `navigate()` function in `app.js`
4. Add the nav button event listener in `app.js`

---

## Spec template for this project

When writing a Kiro spec for this project, use these sections:

```
## Requirements
- User story format: "As a user, I want X so that Y"
- Include edge cases: what happens if Gemini fails? if files are empty?

## Design
- Which files change?
- What new HTML elements are needed (IDs)?
- What new CSS classes follow what pattern?
- What is the fallback if Gemini is unavailable?

## Tasks
- [ ] Update HTML structure
- [ ] Add CSS
- [ ] Implement local fallback function
- [ ] Implement Gemini AI function (if applicable)
- [ ] Wire event handlers in app.js
- [ ] Test with and without Gemini API key
```

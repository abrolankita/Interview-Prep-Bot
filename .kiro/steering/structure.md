---
inclusion: always
---

# Project Structure

## Folder layout

```
interview-bot/
├── index.html                  # Single HTML file — all pages live here as <section> elements
├── css/
│   └── styles.css              # All styles — one file, no preprocessor
├── js/
│   ├── profiles.js             # Interviewer profile definitions (CEO, Tech Lead, etc.)
│   ├── parser.js               # File reading (txt/pdf) and resume/JD text extraction
│   ├── generator.js            # Static question bank + question selection algorithm
│   ├── gemini.js               # Google Gemini API integration (questions, terms, topics)
│   ├── tracker.js              # localStorage persistence + History page rendering
│   ├── quiz.js                 # Quiz engine — renders all 5 questions, handles submission
│   └── app.js                  # Main orchestrator — navigation, upload wiring, prep insights
├── resume/                     # User drops their resume file here (or uploads via UI)
│   └── sample_resume.txt
├── job-descriptions/           # User drops their JD file here (or uploads via UI)
│   └── sample_jd.txt
├── data/                       # Reserved for future static data files
└── .kiro/
    └── steering/               # Kiro steering files (this folder)
```

## Page structure (index.html)

The single HTML file has three `<section>` page panels, only one visible at a time:

```
#page-setup    — upload, interviewer picker, prep insights, API key, start button
#page-quiz     — quiz header, loading overlay, questions list, session complete card
#page-history  — stats grid, charts, session log
```

Navigation is JS-controlled: `navigate('setup' | 'quiz' | 'history')` in `app.js`.

## Naming conventions

| Thing | Convention | Example |
|---|---|---|
| JS files | camelCase | `gemini.js`, `quiz.js` |
| CSS classes | BEM-style | `.upload-card__header`, `.topic-chip--gap` |
| HTML element IDs | kebab-case | `quiz-progress-bar`, `terms-expand-btn` |
| JS module names | PascalCase (global const) | `Quiz`, `Tracker`, `Gemini` |
| JS functions | camelCase | `generateTerms()`, `wireUpload()` |
| CSS variables | `--md-*` prefix | `--md-primary`, `--md-shadow-2` |

## Where things live

| Concern | File |
|---|---|
| Adding a new interviewer profile | `js/profiles.js` — add to `PROFILES` array |
| Adding questions to the local bank | `js/generator.js` — call `q(...)` helper |
| New Gemini AI feature | `js/gemini.js` — add a new `async function`, export it |
| New page section (HTML) | `index.html` — add inside the relevant `<section>` |
| New UI styles | `css/styles.css` — append at the bottom with a comment header |
| Wiring a new button/interaction | `js/app.js` — add event listener in `init()` or relevant setup function |
| New localStorage key | `js/tracker.js` — define as a constant at the top |

## Do not

- Create new `.js` files unless adding a genuinely new module responsibility
- Add `<style>` blocks inside `index.html`
- Inline event handlers (`onclick="..."`) in HTML — always attach via `addEventListener`
- Store state on `window.*` — keep state inside module IIFEs

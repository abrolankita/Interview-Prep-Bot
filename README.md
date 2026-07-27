# Interview Prep Bot

A browser-based, single-page interview preparation tool. Upload your resume and a job description, choose an interviewer persona, and get a personalised multiple-choice quiz with detailed feedback — all running entirely in the browser with no backend.

## Features

- **Personalised quizzes** — Questions are selected (or AI-generated) based on your resume, the job description, and the interviewer profile you choose.
- **6 interviewer personas** — CEO, Tech Lead, Hiring Manager, Senior Engineer, Product Manager, and HR Recruiter. Each shapes question difficulty, category weighting, and tone.
- **35+ built-in questions** — Covers system design, algorithms, leadership, behavioral, product strategy, and more. Works fully offline without an API key.
- **AI-powered mode (optional)** — Provide a Google Gemini API key to generate questions, term definitions, and a personalised study plan directly from your resume and JD.
- **Prep insights** — Auto-generated term glossary and gap analysis (AI or local fallback) to guide your study before the quiz.
- **Performance history** — Score trends, accuracy by category, and a session log persisted in localStorage.
- **No repeat questions** — The app tracks previously asked question IDs across sessions until you start a new setup.
- **PDF and text support** — Upload `.txt` or `.pdf` files for both resume and job description.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI framework | Material Components Web 14.0.0 (CDN) |
| PDF parsing | PDF.js 3.11.174 (CDN) |
| Charts | Chart.js 4.4.0 (CDN) |
| AI (optional) | Google Gemini 1.5 Flash API |
| Server | Python static file server (`python3 -m http.server`) |
| Build tools | None — vanilla JS, runs directly in the browser |

## Getting Started

### Prerequisites

- Python 3 (for the local static file server)
- A modern browser (Chrome, Firefox, Safari, Edge)

### Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/abrolankita/Interview-Prep-Bot.git
   cd Interview-Prep-Bot
   ```

2. **Start the local server:**

   ```bash
   python3 -m http.server 8000
   ```

3. **Open in your browser:**

   ```
   http://localhost:8000
   ```

That's it — no `npm install`, no build step, no environment variables required.

### Optional: Enable AI Mode

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Paste the key into the "Gemini API Key" field on the Setup page.
3. The key is stored in your browser's `localStorage` and never sent anywhere except the Gemini API.

When the key is present, the app generates personalised questions from your actual resume and JD text. Without a key, it uses the built-in question bank with relevance-based selection.

## How to Use

1. **Upload your resume** — Drag and drop or browse for a `.txt` or `.pdf` file.
2. **Upload the job description** — Same formats supported.
3. **Choose an interviewer** — Each persona focuses on different question categories and difficulty levels.
4. **Review prep insights** — Expand "Terms & Definitions" and "Topics to Prepare" for a study plan.
5. **Start the interview** — Answer 5 MCQ questions displayed all at once. Submit each independently to get instant feedback with explanations.
6. **Continue or review** — After a session, start the next 5 questions, view your history, or begin a new setup.

## Project Structure

```
interview-bot/
├── index.html              # Single HTML file — all pages as <section> elements
├── css/
│   └── styles.css          # All styles (Material Design + custom)
├── js/
│   ├── profiles.js         # Interviewer persona definitions
│   ├── parser.js           # File reading (txt/pdf) and text extraction
│   ├── generator.js        # Built-in question bank + selection algorithm
│   ├── gemini.js           # Google Gemini API integration
│   ├── tracker.js          # localStorage persistence + history rendering
│   ├── quiz.js             # Quiz engine — rendering, submission, feedback
│   └── app.js              # Main orchestrator — navigation, uploads, insights
├── resume/
│   └── sample_resume.txt   # Sample resume for testing
├── job-descriptions/
│   └── sample_jd.txt       # Sample job description for testing
└── data/                   # Reserved for future static data files
```

### Module Load Order

Scripts load in this order (defined in `index.html`):

```
profiles.js → parser.js → generator.js → gemini.js → tracker.js → quiz.js → app.js
```

Each module uses the revealing module pattern (IIFE returning a public API). Modules may call any module loaded before them. `app.js` is the orchestrator and loads last.

## Interviewer Profiles

| Profile | Focus Areas | Difficulty Bias |
|---------|-------------|-----------------|
| CEO | Vision, strategy, leadership, impact | Hard |
| Tech Lead | Architecture, system design, code quality | Hard |
| Hiring Manager | Fit, experience, soft skills, teamwork | Medium |
| Senior Engineer | Algorithms, DSA, performance, debugging | Hard |
| Product Manager | Product thinking, metrics, prioritisation | Medium |
| HR Recruiter | Culture fit, values, motivation | Easy |

## Sample Files

The repo includes sample files for quick testing:

- `resume/sample_resume.txt` — A sample resume you can use to try the app.
- `job-descriptions/sample_jd.txt` — A sample job description to pair with.

## Data Storage

All data is stored in the browser's `localStorage`:

- **Session history** — Scores, timestamps, categories, and interviewer used.
- **Gemini API key** — Stored locally, never transmitted except to the Gemini API endpoint.
- **Used question IDs** — Prevents repeats within an interview run.

Clearing your browser data or clicking "Clear History" in the app resets everything.

## Browser Compatibility

The app uses ES6 features (`const`, `let`, arrow functions, `async/await`, template literals) and runs in all modern browsers. No polyfills or transpilation needed.

## License

This project is for personal interview preparation use.

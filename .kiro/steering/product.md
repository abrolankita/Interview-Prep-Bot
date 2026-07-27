---
inclusion: always
---

# Interview Prep Bot — Product Overview

## What this is

A browser-based, single-page interview preparation tool. Users upload their resume and a job description, choose an interviewer persona, and get a personalised MCQ quiz with detailed feedback. No backend, no authentication, no build step — everything runs in the browser from a Python static file server.

## Who uses it

A single candidate preparing for job interviews. There are no other user roles.

## Core user flows

1. **Setup** — Upload resume (.txt or .pdf), upload job description (.txt or .pdf), choose interviewer profile, optionally enter a Gemini API key
2. **Insights** — Review auto-generated term definitions and a personalised study plan (visible on the Setup page after both files are loaded)
3. **Quiz** — Answer 5 MCQ questions shown all at once on one screen; each has submit-per-question feedback with explanations for every option
4. **History** — Review past session scores, score trend chart, and accuracy by category

## Key product decisions

- **No repeat questions within an interview run** — `usedIds` persists across sessions until "New Setup" is clicked
- **Interviewer persona shapes question selection** — CEO gets strategy/leadership; Tech Lead gets system design/algorithms
- **Gemini AI is optional** — the app fully works without a key using a 35+ question local bank; AI mode generates personalised questions from the actual resume/JD text
- **All-5-on-one-screen layout** — users see all questions at once and submit each independently
- **History is stored in localStorage** — no server needed, works offline for the quiz itself

## Out of scope (do not add without discussion)

- User accounts / authentication
- A backend server or database
- Native mobile apps
- Multiple simultaneous users
- Paid tiers or monetisation

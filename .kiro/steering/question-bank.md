---
inclusion: fileMatch
fileMatchPattern: "js/generator.js"
---

# Question Bank Conventions

## Question schema

Every question is created by calling the `q()` helper in `generator.js`:

```js
q(
  id,                  // string — unique, e.g. 'sd6', 'bh5'. Prefix by category abbreviation
  text,                // string — the question (ends with ?)
  options,             // string[4] — exactly 4 answer options
  correctIndex,        // number — 0-3, index of the correct option in `options`
  explanation,         // string — why the correct answer is right (2-3 sentences, factual)
  wrongExplanations,   // (string|null)[4] — why each wrong option is wrong; null at correctIndex
  category,            // string — must be one of the valid categories below
  difficulty,          // string — 'Easy' | 'Medium' | 'Hard'
  tags                 // string[] — lowercase keywords for matching against resume/JD skills
);
```

## Valid categories (must match exactly — these map to profile category weights)

```
'Leadership & Vision'
'Business Strategy'
'Team & Culture'
'System Design'
'Algorithms & DSA'
'Technical Skills'
'Behavioral'
'Product Strategy'
'Communication'
'Soft Skills'
'Execution & Results'
'Debugging & Testing'
'Best Practices'
'Code Quality'
'Data & Metrics'
'Career Goals'
```

## ID prefix conventions

| Prefix | Category |
|---|---|
| `lv` | Leadership & Vision |
| `bs` | Business Strategy |
| `tc` | Team & Culture |
| `sd` | System Design |
| `ds` | Algorithms & DSA |
| `ts` | Technical Skills |
| `bh` | Behavioral |
| `ps` | Product Strategy |
| `ss` | Soft Skills / Communication |
| `er` | Execution & Results |
| `dt` | Debugging & Testing |
| `cq` | Code Quality / Best Practices |
| `dm` | Data & Metrics |
| `cg` | Career Goals |

## Writing good distractors (wrong options)

- Each wrong option should be **plausible** — a real misconception, not an obvious joke
- The `wrongExplanations` entry should explain the specific misconception, not just say "this is wrong"
- For technical questions: reference real trade-offs (e.g. "this is O(n) which is correct for single lookup but not for repeated lookups")
- Use `null` at the `correctIndex` position — the explanation for the correct answer is in `explanation`

## Tags

Tags drive question relevance scoring against the resume and JD. Use:
- Exact technology names in lowercase: `'react'`, `'kubernetes'`, `'postgresql'`
- Concept keywords: `'system-design'`, `'leadership'`, `'behavioral'`, `'scalability'`
- Match the skill keywords defined in `parser.js`'s `skillKeywords` array for maximum overlap detection

## Difficulty guidelines

| Difficulty | What it means |
|---|---|
| `Easy` | Recall or definition — anyone who has heard the term should know this |
| `Medium` | Application — requires understanding how/why, not just what |
| `Hard` | Analysis or trade-off — requires deep understanding or experience |

## Category diversity rule

`generateBatch()` ensures no two questions from the same category appear in the same session (first pass). When adding questions, aim for at least 2 questions per category to ensure variety across sessions.

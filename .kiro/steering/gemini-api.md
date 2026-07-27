---
inclusion: fileMatch
fileMatchPattern: "js/gemini.js"
---

# Gemini API Guidelines

## Model & endpoint

```
Model:    gemini-1.5-flash
Endpoint: https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
Auth:     ?key=<API_KEY> query parameter
```

## API key rules

- Key is stored in `localStorage` under the key `'gemini_api_key'`
- Retrieved via `Gemini.getApiKey()` — never access localStorage directly outside `gemini.js`
- Never log, display, or embed the key in UI text
- Always check `Gemini.hasApiKey()` before calling; return gracefully if absent

## Request structure

```js
{
  contents: [{ parts: [{ text: prompt }] }],
  generationConfig: {
    temperature: 0.4,          // lower for structured output, up to 0.8 for creative questions
    maxOutputTokens: 2048,     // adjust per function — questions need 4096
    responseMimeType: 'application/json'  // forces JSON output mode
  }
}
```

## Response handling

Always use `responseMimeType: 'application/json'` to get clean JSON output. Still defensively strip markdown fences:

```js
function cleanJson(text) {
  return text.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
}
```

Access the text:
```js
data.candidates?.[0]?.content?.parts?.[0]?.text || '[]'
```

## Error handling pattern

Every Gemini function must:
1. Check `hasApiKey()` and throw `new Error('NO_API_KEY')` if absent
2. Check `response.ok` and extract `error.message` from the response body
3. Let errors bubble to the caller — the caller (in `app.js` or `quiz.js`) handles fallback

```js
async function myGeminiFeature() {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error('NO_API_KEY');

  const response = await fetch(`${API_URL}?key=${apiKey}`, { ... });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error((err.error && err.error.message) || 'API error ' + response.status);
  }
  // parse and return
}
```

## Prompt engineering rules

- Always specify output format precisely in the prompt and use `responseMimeType: 'application/json'`
- Include `RETURN ONLY a valid JSON array/object — no markdown, no backticks, no explanation` in every prompt
- For question generation: cap resume at 3000 chars, JD at 2000 chars to stay within token limits
- For terms/topics: cap resume at 2000 chars, JD at 1500 chars
- Always validate the parsed JSON shape before using it (check `Array.isArray`, check required fields)

## Fallback contract

Every AI feature must have a local fallback:

| AI feature | Fallback |
|---|---|
| `generateQuestions()` | `Generator.generateBatch()` from local bank |
| `generateTerms()` | `generateTermsLocal()` in `app.js` |
| `generateTopics()` | `generateTopicsLocal()` in `app.js` |

The fallback must produce the same HTML structure as the AI version so rendering code is shared.

## Shared helpers (already in gemini.js — reuse, don't duplicate)

```js
callGemini(prompt, apiKey)   // makes the fetch call, throws on error
cleanJson(text)              // strips markdown fences
esc(str)                     // HTML-escapes a string for safe innerHTML insertion
```

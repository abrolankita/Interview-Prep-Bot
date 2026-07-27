---
inclusion: always
---

# Tech Stack & Constraints

## Hard constraints

- **Vanilla JavaScript only** — no React, Vue, Angular, Svelte, or any JS framework
- **No build tools** — no Webpack, Vite, Rollup, Babel, or TypeScript compilation; code runs directly in the browser as-is
- **No npm / package.json** — all dependencies are loaded via CDN `<script>` tags in `index.html`
- **No backend** — no Node.js server, no API routes, no database server; the only "server" is `python3 -m http.server`
- **ES5-compatible patterns preferred** — use `function` declarations and `var`/`const`/`let`; avoid experimental syntax

## CDN dependencies (already in index.html — do not add others without discussion)

| Library | Version | Purpose |
|---|---|---|
| Material Components Web | 14.0.0 | UI components and CSS |
| Google Fonts — Roboto | latest | Typography |
| Google Material Icons | latest | Icon font |
| PDF.js | 3.11.174 | Reading PDF resume/JD files |
| Chart.js | 4.4.0 | Score trend and category accuracy charts |

## JavaScript module pattern

Every JS file uses the **revealing module pattern** — an IIFE that returns a public API:

```js
const ModuleName = (() => {
  // private state and functions

  function publicMethod() { ... }

  return { publicMethod };
})();
```

- One module per file, one responsibility per module
- Modules communicate by calling each other's public APIs directly (no events, no pub/sub)
- Global state lives only inside modules, never on `window`

## Module load order (defined in index.html — must be preserved)

```
profiles.js → parser.js → generator.js → gemini.js → tracker.js → quiz.js → app.js
```

Each module may call modules loaded before it. `app.js` is the only orchestrator and loads last.

## CSS

- All styles in `css/styles.css` — no inline `<style>` blocks, no CSS modules, no Tailwind
- CSS custom properties (variables) defined in `:root` — always use variables, never hardcode colours or spacing
- Class names follow BEM-style: `.block__element--modifier`
- Material Design CSS classes (`.mdc-*`) come from the CDN and should not be overridden unless necessary

## External APIs

- **Google Gemini 1.5 Flash** — called directly from the browser via `fetch`; API key stored in `localStorage`; always falls back gracefully if unavailable
- No other external APIs

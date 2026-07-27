---
inclusion: fileMatch
fileMatchPattern: ["index.html", "css/styles.css"]
---

# UI Patterns & Material Design Conventions

## Design system

This project uses **Google Material Design** via Material Components Web (MDC) 14.0.0.
Always use MDC classes as the foundation and extend with custom CSS — never fight the MDC defaults by overriding with `!important` unless the override is intentional and documented.

## Colour palette (CSS variables — always use these, never hardcode)

```css
--md-primary:           #1a73e8   /* Google Blue — primary actions, links */
--md-primary-dark:      #1557b0
--md-primary-light:     #e8f0fe   /* Background tint for selected/hover states */
--md-secondary:         #00897b   /* Teal — secondary accents */
--md-error:             #d93025   /* Red — errors, wrong answers, gaps */
--md-error-light:       #fce8e6
--md-success:           #1e8e3e   /* Green — correct answers, strengths */
--md-success-light:     #e6f4ea
--md-warning:           #f29900   /* Amber — medium scores, warnings */
--md-warning-light:     #fef7e0
--md-surface:           #ffffff
--md-background:        #f8f9fa
--md-on-surface:        #202124   /* Primary text */
--md-on-surface-medium: #5f6368   /* Secondary text */
--md-on-surface-disabled: #9aa0a6 /* Disabled text */
--md-outline:           #dadce0   /* Borders, dividers */
```

## Elevation / shadows (use the variable, not hardcoded box-shadow)

```css
--md-shadow-1   /* cards at rest */
--md-shadow-2   /* cards on hover, dropdowns */
--md-shadow-3   /* modals, popovers */
```

## Border radius

```css
--md-radius-sm: 8px
--md-radius-md: 12px
--md-radius-lg: 16px   /* cards */
--md-radius-xl: 24px   /* chips, pill buttons */
```

## Component patterns

### Cards
```html
<div class="mdc-card my-card">...</div>
```
```css
.my-card {
  padding: 24px;
  border-radius: var(--md-radius-lg) !important;
  box-shadow: var(--md-shadow-1) !important;
}
```

### Buttons — outlined
```html
<button type="button" class="mdc-button mdc-button--outlined my-btn">
  <span class="mdc-button__ripple"></span>
  <span class="material-icons mdc-button__icon">icon_name</span>
  <span class="mdc-button__label">Label</span>
</button>
```

### Buttons — primary filled
```html
<button type="button" class="mdc-button mdc-button--raised my-btn">
  ...same inner structure...
</button>
```

### Status / feedback states
- **Correct/success:** green text `var(--md-success)`, green background `var(--md-success-light)`, left border `4px solid var(--md-success)`
- **Wrong/error:** red text `var(--md-error)`, red background `var(--md-error-light)`, left border `4px solid var(--md-error)`
- **Warning/medium:** amber `var(--md-warning)` and `var(--md-warning-light)`

### Chips
```html
<span class="mdc-chip my-chip">Label</span>
```
```css
.my-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: var(--md-radius-xl);
  font-size: 0.8rem;
  font-weight: 500;
}
```

## Animations

Use the project's existing keyframes — do not create new animation names if these cover the need:

```css
@keyframes fadeIn     /* opacity 0→1 + translateY(8px→0) */
@keyframes slideDown  /* opacity 0→1 + translateY(-8px→0) */
@keyframes bounce     /* translateY up/down — used for trophy icon */
@keyframes spin       /* 360deg rotation — loading spinners */
```

Transition shorthand: `transition: var(--transition)` = `all 0.2s cubic-bezier(0.4, 0, 0.2, 1)`

## Responsive breakpoints

```
≤ 480px  — single column, stack everything
≤ 720px  — 2-column grid collapses to 1
≤ 900px  — 4-column stat grid collapses to 2
```

Use CSS Grid with `auto-fill` and `minmax()` for responsive layouts — avoid fixed breakpoints where possible.

## Icons

Always use Material Icons font — reference by ligature name inside a `<span class="material-icons">`:
```html
<span class="material-icons">check_circle</span>
```
Do not use emoji as icons in the UI.

# Accessibility — Uni-Ball Design System

## Overview

Accessibility is not a checklist item — it is a core design requirement. The Uni-Ball Design System targets **WCAG 2.1 Level AA** compliance across all components.

---

## Color & Contrast

| Text Type | Minimum Ratio | Where |
|-----------|---------------|-------|
| Body text (< 18px) | 4.5:1 | All text on backgrounds |
| Large text (≥ 18px or 14px bold) | 3:1 | Headings, large buttons |
| UI Components (borders, icons) | 3:1 | Input borders, icon-only buttons |

Key token combinations that meet WCAG AA:
- `--color-text-primary` (#161616) on `--color-bg` (#FFF) → 16.5:1 ✅
- `--color-text-secondary` (#525252) on `--color-bg` (#FFF) → 7.04:1 ✅
- `#fff` on `--color-interactive` (#0F62FE) → 4.56:1 ✅

**Rule:** Never use color alone to convey information. Always pair with:
- A text label
- An icon with a text alternative
- A pattern or shape difference

---

## Keyboard Navigation

All interactive elements must:
1. **Receive focus** — visible and logical tab order.
2. **Show a focus ring** — use `focus-visible` pseudo-class, not `outline: none`.
3. **Be operable** — Enter/Space activate buttons; Arrow keys navigate radio groups and menus.

```css
/* Built into all components: */
.btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(15, 98, 254, 0.40);
}
```

---

## Touch Targets

Per Apple HIG: Interactive elements must be at least **44×44px**.

```css
.btn { min-height: var(--touch-target-min); /* 44px */ }
.input { min-height: var(--touch-target-min); }
```

---

## Semantic HTML

Use HTML elements for their intended purpose:
- `<button>` for actions, `<a>` for navigation.
- `<h1>`–`<h6>` in order — never skip heading levels.
- `<nav>` for navigation regions with `aria-label`.
- `<main>` for page content.
- `<section>` with a heading or `aria-label` for regions.

---

## Screen Readers

### Icons
```html
<!-- Decorative -->
<svg aria-hidden="true" focusable="false">...</svg>

<!-- Informative -->
<button aria-label="Add to cart">
  <svg aria-hidden="true" focusable="false">...</svg>
</button>

<!-- Standalone icon with visible label -->
<button>
  <svg aria-hidden="true" focusable="false">...</svg>
  Add to cart
</button>
```

### Forms
- Every `<input>` must have an associated `<label>`.
- Error messages must use `role="alert"` or `aria-live="polite"`.
- Required fields must have `aria-required="true"` or the `required` attribute.

### Modals
```html
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">...</h2>
</div>
```
Focus must be trapped inside open modals and return to the trigger on close.

---

## Motion & Animation

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
All component animations are gated behind this media query.

---

## Testing Tools

| Tool | Purpose |
|------|---------|
| [axe DevTools](https://www.deque.com/axe/) | Automated WCAG audit in browser |
| [WAVE](https://wave.webaim.org/) | Visual accessibility evaluation |
| [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/) | Manual contrast checking |
| macOS VoiceOver | Screen reader testing (Safari) |
| NVDA + Firefox | Screen reader testing (Windows) |

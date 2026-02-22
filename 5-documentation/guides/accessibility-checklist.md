# Accessibility Checklist

Use this checklist before every deploy or design handoff.

## Color & Contrast

- [ ] All body text achieves 4.5:1 contrast ratio against background
- [ ] All large text (18px+) achieves 3:1 contrast ratio
- [ ] Interactive elements (borders, icons) achieve 3:1 contrast
- [ ] Information is never conveyed by color alone (always pair with text/icon)
- [ ] Gold (`#D4AF37`) is only used on dark backgrounds (not white body text)

## Typography & Readability

- [ ] Minimum body font size is 16px
- [ ] Line height is at least 1.5 for body text
- [ ] Text is not justified (use left-align for readability)
- [ ] Text resizes correctly up to 200% zoom without horizontal scrolling

## Interaction & Keyboard Navigation

- [ ] All interactive elements are reachable via `Tab` key
- [ ] Focus indicator is visible on all elements (never `outline: none`)
- [ ] Logical tab order matches visual reading order
- [ ] `Enter` / `Space` activates buttons and links
- [ ] `Escape` closes modals, dropdowns, and drawers
- [ ] Minimum target size is 44×44px for all clickable elements

## Images & Media

- [ ] All informative images have descriptive `alt` text
- [ ] Decorative images use `alt=""` and `aria-hidden="true"`
- [ ] Videos have captions or transcripts available
- [ ] Autoplay videos are muted and have a pause button

## Forms

- [ ] All inputs have associated `<label>` elements
- [ ] Required fields are indicated (not just with color)
- [ ] Error messages are specific and helpful ("E-mail must include @")
- [ ] Error messages are linked via `aria-errormessage`
- [ ] `autocomplete` attributes are set for personal data fields

## ARIA & Semantics

- [ ] Modals have `role="dialog"` and `aria-labelledby`
- [ ] Modal focus is trapped while open
- [ ] Loading states use `aria-busy="true"`
- [ ] Alerts use `role="alert"` for urgent messages
- [ ] Navigation uses `<nav>` with `aria-label`
- [ ] Active page link has `aria-current="page"`

## Animations / Motion

- [ ] `prefers-reduced-motion` is respected (handled by `animations.css`)
- [ ] No content flashes more than 3 times per second

## Tools to Validate

- [ ] Lighthouse → Accessibility score ≥ 90
- [ ] WAVE Browser Extension → 0 errors
- [ ] axe DevTools → 0 critical violations
- [ ] Manual keyboard-only navigation test
- [ ] Screen reader test (NVDA/VoiceOver)

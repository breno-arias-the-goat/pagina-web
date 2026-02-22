# Typography Guide — Uni-Ball Design System

## Typefaces

| Role      | Family        | Source         |
|-----------|---------------|----------------|
| **Sans**  | Inter         | Google Fonts   |
| **Mono**  | JetBrains Mono | Google Fonts  |

### Loading Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

> Self-hosted WOFF2 files are in `4-assets/fonts/`.

---

## Type Scale

| Token    | Size  | Usage                         |
|----------|-------|-------------------------------|
| `7xl`    | 72px  | Hero display text             |
| `5xl`    | 48px  | Display / large hero          |
| `4xl`    | 36px  | Heading 1                     |
| `3xl`    | 30px  | Heading 2                     |
| `2xl`    | 24px  | Heading 3                     |
| `xl`     | 20px  | Heading 4                     |
| `lg`     | 18px  | Body large / intro paragraphs |
| `base`   | 16px  | Body (default)                |
| `sm`     | 14px  | Body small / captions         |
| `xs`     | 12px  | Labels / fine print           |

---

## Font Weights

| Token      | Weight | Usage               |
|------------|--------|---------------------|
| Light      | 300    | Decorative display  |
| Regular    | 400    | Body text           |
| Medium     | 500    | Labels, UI elements |
| Semibold   | 600    | Subheadings, CTAs   |
| Bold       | 700    | Headings            |
| Extra Bold | 800    | Display text        |

---

## Heading Styles

```css
h1 { font-size: 36px; font-weight: 700; line-height: 1.25; }
h2 { font-size: 30px; font-weight: 600; line-height: 1.375; }
h3 { font-size: 24px; font-weight: 600; line-height: 1.375; }
h4 { font-size: 20px; font-weight: 600; line-height: 1.5; }
```

---

## Line Heights

| Token    | Value | Usage                 |
|----------|-------|-----------------------|
| none     | 1.0   | Decorative / tight    |
| tight    | 1.25  | Headings              |
| snug     | 1.375 | Subheadings           |
| normal   | 1.5   | Body text (default)   |
| relaxed  | 1.625 | Long-form body        |
| loose    | 2.0   | Spacious captions     |

---

## Accessibility

- **Minimum body size**: 16px for general body text.
- **Minimum contrast**: 4.5:1 (WCAG AA) for text under 18px; 3:1 for larger text.
- **Line length**: Optimal reading width is 60–80 characters (~660px at 16px).
- **Never** use `font-weight: 300` for body text — it hurts readability at small sizes.

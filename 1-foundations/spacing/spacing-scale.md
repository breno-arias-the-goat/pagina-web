# Spacing Scale — Uni-Ball Design System

## Base Unit

All spacing values are multiples of **4px** — the base unit of the grid.

## Scale

| Token       | Value  | Usage                            |
|-------------|--------|----------------------------------|
| `--space-1` | 4px    | Micro gaps (icon to text)        |
| `--space-2` | 8px    | Tight internal padding           |
| `--space-3` | 12px   | Small gaps between elements      |
| `--space-4` | 16px   | Default component padding        |
| `--space-5` | 20px   | Medium padding                   |
| `--space-6` | 24px   | Comfortable section gap          |
| `--space-8` | 32px   | Large component padding          |
| `--space-10`| 40px   | Section internal padding         |
| `--space-11`| 44px   | Minimum touch target (Apple HIG) |
| `--space-12`| 48px   | Small layout gap                 |
| `--space-16`| 64px   | Medium layout gap                |
| `--space-24`| 96px   | Large section spacing            |

## Touch Target Rule (Apple HIG)

Per Apple Human Interface Guidelines, all interactive elements must be **at least 44×44px**.
Use `min-height: var(--touch-target-min)` on any button, link, or form control.

## CSS Variables

```css
:root {
  --space-1:  0.25rem; /*  4px */
  --space-2:  0.5rem;  /*  8px */
  --space-3:  0.75rem; /* 12px */
  --space-4:  1rem;    /* 16px */
  --space-6:  1.5rem;  /* 24px */
  --space-8:  2rem;    /* 32px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */
  --space-24: 6rem;    /* 96px */
  --touch-target-min: 2.75rem; /* 44px */
}
```

## Layout Grid

- **Max container width**: 1200px
- **Page padding (mobile)**: 16px
- **Page padding (tablet)**: 24px
- **Page padding (desktop)**: 32px
- **Column gap**: 24px

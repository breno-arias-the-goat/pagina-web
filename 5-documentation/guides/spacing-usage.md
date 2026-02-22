# Spacing Usage Guide

## Spacing Scale

| Token | Value | When to use |
|---|---|---|
| `--spacing-xs` | 4px | Between icon and label, tight groupings |
| `--spacing-sm` | 8px | Small padding, gap inside compact components |
| `--spacing-md` | 16px | Default gap, standard padding |
| `--spacing-lg` | 24px | Card padding, gaps between medium elements |
| `--spacing-xl` | 32px | Between distinct components |
| `--spacing-2xl` | 48px | Between subsections |
| `--spacing-3xl` | 64px | Vertical section padding |
| `--spacing-4xl` | 80px | Hero sections, maximum spacing |

## Common Patterns

```css
/* Card padding */
.card { padding: var(--spacing-lg); }

/* Button padding */
.btn { padding: var(--spacing-sm) var(--spacing-md); }
.btn--lg { padding: var(--spacing-md) var(--spacing-lg); }

/* Section spacing */
.section { padding: var(--spacing-3xl) var(--spacing-md); }

/* Flex gap */
.row { gap: var(--spacing-md); }
```

## Responsive Adjustments

On mobile (≤768px), reduce section spacing:

```css
@media (max-width: 768px) {
  .section { padding: var(--spacing-2xl) var(--spacing-md); }
}
```

# Transitions Usage Guide

## Available Transitions

| Token | Value | Use For |
|---|---|---|
| `--transition-fast` | 150ms | Color, opacity, border changes |
| `--transition-base` | 300ms | Most UI transitions |
| `--transition-slow` | 500ms | Modals, drawers, large elements |

## How to Apply

```css
/* Simplest use — individual properties */
.btn {
  transition: background-color var(--transition-fast) ease-in-out,
              box-shadow var(--transition-base) ease-in-out;
}

/* For cards — hover lift */
.card {
  transition: transform var(--transition-base) ease-out,
              box-shadow var(--transition-base) ease-out;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}
```

## Prefers-Reduced-Motion

`transitions.css` already handles this globally. If you write inline transitions, always wrap in:
```css
@media (prefers-reduced-motion: no-preference) {
  /* your transitions here */
}
```

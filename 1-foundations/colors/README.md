# Colors

Brand color palette for the Uni-Ball Design System.

## Files

| File | Purpose |
|---|---|
| `colors.json` | Full color spec: hex, rgb, hsl, cssVar, usage, contrast |
| `color-palette.json` | Raw palette organized by color name |
| `colors.css` | CSS custom properties (import this in your project) |
| `color-palette.md` | Visual/textual reference |

## Quick Reference

| Category | Token | Value |
|---|---|---|
| Primary | `--color-primary-black` | `#000000` |
| Primary | `--color-primary-dark-gray` | `#1A1A1A` |
| Accent | `--color-accent-gold` | `#D4AF37` |
| Semantic | `--color-semantic-success` | `#4CAF50` |
| Semantic | `--color-semantic-error` | `#F44336` |

## Usage

```css
/* Import in your CSS */
@import './colors.css';

/* Use in components */
.button {
  background-color: var(--color-primary-black);
  color: var(--color-secondary-white);
}
```

## Rules
- **Never** use raw hex values in components — always use CSS variables
- All text colors must achieve WCAG AA contrast (4.5:1 minimum)
- Use semantic colors for feedback states only (success, error, warning, info)

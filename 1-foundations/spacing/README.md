# Spacing

Spacing scale for the Uni-Ball Design System.

## Files

| File | Purpose |
|---|---|
| `spacing.json` | Full spacing spec with cssVars and usage notes |
| `spacing.css` | CSS custom properties + padding/margin/gap utilities |
| `spacing-scale.md` | Visual spacing reference |

## Scale

| Token | Var | Value | Usage |
|---|---|---|---|
| xs | `--spacing-xs` | 4px | Minimum gaps |
| sm | `--spacing-sm` | 8px | Icon + label |
| md | `--spacing-md` | 16px | Default padding |
| lg | `--spacing-lg` | 24px | Card padding |
| xl | `--spacing-xl` | 32px | Between components |
| 2xl | `--spacing-2xl` | 48px | Subsections |
| 3xl | `--spacing-3xl` | 64px | Section padding |
| 4xl | `--spacing-4xl` | 80px | Hero / max spacing |

## Rules
- **Never** use arbitrary values like 13px, 27px, 35px
- Always use CSS variables — not raw pixel values in components
- Maintain proportion across breakpoints using media queries

# 8 — Design Tokens

JSON token files for the Uni-Ball Design System. These are the single source of truth for all design decisions.

## Files

| File | Contents |
|---|---|
| `design-tokens.json` | Master token overview (colors, typography, spacing, shadows, animations, radius) |
| `color-tokens.json` | Full color palette |
| `typography-tokens.json` | Type scale and font families |
| `spacing-tokens.json` | Spacing scale |
| `shadow-tokens.json` | Shadow values |
| `transition-tokens.json` | Transition durations and easing |
| `animation-tokens.json` | Animation keyframe references |
| `theme-tokens.json` | Semantic/role-based token aliases |

## How Tokens Flow to Code

```
8-tokens/*.json
       ↓
1-foundations/*.css   ←  (CSS custom properties)
       ↓
7-code/css/variables.css   ←  (consolidated, importable)
       ↓
Components use var(--token-name)
```

## Naming Convention

All tokens follow this pattern: `--{category}-{subcategory}-{name}`

```
--color-primary-black
--color-semantic-error
--spacing-md
--shadow-lg
--transition-base
--typography-h1-size
```

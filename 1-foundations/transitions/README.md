# Transitions

Timing and easing system for interactive state changes.

## Files

| File | Purpose |
|---|---|
| `transitions.json` | Full spec with cssVars and easing values |
| `transitions.css` | CSS custom properties + utility classes |
| `transitions-guide.md` | Usage guidelines and examples |

## Durations

| Token | Var | Value | Usage |
|---|---|---|---|
| fast | `--transition-fast` | 150ms | Color/opacity changes |
| base | `--transition-base` | 300ms | Default transitions |
| slow | `--transition-slow` | 500ms | Modals, drawers |

## Rule: Always include `prefers-reduced-motion`
The `transitions.css` file already handles this with a media query that disables all transitions for users who prefer reduced motion.

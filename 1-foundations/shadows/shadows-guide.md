# Shadows Guide — Uni-Ball Design System

## Elevation System

Shadows communicate elevation — elements that are higher intercept more light. Use shadows to layer UI and create hierarchy.

## Scale

| Level | Token       | Usage                                      |
|-------|-------------|--------------------------------------------|
| 0     | `none`      | Flat elements on a background              |
| 1     | `shadow-xs` | Subtle lift (chips, small cards)           |
| 2     | `shadow-sm` | Card resting state (default)               |
| 3     | `shadow-md` | Hover state, dropdowns, popovers           |
| 4     | `shadow-lg` | Floating actions, toasts, fixed elements   |
| 5     | `shadow-xl` | Modals, full-screen overlays               |

## CSS Variables

```css
:root {
  --shadow-xs: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.07), 0 8px 16px rgba(0,0,0,0.06);
  --shadow-lg: 0 8px 16px rgba(0,0,0,0.08), 0 16px 32px rgba(0,0,0,0.08);
  --shadow-xl: 0 16px 40px rgba(0,0,0,0.12), 0 32px 64px rgba(0,0,0,0.10);
}
```

## Rules

1. **Never stack shadows** — adding shadow on top of shadow looks unnatural.
2. **Hover = +1 level** — hovering a card at `sm` should lift it to `md`.
3. **Dark mode** — use darker, more opaque shadows (see `shadow-tokens.json` dark variants).
4. **Focus rings** are not shadows — they use `box-shadow` for outline purposes only.

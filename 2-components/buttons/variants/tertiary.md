# Tertiary / Ghost Button

Minimal button for low-emphasis actions, links, and text-only CTAs.

## Specs

| Property | Value |
|---|---|
| Background | Transparent |
| Text | `--color-primary-black` (#000000) |
| Border | none |
| Font | Inter 600, 16px |
| Padding | 12px 24px |

## States

| State | Background | Text |
|---|---|---|
| Default | transparent | `#000000` |
| Hover | `rgba(0,0,0,0.05)` | `#000000` |
| Active | `rgba(0,0,0,0.10)` | `#000000` |
| Focus | transparent | `#000000`, 2px outline |
| Disabled | transparent | `#9E9E9E` |

## HTML

```html
<button class="btn btn--ghost">Ver Detalhes</button>
```

## React

```jsx
<Button variant="ghost">Ver Detalhes</Button>
```

## Use When
- Paired with a primary button as a cancel/skip action
- Inline text links that look like buttons
- Tertiary navigation actions with very low visual weight needed

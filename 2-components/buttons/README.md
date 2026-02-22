# Buttons

Interactive button component with primary, secondary, ghost, danger, success, and link variants.

## Files

| File | Purpose |
|---|---|
| `button.jsx` | React component |
| `button.css` | CSS styles |
| `button.md` | Usage documentation |
| `button.stories.jsx` | Storybook stories |
| `variants/primary.md` | Primary button spec |
| `variants/secondary.md` | Secondary button spec |
| `variants/tertiary.md` | Ghost/tertiary button spec |

## Variants

- **primary** — Black background, white text. Main CTAs
- **secondary** — Off-white background, black text. Supporting actions
- **ghost** — Transparent. Low-emphasis actions
- **danger** — Red background. Destructive actions
- **success** — Green background. Confirmations
- **link** — No background/border, underlined text

## Sizes: `sm` | `md` | `lg`

## Quick Use

```jsx
import Button from './button';

<Button variant="primary" size="md">Comprar Agora</Button>
<Button variant="secondary">Saiba Mais</Button>
<Button variant="primary" disabled>Indisponível</Button>
<Button variant="primary" loading>Processando...</Button>
```

## Accessibility
- Minimum target size: 44×44px
- Focus visible outline always present
- `aria-busy` set when loading
- `aria-disabled` reflects disabled state

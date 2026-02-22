# Color Palette — Uni-Ball Design System

## Brand Colors

| Name      | Hex       | Usage                              |
|-----------|-----------|------------------------------------|
| Primary   | `#000000` | Headlines, CTAs, key actions       |
| Secondary | `#FFFFFF` | Backgrounds, inverse elements      |
| Accent    | `#D4AF37` | Gold highlights, premium feel      |

## Interactive Color

The main interactive color (`blue-60`) is used for all links, buttons, and focused states.

| Token        | Hex       |
|--------------|-----------|
| `blue-60`    | `#0F62FE` |
| `blue-70`    | `#0043CE` |
| `green-60`   | `#198038` |
| `red-60`     | `#DA1E28` |
| `yellow-30`  | `#F1C21B` |

## Full Color Scale

Each color runs from `10` (lightest) to `100` (darkest), matching IBM Carbon's convention.

### Blue
| Step | Hex       |
|------|-----------|
| 10   | `#EDF5FF` |
| 20   | `#D0E2FF` |
| 30   | `#A6C8FF` |
| 40   | `#78A9FF` |
| 50   | `#4589FF` |
| **60** | **`#0F62FE`** ← primary interactive |
| 70   | `#0043CE` |
| 80   | `#002D9C` |
| 90   | `#001D6C` |
| 100  | `#001141` |

### Gray (Neutral)
| Step | Hex       | Usage                    |
|------|-----------|--------------------------|
| 10   | `#F4F4F4` | Page background          |
| 20   | `#E0E0E0` | Borders, dividers        |
| 30   | `#C6C6C6` | Disabled borders         |
| 40   | `#A8A8A8` | Placeholder text         |
| 50   | `#8D8D8D` | Subtle text              |
| 60   | `#6F6F6F` | Secondary text           |
| 70   | `#525252` | Body text                |
| 80   | `#393939` | Strong text              |
| 90   | `#262626` | Dark surface             |
| 100  | `#161616` | Primary text / deep bg   |

> See `color-tokens.json` for the complete palette (purple, teal, magenta, orange, cyan, etc.)

## CSS Variables

```css
:root {
  --color-brand-primary:   #000000;
  --color-brand-secondary: #FFFFFF;
  --color-brand-accent:    #D4AF37;
  --color-interactive:     #0F62FE;
  --color-text-primary:    #161616;
  --color-text-secondary:  #525252;
  --color-bg:              #FFFFFF;
  --color-border:          #E0E0E0;
}
```

## Accessibility Notes

- All text/background combinations must meet **WCAG AA** minimum contrast (4.5:1 for body text, 3:1 for large text).
- Never use color alone to convey information — always pair with an icon or label.
- Use the semantic status colors (green = success, red = danger, yellow = warning, blue = info) consistently.

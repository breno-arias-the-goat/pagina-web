# Typography

Type scale for the Uni-Ball Design System.

## Files

| File | Purpose |
|---|---|
| `typography.json` | Full spec: sizes, weights, line-heights, cssVars |
| `typography.css` | CSS custom properties + utility classes (import this) |
| `typography-guide.md` | Usage guidelines |
| `font-sizes.json` | Isolated font size values |
| `font-weights.json` | Weight definitions |
| `line-heights.json` | Line-height values |

## Fonts Used

| Role | Family | Weights |
|---|---|---|
| Headings | Montserrat | 600, 700 |
| Body | Inter | 400, 500, 600 |

Loaded via Google Fonts — included in `typography.css`.

## Type Scale

| Class | Size | Weight | Usage |
|---|---|---|---|
| `.text-h1` | 48px | 700 | Hero titles |
| `.text-h2` | 36px | 700 | Section titles |
| `.text-h3` | 24px | 600 | Subsections |
| `.text-h4` | 20px | 600 | Cards |
| `.text-body-large` | 18px | 400 | Lead text |
| `.text-body` | 16px | 400 | Body copy |
| `.text-body-small` | 14px | 400 | Secondary |
| `.text-caption` | 12px | 500 | Labels |
| `.text-button` | 16px | 600 | Buttons |

## Rules
- **Never** use arbitrary font sizes — use the scale only
- Minimum body text: 16px
- All text must pass 4.5:1 contrast ratio against background

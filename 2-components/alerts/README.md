# Alerts

Banner and inline notification components for feedback states.

## Files

| File | Purpose |
|---|---|
| `alert.md` | Usage documentation |
| `alert.jsx` | Alert component |
| `alert.css` | Alert styles |
| `alert.stories.jsx` | Storybook stories |

## Variants

| Variant | Background | Border | Icon |
|---|---|---|---|
| success | `--color-semantic-success-light` | `--color-semantic-success` | ✓ |
| error | `--color-semantic-error-light` | `--color-semantic-error` | ✕ |
| warning | `--color-semantic-warning-light` | `--color-semantic-warning` | ⚠ |
| info | `--color-semantic-info-light` | `--color-semantic-info` | ⓘ |

## Accessibility
- `role="alert"` for urgent messages
- `role="status"` for informational updates
- Dismissible alerts restore focus to trigger element

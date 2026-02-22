# Modals

Dialog overlays for confirmations, alerts, and rich content.

## Files

| File | Purpose |
|---|---|
| `modal.md` | Usage documentation |
| `modal.jsx` | Modal component |
| `modal.css` | Modal styles |
| `modal.stories.jsx` | Storybook stories |

## Anatomy
- **Backdrop**: full-screen overlay `rgba(0,0,0,0.5)`, click to close
- **Dialog**: centered card, max-width 560px, `--shadow-xl`, border-radius 12px
- **Header**: title (text-h3) + close button (44x44px)
- **Body**: scrollable content area
- **Footer**: action buttons (primary + secondary layout)

## Animation
- Entrance: `scaleIn 200ms` + `fadeIn 200ms` in parallel
- Exit: `fadeOut 200ms`

## Accessibility
- `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
- Focus trapped inside modal when open
- `Escape` key closes modal
- Focus returns to trigger element on close

# Navigation

Navbar, breadcrumb, and tabs components.

## Files

| File | Purpose |
|---|---|
| `navbar.md` | Usage documentation |
| `navbar.jsx` | Navbar component |
| `navbar.css` | Navbar styles |
| `breadcrumb.jsx` | Breadcrumb trail |
| `tabs.jsx` | Tab switching component |
| `navigation.stories.jsx` | Storybook stories |

## Navbar Behavior
- Sticky on scroll (adds `--shadow-md` when scrolled)
- Mobile: collapses to hamburger at 768px
- Transition: `--transition-fast` on all interactive elements

## Accessibility
- `<nav>` with `aria-label="Main navigation"`
- Active link has `aria-current="page"`
- Mobile menu button is keyboard operable

# 6 — Design Files

Source Figma design files for the Uni-Ball Design System.

## Files (To be added)

| File | Contents |
|---|---|
| `design-system-master.figma` | Master library: colors, typography, spacing, components |
| `component-library.figma` | All components with variants and states |
| `wireframes.figma` | Page wireframes (desktop + mobile) |
| `prototypes.figma` | Clickable prototypes for user testing |

## Guidelines

- All design files should link to the **master component library**
- Never redesign components from scratch — always detach and override only what's needed
- When adding new colors or typography, update `1-foundations/` first, then sync Figma
- Components must match the CSS implementation exactly

## Figma Organization

```
Uni-Ball DS (master)
├── 🎨 Colors      (auto-imported from colors.json)
├── 🔤 Typography  (text styles)
├── 📏 Spacing     (spacing guide)
├── 🧩 Components  (mirroring 2-components/)
└── 📐 Patterns    (mirroring 3-patterns/)
```

# Animations

Keyframe animation library for the Uni-Ball Design System.

## Files

| File | Purpose |
|---|---|
| `animations.json` | Full spec: keyframes, duration, easing, usage |
| `animations.css` | Keyframe definitions, CSS vars, utility classes |

## Available Animations

| Class | Purpose |
|---|---|
| `.animate-fade-in` | Elements appearing on page |
| `.animate-fade-out` | Elements disappearing |
| `.animate-slide-up` | Cards/sections entering from bottom |
| `.animate-slide-down` | Dropdowns entering from top |
| `.animate-scale-in` | Modals/popovers growing into view |
| `.animate-pulse` | Loading indicators |
| `.animate-spin` | Spinner icons |
| `.skeleton` | Placeholder loading shimmer |

## Rule: All animations respect `prefers-reduced-motion`
Users with motion sensitivity will see no animations — `animations.css` handles this automatically.

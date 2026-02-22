# Motion Guide — Uni-Ball Design System

## Principles

1. **Purpose** — Every animation serves the user, not just aesthetics.
2. **Speed** — Fast enough to feel snappy; slow enough to be perceived.
3. **Restraint** — Fewer, meaningful animations over decoration.

## Duration Scale

| Token       | Value  | Use Case                              |
|-------------|--------|---------------------------------------|
| `fast-01`   | 70ms   | Micro-interactions (press, release)   |
| `fast-02`   | 110ms  | Subtle state changes (checkbox)       |
| `moderate-01`| 150ms | Small layout shifts (tooltip show)    |
| `moderate-02`| 240ms | Default — most component transitions  |
| `slow-01`   | 400ms  | Large transitions (drawer, modal)     |
| `slow-02`   | 700ms  | Expressive or onboarding animations   |

## Easing Functions

| Token      | Curve                                   | Use When                      |
|------------|-----------------------------------------|-------------------------------|
| `standard` | `cubic-bezier(0.2, 0, 0.38, 0.9)`      | Moving within the screen      |
| `entrance` | `cubic-bezier(0, 0, 0.38, 0.9)`        | Element enters the view       |
| `exit`     | `cubic-bezier(0.2, 0, 1, 0.9)`         | Element leaves the view       |
| `linear`   | `cubic-bezier(0, 0, 1, 1)`             | Looping animations (spinners) |
| `spring`   | `cubic-bezier(0.34, 1.56, 0.64, 1)`    | Expressive / delight (bounce) |

## CSS Variables

```css
:root {
  --duration-fast:     110ms;
  --duration-moderate: 240ms;
  --duration-slow:     400ms;

  --ease-standard: cubic-bezier(0.2, 0, 0.38, 0.9);
  --ease-entrance: cubic-bezier(0, 0, 0.38, 0.9);
  --ease-exit:     cubic-bezier(0.2, 0, 1, 0.9);
  --ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

## Reduced Motion

Always respect `prefers-reduced-motion`. Wrap all CSS animations:

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

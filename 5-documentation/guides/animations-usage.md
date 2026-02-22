# Animations Usage Guide

## Quick Reference

```css
/* Apply to any element */
.hero-title   { animation: var(--animation-fade-in); }
.card         { animation: var(--animation-slide-up); }
.modal        { animation: var(--animation-scale-in); }
.skeleton-box { animation: var(--animation-pulse); }
.spinner      { animation: var(--animation-spin); }
```

## Staggering Entrance Animations

```css
/* Delay each card by 80ms to create a wave effect */
.card:nth-child(1) { animation: var(--animation-slide-up); animation-delay: 0ms; }
.card:nth-child(2) { animation: var(--animation-slide-up); animation-delay: 80ms; }
.card:nth-child(3) { animation: var(--animation-slide-up); animation-delay: 160ms; }
```

## Using animation-fill-mode

All shorthand CSS vars include `both` as fill-mode, meaning:
- The element starts at its `from` state before the animation begins
- It stays at its `to` state after it ends

## Rules

✅ Max UI animation duration: 500ms
✅ All entrance animations: `slideUp` or `fadeIn`
✅ All exit animations: `fadeOut`
❌ Never add decorative animations that loop indefinitely (except loaders)
❌ Respect `prefers-reduced-motion` — handled automatically by `animations.css`

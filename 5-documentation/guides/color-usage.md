# Color Usage Guide

## When to use which color

| Situation | Color | CSS Variable |
|---|---|---|
| Main CTA button | Black | `--color-primary-black` |
| Body text | Dark gray | `--color-primary-medium-gray` |
| Page background | White | `--color-secondary-white` |
| Card/section background | Off-white | `--color-secondary-off-white` |
| Premium accent | Gold | `--color-accent-gold` |
| Success message | Green | `--color-semantic-success` |
| Error message | Red | `--color-semantic-error` |
| Warning / limited stock | Yellow | `--color-semantic-warning` |
| Info / tip | Blue | `--color-semantic-info` |

## Do's and Don'ts

✅ **Do** use `--color-accent-gold` on black backgrounds for maximum contrast.
✅ **Do** use `--color-semantic-success-light` as background for success alerts.
❌ **Don't** use gold text on white backgrounds (contrast ratio only 3.1:1).
❌ **Don't** create new hex values — always use CSS variables.
❌ **Don't** use semantic colors for decorative purposes.

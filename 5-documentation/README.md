# Uni-Ball Design System

**Version:** 1.0.0 | **Status:** In Development

A comprehensive design system for the Uni-Ball brand, synthesizing principles from IBM Carbon, Shopify Polaris, and Apple Human Interface Guidelines.

---

## 📁 Folder Structure

| Folder | Contents |
|--------|----------|
| `1-foundations/` | Colors, Typography, Spacing, Shadows, Icons, Motion |
| `2-components/`  | Buttons, Cards, Forms, Navigation, Modals, Alerts, Badges |
| `3-patterns/`    | Hero, Feature Grid, Testimonials, FAQ, Product Showcase, Checkout |
| `4-assets/`      | Images, Videos, Fonts, Logos *(to be added)* |
| `5-documentation/` | Guides, principles, accessibility, changelog |
| `6-design-files/`  | Figma master + component library *(to be added)* |
| `7-code/`        | CSS variables, HTML templates, React components |
| `8-tokens/`      | JSON token files for all foundations |

## 🚀 Quick Start

### Using CSS (simplest)
```html
<!-- 1. Include CSS variables (from 7-code/) -->
<link rel="stylesheet" href="./7-code/css/variables.css">
<link rel="stylesheet" href="./7-code/css/global.css">
<link rel="stylesheet" href="./7-code/css/components.css">

<!-- 2. Use component classes -->
<button class="btn btn--primary">Buy Now</button>
```

### Using React
```bash
# From the root of this design system
cd 7-code/react
npm install
```

```jsx
import { Button, Card, Alert } from './components';
```

## 🎨 Design Principles

1. **Clarity** (Apple HIG) — Content is primary; the UI supports it.
2. **Systematic** (IBM Carbon) — Every token and component follows a rule.
3. **Friendly** (Shopify Polaris) — The system communicates clearly and empowers users.
4. **Accessible-first** — WCAG AA as the floor, AAA where achievable.

## 🔑 Key Tokens

| Token            | Value     | Role                |
|------------------|-----------|---------------------|
| `--color-brand-accent` | `#D4AF37` | Gold highlight  |
| `--color-interactive`  | `#0F62FE` | Primary CTA     |
| `--space-4`     | `16px`    | Base component padding |
| `--touch-target-min` | `44px` | Minimum tap area   |

See `8-tokens/design-tokens.json` for all values.

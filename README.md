# uni·ball Design System

> **Apple-inspired design system for Uni-Ball writing instruments.**  
> Black · White · Illuminated Silver — built for precision, clarity, and premium feel.

---

## ✨ Preview

Open `7-code/html-templates/page-template.html` in your browser to see the full live demo.  
Open `7-code/html-templates/animation-demo.html` to preview all animations and interactions.

---

## 📁 Structure

```
uni-ball-design-system/
├── 1-foundations/          # Design primitives
│   ├── colors/             # Color palette + tokens
│   ├── typography/         # Type scale, font weights, line heights
│   ├── spacing/            # 4px-grid spacing scale
│   ├── shadows/            # 5-level elevation system
│   ├── icons/              # SVG icon library
│   └── motion/             # Animation principles & tokens
│
├── 2-components/           # UI components (JSX + CSS + Storybook)
│   ├── buttons/
│   ├── cards/
│   ├── forms/
│   ├── navigation/
│   ├── modals/
│   ├── alerts/
│   └── badges/
│
├── 3-patterns/             # Page-level patterns
│   ├── hero-section/
│   ├── feature-grid/
│   ├── testimonials/
│   └── faq/
│
├── 4-assets/               # Fonts manifest, images, logos
├── 5-documentation/        # Guides and principles
├── 6-design-files/         # Figma references
│
├── 7-code/                 # Ready-to-use code
│   ├── css/
│   │   ├── variables.css   ← Start here — all design tokens
│   │   ├── global.css      ← Base styles, typography, utilities
│   │   ├── components.css  ← All components
│   │   ├── animations.css  ← Keyframes, scroll-reveal, micro-interactions
│   │   └── utilities.css   ← Helper classes
│   ├── js/
│   │   └── animations.js   ← Scroll-reveal, ripple, FAQ, modal, tabs
│   └── html-templates/     ← Live demos (open in browser)
│
└── 8-tokens/               # Design tokens as JSON
    ├── color-tokens.json
    ├── typography-tokens.json
    ├── spacing-tokens.json
    ├── shadow-tokens.json
    └── animation-tokens.json
```

---

## 🚀 Quick Start

### Option 1 — Plain HTML (no build step)

```html
<head>
  <!-- 1. Tokens & base styles -->
  <link rel="stylesheet" href="7-code/css/variables.css">
  <link rel="stylesheet" href="7-code/css/global.css">
  <link rel="stylesheet" href="7-code/css/components.css">
  <link rel="stylesheet" href="7-code/css/animations.css">
</head>
<body>
  <!-- Your content here -->

  <!-- 2. Animations JS (at end of body) -->
  <script src="7-code/js/animations.js" defer></script>
</body>
```

### Option 2 — React / JSX Components

Each component in `2-components/` has its own `.jsx` and `.css` file:

```jsx
import Button from './2-components/buttons/button.jsx';
import './2-components/buttons/button.css';

export default function App() {
  return <Button variant="primary">Shop Now</Button>;
}
```

---

## 🎨 Color Palette

| Token | Light | Dark | Value |
|---|---|---|---|
| `--color-bg` | White | True Black | `#ffffff` / `#000000` |
| `--color-text-primary` | Near-black | Near-white | `#1d1d1f` / `#f5f5f7` |
| `--color-text-secondary` | Apple gray | Apple mid-gray | `#6e6e73` / `#a1a1a6` |
| `--color-border` | Hairline | Dark border | `#d2d2d7` / `#3a3a3c` |
| `--color-interactive` | Black button | White button | `#1d1d1f` / `#ffffff` |
| `--color-accent-silver` | — | — | `#aeaeb2` |
| `--gradient-silver` | Illuminated silver | → | 135deg gradient |

### Silver Scale

```
silver-5   #fbfbfd   ← Hover surface
silver-10  #f5f5f7   ← Subtle backgrounds (Apple page bg)
silver-20  #e5e5ea
silver-30  #d1d1d6   ← Borders
silver-40  #c7c7cc
silver-50  #aeaeb2   ← True silver accent
silver-60  #98989d
silver-70  #86868b   ← Apple body-copy gray
silver-80  #636366   ← Disabled text
silver-90  #3a3a3c   ← Dark borders
silver-95  #2c2c2e   ← Dark elevated surface
silver-100 #1c1c1e   ← Apple near-black
```

### Dark Mode

Add `data-theme="dark"` to the `<html>` element:

```html
<html data-theme="dark">
```

---

## 🎬 Animation System

### Scroll Reveal

```html
<!-- Reveal on scroll -->
<div class="reveal reveal--up">Fades up on scroll</div>

<!-- Variants: --fade --up --down --left --right --scale --blur --bounce -->

<!-- Stagger children automatically -->
<ul class="stagger-parent">
  <li class="reveal reveal--up">Item 1</li>
  <li class="reveal reveal--up">Item 2</li>
  <li class="reveal reveal--up">Item 3</li>
</ul>
```

### Animated Counter

```html
<p data-count-to="2500000">0</p>
```

### Loading States

```html
<!-- Skeleton -->
<div class="skeleton skeleton--text"></div>
<div class="skeleton skeleton--title"></div>
<div class="skeleton skeleton--card"></div>

<!-- Spinner -->
<div class="spinner"></div>
<div class="spinner spinner--lg spinner--white"></div>
```

### Floating & Pulse

```html
<span class="animate-float">Floats gently</span>
<span class="animate-pulse">Pulses softly</span>
```

### Silver Shimmer Text

```html
<h1 class="text-shimmer-silver">Illuminated silver headline</h1>
```

> All animations respect `prefers-reduced-motion` automatically.

---

## 🧩 Components

| Component | Files |
|---|---|
| Button | `button.jsx` · `button.css` · `button.stories.jsx` |
| Card | `card.jsx` · `card.css` · `card.stories.jsx` |
| Form (Input, Textarea, Select, Checkbox, Radio) | `input.jsx` · `input.css` |
| Navbar + Tabs + Breadcrumb | `navbar.jsx` · `navbar.css` |
| Modal | `modal.jsx` · `modal.css` |
| Alert | `alert.jsx` · `alert.css` |
| Badge | `badge.jsx` · `badge.css` |

---

## 🖋 Typography

| Role | Family | Weights |
|---|---|---|
| Headings | **Montserrat** | 600, 700 |
| Body | **Inter** | 400, 500, 600 |
| Mono | System mono / SF Mono | 400 |

Loaded via Google Fonts in `variables.css` — no npm install required.

---

## ♿ Accessibility

- WCAG AA contrast ratios on all text/background pairs
- Apple HIG minimum touch targets (`44px`)
- Focus rings on all interactive elements (keyboard navigable)
- `aria-*` attributes on all interactive components
- `prefers-reduced-motion` respected throughout

---

## 📖 Documentation

| File | Content |
|---|---|
| `5-documentation/README.md` | Overview |
| `5-documentation/GETTING-STARTED.md` | Setup guide |
| `5-documentation/DESIGN-PRINCIPLES.md` | Design philosophy |
| `5-documentation/ACCESSIBILITY.md` | A11y guidelines |
| `1-foundations/motion/motion-guide.md` | Animation documentation |

---

## 🛠 Tech Stack

- **HTML5** + **Vanilla CSS** (CSS Custom Properties)
- **React / JSX** for components
- **Storybook** for component development
- **No build step required** for HTML usage
- **Google Fonts** — Montserrat + Inter

---

## 📄 License

MIT — free to use, modify, and share.

---

<div align="center">

**uni·ball Design System** · Built with precision, engineered for expression.

</div>

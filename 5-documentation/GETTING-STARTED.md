# Getting Started — Uni-Ball Design System

## Prerequisites

- Node.js 18+ (for React components and Storybook)
- A modern browser (for HTML templates)

---

## Option A: Pure CSS (Fastest)

No build step required. Just link two files from `7-code/css/`:

```html
<head>
  <!-- 1. Variables and tokens (must come first) -->
  <link rel="stylesheet" href="path/to/7-code/css/variables.css">

  <!-- 2. Global base styles -->
  <link rel="stylesheet" href="path/to/7-code/css/global.css">

  <!-- 3. All component classes -->
  <link rel="stylesheet" href="path/to/7-code/css/components.css">
</head>
```

Then use component CSS classes directly in your HTML:

```html
<button class="btn btn--primary">Buy Now</button>

<div class="card card--interactive">
  <div class="card__header">
    <h3 class="card__title">Product</h3>
  </div>
  <div class="card__body">Description</div>
</div>
```

> See `7-code/html-templates/` for complete ready-to-use examples.

---

## Option B: React Components

```bash
# Navigate to the React package
cd 7-code/react

# Install dependencies
npm install

# Start Storybook to browse components interactively
npm run storybook
```

Then import components into your project:

```jsx
import Button from './components/Button';
import Card, { CardHeader, CardBody } from './components/Card';
import Alert from './components/Alert';
import Badge from './components/Badge';

function MyPage() {
  return (
    <Card variant="interactive">
      <CardHeader><h3>Product Name</h3></CardHeader>
      <CardBody>
        <Badge variant="success">In Stock</Badge>
        <p>Description here.</p>
        <Button variant="primary">Add to Cart</Button>
      </CardBody>
    </Card>
  );
}
```

---

## Option C: Copy component files directly

Each component in `2-components/` is self-contained. Copy the `.jsx` and `.css` pair for any component you need.

**Example — using just Button:**
1. Copy `2-components/buttons/button.jsx` and `button.css` into your project.
2. In your CSS, add `@import './variables.css'` at the top of `button.css`.
3. Import and use `<Button>` in your components.

---

## Using Design Tokens

All token values are in `8-tokens/` as JSON and in `7-code/css/variables.css` as CSS custom properties.

```css
/* In your own CSS */
.my-component {
  color: var(--color-text-primary);
  background-color: var(--color-surface);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}
```

---

## Dark Mode

Apply `data-theme="dark"` to `<html>` or any container:

```js
document.documentElement.setAttribute('data-theme', 'dark');
```

All semantic color tokens update automatically.

---

## Folder Reference

| Path | What's inside |
|------|---------------|
| `1-foundations/` | Colors, type, spacing, shadows, icons, motion docs |
| `2-components/`  | JSX + CSS + Storybook stories + MD docs |
| `3-patterns/`    | Full page section patterns (Hero, FAQ, Testimonials…) |
| `5-documentation/` | Guides, principles, accessibility |
| `7-code/css/`    | `variables.css`, `global.css`, `components.css` |
| `7-code/html-templates/` | Standalone HTML demos |
| `8-tokens/`      | JSON token files (import into Figma Tokens Studio) |

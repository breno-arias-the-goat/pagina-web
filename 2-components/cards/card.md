# Card Component

## Overview

Cards group related content and actions about a single subject. They're a flexible surface for presenting information at varying levels of detail.

## Variants

| Variant       | Box Shadow     | Use case                               |
|---------------|----------------|----------------------------------------|
| `default`     | `shadow-sm`    | Standard cards on a white background   |
| `elevated`    | `shadow-md`    | Featured cards, announcements          |
| `outlined`    | border only    | Subtle grouping without shadow         |
| `filled`      | none           | Content blocks inside another surface  |
| `interactive` | hover lift     | Clickable cards (product, links)       |

## Anatomy

```
┌─────────────────────────────────────┐
│  card__media     (optional image)   │
├─────────────────────────────────────┤
│  card__header    (title + subtitle) │
├─────────────────────────────────────┤
│  card__body      (main content)     │
├─────────────────────────────────────┤
│  card__footer    (actions)          │
└─────────────────────────────────────┘
```

## Usage

```jsx
import Card from '@uni-ball/components/Card';

<Card variant="interactive" onClick={handleClick}>
  <div className="card__header">
    <h3 className="card__title">Product Name</h3>
    <p className="card__subtitle">Category</p>
  </div>
  <div className="card__body">
    <p>Description text here.</p>
  </div>
  <div className="card__footer">
    <Button variant="primary" size="sm">Buy Now</Button>
  </div>
</Card>
```

## Accessibility

- Interactive cards should use `<a>` or `role="button"` and be keyboard-navigable.
- Never nest interactive elements inside interactive cards — pick one click target.

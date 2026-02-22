# Cards

Versatile surface component for grouping related content.

## Files

| File | Purpose |
|---|---|
| `card.jsx` | React component |
| `card.css` | CSS styles |
| `card.md` | Usage documentation |
| `card.stories.jsx` | Storybook stories |
| `variants/product-card.md` | Product display card |
| `variants/testimonial-card.md` | Customer review card |
| `variants/feature-card.md` | Feature highlight card |

## Variants

- **product** — Product image + name + price + CTA
- **testimonial** — Quote + rating + author
- **feature** — Icon + title + short description

## Common States

| State | Effect |
|---|---|
| Default | `--shadow-sm` |
| Hover | `--shadow-md`, `translateY(-4px)` |
| Focus | 2px black outline |

## Quick Use

```jsx
import Card from './card';

<Card variant="product" title="Uni-Ball Micro Deluxe" price="R$ 12,90" />
<Card variant="feature" icon="✏️" title="Precisão total" />
```

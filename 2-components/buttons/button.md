# Button Component

## Overview

Buttons trigger actions. Every button must have a clear label and meet the Apple HIG minimum touch target of 44×44px.

## Variants

| Variant     | Use when…                                         |
|-------------|--------------------------------------------------|
| `primary`   | The single most important action on a screen      |
| `secondary` | Alternative or supporting actions                 |
| `ghost`     | Low-emphasis actions, often inside other components |
| `danger`    | Destructive or irreversible actions               |
| `success`   | Confirmations with a positive outcome             |
| `link`      | Inline navigation within text                     |

## Sizes

| Size | Height | Use case                         |
|------|--------|----------------------------------|
| `sm` | 32px   | Dense UIs, tables, compact areas |
| `md` | 44px   | Default — meets touch target     |
| `lg` | 52px   | Prominent CTAs, hero sections    |

## States

All variants support: `default`, `hover`, `active`, `focus`, `disabled`, `loading`.

## Usage

```jsx
import { Button } from '@uni-ball/components';

// Primary CTA
<Button variant="primary" size="md" onClick={handleSubmit}>
  Buy Now
</Button>

// Danger action
<Button variant="danger" size="md" onClick={handleDelete}>
  Delete Order
</Button>

// Loading state
<Button variant="primary" loading>Processing...</Button>
```

## CSS Classes

```html
<button class="btn btn--primary">Primary</button>
<button class="btn btn--secondary">Secondary</button>
<button class="btn btn--ghost">Ghost</button>
<button class="btn btn--danger">Danger</button>
<button class="btn btn--primary btn--sm">Small</button>
<button class="btn btn--primary btn--lg">Large</button>
<button class="btn btn--primary" disabled>Disabled</button>
```

## Accessibility

- Always include meaningful text — never icon-only buttons without `aria-label`.
- Use `type="submit"` inside forms; `type="button"` elsewhere.
- `disabled` buttons should remain in tab order (use `aria-disabled` instead of `disabled` for complex cases).

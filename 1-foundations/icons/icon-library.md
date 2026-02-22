# Icon Library — Uni-Ball Design System

## Overview

Icons in the Uni-Ball Design System are provided as **SVG** files (scalable, accessible) and **PNG** exports for legacy use.

## Icon Specs

| Property      | Value         |
|---------------|---------------|
| Viewbox       | `0 0 24 24`   |
| Default size  | 24×24px       |
| Stroke width  | 2px           |
| Style         | Outline       |
| Colors        | `currentColor` (inherits from CSS) |

## Available Icons

| Filename            | Description               |
|---------------------|---------------------------|
| `arrow-right.svg`   | Navigation arrow          |
| `arrow-left.svg`    | Back navigation           |
| `cart.svg`          | Shopping cart             |
| `check.svg`         | Confirmation / success    |
| `close.svg`         | Close / dismiss           |
| `chevron-down.svg`  | Dropdown indicator        |
| `chevron-right.svg` | Expand / navigate         |
| `search.svg`        | Search                    |
| `user.svg`          | User / account            |
| `star.svg`          | Rating / favorite         |
| `heart.svg`         | Wishlist                  |
| `menu.svg`          | Hamburger menu            |
| `info.svg`          | Informational             |
| `warning.svg`       | Warning / caution         |
| `error.svg`         | Error / danger            |
| `success.svg`       | Success / check           |
| `pen.svg`           | Edit / writing instrument |
| `share.svg`         | Share                     |
| `download.svg`      | Download                  |
| `external-link.svg` | Opens in new tab          |

## Usage in HTML

```html
<!-- Inline SVG (recommended — inherits color and is screenreader-friendly) -->
<svg aria-hidden="true" focusable="false" class="icon icon--sm">
  <use href="/icons/sprite.svg#arrow-right" />
</svg>

<!-- With accessible label -->
<button aria-label="Add to cart">
  <svg aria-hidden="true" focusable="false">
    <use href="/icons/sprite.svg#cart" />
  </svg>
</button>
```

## Usage in React

```jsx
import { ArrowRightIcon } from '@uni-ball/icons';

<ArrowRightIcon size={24} color="currentColor" aria-hidden />
```

## Sizing

```css
.icon       { width: 1rem;   height: 1rem;   } /* 16px */
.icon--sm   { width: 1rem;   height: 1rem;   } /* 16px */
.icon--md   { width: 1.5rem; height: 1.5rem; } /* 24px — default */
.icon--lg   { width: 2rem;   height: 2rem;   } /* 32px */
.icon--xl   { width: 3rem;   height: 3rem;   } /* 48px */
```

## Accessibility

- Always include `aria-hidden="true"` on decorative icons.
- Provide `aria-label` on the parent button when the icon is the only content.
- Never rely on icons alone to convey meaning — pair with text when possible.

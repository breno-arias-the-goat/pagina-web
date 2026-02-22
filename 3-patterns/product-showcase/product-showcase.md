# Product Showcase

Full-width pattern for presenting the Uni-Ball Micro Deluxe pen with imagery, key selling points, and a primary CTA.

## Purpose

The product showcase is the main conversion section placed below the hero. It provides in-depth product information in a visually rich, scannable layout.

## Layout

```
product-showcase
├── .showcase__media       (pen image or 3D render, sticky on desktop)
└── .showcase__content
    ├── .showcase__eyebrow (text-caption, gold color, e.g. "MICRO DELUXE")
    ├── .showcase__title   (text-h2)
    ├── .showcase__description (text-body-large)
    ├── .showcase__features (3–4 bullet points with icon + text)
    ├── .showcase__price   (text-h1, accent-gold)
    └── .showcase__actions (primary CTA + secondary ghost)
```

## Responsive

- **Desktop (1024px+)**: 2-column grid, media sticky
- **Tablet (768px)**: 1-column, image on top
- **Mobile (375px)**: Compact, image scales down

## Animation
- Entrance: `slideUp 300ms` with 100ms stagger on each feature bullet

## Related Components
- Button (primary + ghost)
- Badge ("Bestseller", "Novo")

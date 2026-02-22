# FAQ

Accordion-based frequently asked questions pattern.

## Purpose

Addresses common purchase objections and questions. Placed near the checkout section to reduce friction and increase conversion.

## Layout

```
faq
├── .faq__header
│   └── .faq__title (text-h2, centered)
└── .faq__list
    └── .faq__item × N
        ├── .faq__question (text-body, 600 weight, button element)
        │   └── .faq__icon (chevron, rotates 180° when open)
        └── .faq__answer   (text-body, collapses/expands with transition)
```

## Behavior
- Single accordion: only one answer visible at a time
- Transition: `max-height` from 0 to auto, `--transition-base` duration
- Icon chevron rotates 180° on open

## Accessibility
- Use `<details>` + `<summary>` or button with `aria-expanded`
- `aria-expanded="true/false"` on question button
- Answer region has `id` linked to `aria-controls`

## Sample Questions for Uni-Ball
1. Qual a diferença do Micro Deluxe para outras canetas Uni-Ball?
2. A tinta é resistente à água?
3. Posso usar para caligrafia?
4. Qual prazo de entrega?
5. Como funciona a garantia?

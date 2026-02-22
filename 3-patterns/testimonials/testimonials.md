# Testimonials

Grid or carousel pattern displaying customer reviews to build social proof.

## Purpose

Social proof section placed after the product features. Shows authentic customer quotes, ratings, and identities to increase purchase confidence.

## Layout

```
testimonials
├── .testimonials__header
│   ├── .testimonials__eyebrow (text-caption, gold)
│   └── .testimonials__title   (text-h2, centered)
└── .testimonials__grid       (3-column CSS grid)
    └── Card (variant="testimonial") × N
```

## Responsive

- **Desktop**: 3-column grid, gap: `--spacing-lg`
- **Tablet**: 2-column grid
- **Mobile**: 1 column with horizontal scroll (carousel mode)

## Animation
- Cards entrance: `slideUp 300ms` with 80ms stagger per card

## Related Components
- Card (variant: testimonial)
- Badge (for star ratings)

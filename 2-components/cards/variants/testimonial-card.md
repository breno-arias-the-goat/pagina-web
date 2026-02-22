# Testimonial Card Variant

Displays a customer review with quote, avatar, name, and rating.

## Specs

| Property | Value |
|---|---|
| Background | `--color-secondary-off-white` |
| Border Radius | 12px |
| Border-left | 4px solid `--color-accent-gold` |
| Padding | 24px |
| Shadow | `--shadow-sm` |

## Structure

```
testimonial-card
├── .testimonial-card__quote  (text-body-large, italic)
├── .testimonial-card__rating (star icons, gold)
└── .testimonial-card__author
    ├── .testimonial-card__avatar (img, 48x48, border-radius: 50%)
    └── .testimonial-card__info
        ├── .testimonial-card__name (text-body, 600 weight)
        └── .testimonial-card__role (text-caption)
```

## HTML

```html
<div class="card card--testimonial">
  <p class="card__quote">"A melhor caneta que já usei — escrita suave e precisa."</p>
  <div class="card__rating">★★★★★</div>
  <div class="card__author">
    <img class="card__avatar" src="avatar.jpg" alt="Ana S." />
    <div>
      <p class="card__name">Ana S.</p>
      <p class="card__role">Designer Gráfica</p>
    </div>
  </div>
</div>
```

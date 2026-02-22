# Feature Card Variant

Highlights a product benefit or feature with an icon, heading, and description.

## Specs

| Property | Value |
|---|---|
| Background | `--color-secondary-white` |
| Border Radius | 12px |
| Padding | 32px 24px |
| Align | Center |
| Hover Shadow | `--shadow-md` |
| Hover Transform | `translateY(-2px)` |

## Structure

```
feature-card
├── .feature-card__icon    (48x48, gold color)
├── .feature-card__title   (text-h3)
└── .feature-card__body    (text-body)
```

## HTML

```html
<div class="card card--feature">
  <div class="card__icon">✏️</div>
  <h3 class="card__title">Escrita Ultra-Precisa</h3>
  <p class="card__body">Ponta micro de 0.5mm para traço controlado e uniforme.</p>
</div>
```

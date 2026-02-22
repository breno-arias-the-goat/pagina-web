# Product Card Variant

Displays a product with image, name, price, and a CTA button.

## Specs

| Property | Value |
|---|---|
| Background | `--color-secondary-white` |
| Border Radius | 12px |
| Shadow (default) | `--shadow-sm` |
| Shadow (hover) | `--shadow-md` |
| Padding | 24px |
| Transition | `--transition-base` on box-shadow and transform |
| Hover Transform | `translateY(-4px)` |

## Structure

```
product-card
├── .product-card__image     (aspect-ratio: 4/3)
├── .product-card__body
│   ├── .product-card__name  (text-h4)
│   ├── .product-card__description (text-body-small)
│   └── .product-card__footer
│       ├── .product-card__price (text-h3, gold color)
│       └── Button (primary, sm)
```

## HTML

```html
<div class="card card--product">
  <img class="card__image" src="pen.jpg" alt="Uni-Ball Micro Deluxe" />
  <div class="card__body">
    <h4 class="card__name">Uni-Ball Micro Deluxe</h4>
    <p class="card__description">Escrita precisa, confortável e duradoura.</p>
    <div class="card__footer">
      <span class="card__price">R$ 12,90</span>
      <button class="btn btn--primary btn--sm">Comprar</button>
    </div>
  </div>
</div>
```

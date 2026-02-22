# Typography Usage Guide

## Font Families

- **Headings** — Montserrat 600/700 (`--font-family-heading`)
- **Body** — Inter 400/500/600 (`--font-family-body`)

## Applying the Type Scale

```css
/* Use utility classes in HTML */
<h1 class="text-h1">Uni-Ball Micro Deluxe</h1>
<p class="text-body-large">A caneta preferida dos profissionais criativos.</p>

/* Or apply variables directly in CSS */
.product-title {
  font-family: var(--font-family-heading);
  font-size:   var(--typography-h2-size);
  font-weight: var(--typography-h2-weight);
  line-height: var(--typography-h2-lh);
}
```

## Rules

✅ Títulos usam Montserrat, corpo usa Inter.
✅ Mínimo 16px para texto de leitura.
❌ Não crie tamanhos arbitrários como 13px, 15px, 22px.
❌ Não use font-weight não definido (ex: 300, 800) — apenas 400, 500, 600, 700.

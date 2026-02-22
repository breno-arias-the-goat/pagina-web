# Component Usage Guide

## Button

```jsx
// ✅ Correct: use the Button component, not raw HTML buttons
<Button variant="primary" size="md">Comprar Agora</Button>

// ✅ With loading state
<Button variant="primary" loading={isSubmitting}>Processando...</Button>

// ✅ With disabled state
<Button variant="primary" disabled>Indisponível</Button>

// ❌ Never use raw HTML button without classes
<button>Comprar</button>

// ❌ Never mix variants that cause conflict
<Button variant="primary" variant="secondary">...</Button>
```

## Card

```jsx
// Product card (image + title + price + CTA)
<Card variant="product" imageSrc="pen.jpg" title="Uni-Ball Micro Deluxe" price="R$ 12,90" />

// Testimonial card (quote + author)
<Card variant="testimonial" quote="Excelente produto!" name="Ana S." role="Designer" rating={5} />

// Feature card (icon + title + description)
<Card variant="feature" icon="✏️" title="Precisão" description="Ponta 0.5mm para traço uniforme" />
```

## Alert

```jsx
// ✅ Use semantic variants matching the message intent
<Alert variant="success">Pedido confirmado com sucesso!</Alert>
<Alert variant="error">Pagamento recusado. Verifique os dados do cartão.</Alert>
<Alert variant="warning">Estoque limitado — apenas 3 unidades restantes.</Alert>
<Alert variant="info">Frete grátis para compras acima de R$ 50.</Alert>

// ❌ Never use red alert for informational content — use 'info' instead
<Alert variant="error">Esta promoção termina hoje.</Alert>
```

## Input / Form

```jsx
// ✅ Always associate label with input
<div className="form-group">
  <label htmlFor="email">E-mail</label>
  <input id="email" type="email" name="email" required aria-required="true" />
</div>

// ✅ Error state with message
<div className="form-group form-group--error">
  <label htmlFor="card">Número do cartão</label>
  <input id="card" aria-invalid="true" aria-errormessage="card-error" />
  <span id="card-error" className="form-error">Número inválido</span>
</div>
```

## Badge

```jsx
// Product tag
<Badge variant="gold">Bestseller</Badge>
<Badge variant="primary">Novo</Badge>

// Status
<Badge variant="success">Em estoque</Badge>
<Badge variant="error">Esgotado</Badge>
```

## Naming Convention Reminders

| Type | Convention | Example |
|---|---|---|
| React Components | PascalCase | `Button.jsx`, `ProductCard.jsx` |
| CSS Classes | BEM kebab-case | `.btn--primary`, `.card__title` |
| JSON tokens | camelCase | `--color-accent-gold` |
| MD docs | UPPERCASE | `README.md`, `UI-UX-GUIDE.md` |
| Folders | kebab-case | `hero-section/`, `product-showcase/` |

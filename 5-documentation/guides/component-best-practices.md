# Component Best Practices

## 1. Always use design tokens

```css
/* ✅ Correct */
.card { padding: var(--spacing-lg); border-radius: var(--radius-md); }

/* ❌ Never do this */
.card { padding: 24px; border-radius: 8px; }
```

## 2. BEM naming for CSS classes

```css
/* Block */
.card { }

/* Element */
.card__title { }
.card__image { }
.card__footer { }

/* Modifier */
.card--product { }
.card--testimonial { }
.card--featured { }
```

## 3. Accessibility first

```jsx
/* ✅ Buttons always have accessible labels */
<button aria-label="Fechar modal">✕</button>

/* ✅ Images always have alt text */
<img src="pen.jpg" alt="Uni-Ball Micro Deluxe — vista lateral" />

/* ✅ Loading states communicated to screen readers */
<button aria-busy={isLoading} disabled={isLoading}>
  {isLoading ? 'Carregando...' : 'Comprar'}
</button>
```

## 4. Avoid inline styles

```jsx
/* ❌ Avoid */
<div style={{ color: '#D4AF37', fontSize: '24px' }}>Premium</div>

/* ✅ Use CSS variables and classes */
<div className="text-h3 text-gold">Premium</div>
```

## 5. Mobile-first

Write CSS for mobile first, then add desktop overrides:
```css
.grid { grid-template-columns: 1fr; gap: var(--spacing-md); }

@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); gap: var(--spacing-lg); }
}
```

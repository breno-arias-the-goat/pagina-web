# Checkout

Order summary and payment form pattern for the purchase flow.

## Purpose

Final conversion step. Must be clean, trust-building, and friction-free. Every element should reduce doubt and encourage completion.

## Layout

```
checkout
├── .checkout__progress     (step indicator: 1. Dados → 2. Pagamento → 3. Confirmação)
├── .checkout__main (2-col grid on desktop)
│   ├── .checkout__form
│   │   ├── Personal info section (name, email, phone)
│   │   ├── Shipping address section
│   │   └── Payment section (card/pix/boleto)
│   └── .checkout__summary
│       ├── Product card (compact)
│       ├── Price breakdown (subtotal, shipping, total)
│       ├── Trust badges (secure payment icons)
│       └── Button (primary, fullWidth, "Finalizar Compra")
```

## Trust Elements
- SSL badge
- "Compra 100% segura" copy
- Money-back guarantee text

## Responsive
- **Desktop**: 2-column (form + summary)
- **Mobile**: 1-column (form on top, summary collapsible below)

## Related Components
- Input, Select, Checkbox (from Forms)
- Button (primary fullWidth)
- Alert (for payment errors)
- Badge ("Seguro", "Garantia")

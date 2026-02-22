# Primary Button

The default, highest-priority action button.

## Specs

| Property | Value |
|---|---|
| Background | `--color-primary-black` (#000000) |
| Text | `--color-secondary-white` (#FFFFFF) |
| Font | Inter 600, 16px |
| Padding | 12px 24px |
| Border Radius | 8px |
| Min Height | 44px |

## States

| State | Background | Shadow |
|---|---|---|
| Default | `#000000` | none |
| Hover | `#1A1A1A` | `--shadow-md` |
| Active | `#000000` | `--shadow-sm` |
| Focus | `#000000` | 2px gold outline |
| Disabled | `#E0E0E0`, text `#9E9E9E` | none |

## HTML

```html
<button class="btn btn--primary">Comprar Agora</button>
```

## React

```jsx
<Button variant="primary">Comprar Agora</Button>
```

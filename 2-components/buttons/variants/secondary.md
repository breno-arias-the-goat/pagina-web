# Secondary Button

Alternative button for less prominent actions.

## Specs

| Property | Value |
|---|---|
| Background | `--color-secondary-off-white` (#F9F9F9) |
| Text | `--color-primary-black` (#000000) |
| Border | 1px solid `--color-border-light` |
| Font | Inter 600, 16px |
| Padding | 12px 24px |
| Border Radius | 8px |

## States

| State | Background | Border |
|---|---|---|
| Default | `#F9F9F9` | `#E0E0E0` |
| Hover | `#F4F4F4` | `#BDBDBD` |
| Active | `#E0E0E0` | `#9E9E9E` |
| Focus | `#F9F9F9` | 2px black outline |
| Disabled | `#E0E0E0`, text `#9E9E9E` | none |

## HTML

```html
<button class="btn btn--secondary">Saiba Mais</button>
```

## React

```jsx
<Button variant="secondary">Saiba Mais</Button>
```

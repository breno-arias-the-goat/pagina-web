# Forms

Input, textarea, select, checkbox, radio, and form composition components.

## Files

| File | Purpose |
|---|---|
| `form.md` | Usage documentation |
| `input.jsx` | Text input component |
| `input.css` | Shared form styles |
| `form.stories.jsx` | Storybook stories |

## Field States

| State | Border | Shadow |
|---|---|---|
| Default | `--color-border-light` | none |
| Focus | `--color-primary-black` | `--shadow-inset` |
| Error | `--color-semantic-error` | red inset shadow |
| Disabled | `--color-disabled` | none |
| Valid | `--color-semantic-success` | none |

## Accessibility
- All inputs must have an associated `<label>`
- Error messages use `aria-errormessage`
- Required fields use `aria-required="true"`
- Minimum touch target: 44x44px

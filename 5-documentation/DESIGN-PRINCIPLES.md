# Design Principles — Uni-Ball Design System

## 1. Clarity

> "Clarity is the most important quality in a visual design system." — Apple HIG

Every element in the UI communicates a single thing as clearly as possible. We achieve clarity by:
- Removing decorative elements that carry no information
- Using consistent type hierarchy
- Restricting the color palette to purposeful roles
- Keeping layouts calm and scannable

## 2. Systematic Consistency

> "Design components are to products what design tokens are to systems." — IBM Carbon

Every visual property — color, spacing, type, shadow — is derived from a token. There are no magic numbers. If a value doesn't have a token, add one.

**Rules:**
- Never hardcode hex values in component CSS — use CSS custom properties.
- Never use pixel values outside the spacing scale.
- New components must use existing tokens before creating new ones.

## 3. Merchant-Friendly (Polaris Influence)

Users should feel guided, not overwhelmed. This system communicates:
- **Confidence** — primary actions are always clear.
- **Safety** — destructive actions are clearly labeled and confirmed.
- **Feedback** — every interaction gets a response (hover, active, loading, error states).

## 4. Accessibility First

Accessibility is not a feature — it is a baseline requirement.

| Requirement | Standard |
|-------------|----------|
| Color contrast | WCAG 2.1 AA (4.5:1 body, 3:1 large) |
| Keyboard navigation | All interactive elements |
| Touch targets | Minimum 44×44px (Apple HIG) |
| Screen readers | ARIA labels on all icons and ambiguous controls |
| Reduced motion | `prefers-reduced-motion` respected everywhere |

## 5. Deference

The UI defers to the content. Backgrounds are subtle; surfaces stay clean. Shadows and overlays are used sparingly to communicate depth, not decoration.

## 6. Depth

Physical metaphors (shadows, layers) help users understand hierarchy. Use the elevation system intentionally:
- Page bg → Surface → Raised surface → Floating element → Overlay

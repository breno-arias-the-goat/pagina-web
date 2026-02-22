# CHANGELOG

All notable changes to the Uni-Ball Design System are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/).
Versions follow [Semantic Versioning](https://semver.org/).

---

## [1.0.0] — 2026-02-22

### Added — 1-foundations

- `colors/colors.json` — Full color spec with hex, rgb, hsl, cssVar, contrast ratios
- `colors/colors.css` — All CSS custom properties for the color system
- `typography/typography.json` — Type scale spec (H1–Caption, Button)
- `typography/typography.css` — CSS custom properties + utility classes
- `spacing/spacing.json` — xs/sm/md/lg/xl/2xl/3xl/4xl spacing scale
- `spacing/spacing.css` — Spacing custom properties + utility classes
- `shadows/shadows.json` — xs–xl shadow scale + gold and inset variants
- `shadows/shadows.css` — Shadow custom properties + utility classes
- `transitions/transitions.json` — fast/base/slow durations + easing curves
- `transitions/transitions.css` — Transition properties + prefers-reduced-motion support
- `animations/animations.json` — fadeIn, slideUp, scaleIn, pulse, shimmer, spin keyframes
- `animations/animations.css` — Keyframes, CSS vars, utility classes, reduced-motion support
- `icons/icons-manifest.json` — Icon library manifest

### Added — 2-components

- `buttons/variants/primary.md` — Primary button complete spec
- `buttons/variants/secondary.md` — Secondary button complete spec
- `buttons/variants/tertiary.md` — Ghost/tertiary button complete spec
- `cards/variants/product-card.md` — Product card variant spec
- `cards/variants/testimonial-card.md` — Testimonial card variant spec
- `cards/variants/feature-card.md` — Feature card variant spec
- README.md for all component folders (buttons, cards, forms, navigation, modals, alerts, badges)

### Added — 3-patterns

- `product-showcase/product-showcase.md` — Product showcase pattern
- `testimonials/testimonials.md` — Testimonials grid/carousel pattern
- `faq/faq.md` — FAQ accordion pattern
- `checkout/checkout.md` — Checkout form pattern

### Added — 4-assets

- `README.md` — Assets structure and guidelines
- `fonts/fonts-manifest.json` — Montserrat + Inter font spec

### Added — 5-documentation

- `UI-UX-GUIDE.md` — Visual hierarchy, component states, accessibility rules
- `COMPONENT-USAGE.md` — Correct/incorrect usage patterns
- `CHANGELOG.md` — This file
- `guides/` folder with 7 usage guides

### Added — 6-design-files

- `README.md` — Design files structure and Figma guidelines

### Added — 8-tokens

- `transition-tokens.json` — Transition duration and easing tokens
- `README.md` — Tokens overview

### Added — Root

- `README.md` — Project overview
- `package.json` — Package metadata
- `CHANGELOG.md` — This file
- `.gitignore` — Standard gitignore

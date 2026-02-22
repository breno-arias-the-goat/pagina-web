# 4 — Assets

Static assets for the Uni-Ball Micro Deluxe Design System.

## Folder Structure

```
4-assets/
├── images/
│   ├── product/       — Product photos (pen-hero.jpg, pen-detail-*.jpg)
│   ├── illustrations/ — Vector illustrations (feature-*.svg)
│   └── backgrounds/   — Section backgrounds (hero-bg.jpg, etc.)
├── videos/            — Product demo and hero animation videos
├── fonts/             — Self-hosted font files (Montserrat, Inter WOFF2)
└── logos/             — Uni-ball logo variants (SVG + PNG)
```

## Guidelines

### Images
- Product images: minimum 1200×900px, JPG, <300KB
- Illustrations: SVG preferred, export as PNG @2x as fallback
- Backgrounds: optimize with TinyPNG before committing

### Videos
- Format: MP4 (H.264 + AAC)
- Hero animation: max 5s, muted, loop
- Always provide a WebP/JPG poster image

### Fonts
- Use WOFF2 format only for web
- Load via Google Fonts CDN (see typography.css) or self-host from `fonts/`

### Logos
- SVG is the source of truth — never use rasterized logos for web
- `logo-full.svg` — stacked or horizontal mark with logotype
- `logo-icon.svg` — icon-only mark for favicons and small spaces

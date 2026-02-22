import React from 'react';
import './hero-section.css';

/**
 * HeroSection — Uni-Ball Design System Pattern
 *
 * @param {string} headline   - Main headline text
 * @param {string} subheadline - Supporting copy
 * @param {node}   actions    - CTA buttons / links
 * @param {node}   media      - Right-side media slot (image, video, illustration)
 * @param {string} theme      - 'light' | 'dark' | 'accent'
 */
const HeroSection = ({
    headline = 'Write Your Story',
    subheadline = 'Premium pens engineered for those who think in ink.',
    actions,
    media,
    theme = 'light',
}) => (
    <section className={`hero hero--${theme}`} aria-label="Hero section">
        <div className="hero__inner">
            <div className="hero__content">
                <h1 className="hero__headline">{headline}</h1>
                {subheadline && <p className="hero__sub">{subheadline}</p>}
                {actions && <div className="hero__actions">{actions}</div>}
            </div>
            {media && <div className="hero__media">{media}</div>}
        </div>
    </section>
);

export default HeroSection;

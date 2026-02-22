import React from 'react';
import './feature-grid.css';

/**
 * FeatureGrid — Uni-Ball Design System Pattern
 *
 * @param {string} title     - Section heading
 * @param {string} subtitle  - Optional supporting text
 * @param {Array}  features  - Array of { icon, title, description }
 * @param {number} columns   - Grid columns: 2 | 3 | 4
 */
const FeatureGrid = ({
    title,
    subtitle,
    features = [],
    columns = 3,
}) => (
    <section className="feature-grid" aria-label="Features">
        {(title || subtitle) && (
            <div className="feature-grid__header">
                {title && <h2 className="feature-grid__title">{title}</h2>}
                {subtitle && <p className="feature-grid__subtitle">{subtitle}</p>}
            </div>
        )}
        <div className={`feature-grid__items feature-grid__items--${columns}`}>
            {features.map((f, i) => (
                <div key={i} className="feature-grid__item">
                    {f.icon && <div className="feature-grid__icon" aria-hidden="true">{f.icon}</div>}
                    <h3 className="feature-grid__item-title">{f.title}</h3>
                    <p className="feature-grid__item-desc">{f.description}</p>
                </div>
            ))}
        </div>
    </section>
);

export default FeatureGrid;

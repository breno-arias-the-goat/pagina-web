import React from 'react';
import './testimonials.css';

/**
 * Testimonials — Uni-Ball Design System Pattern
 *
 * @param {string} title    - Section heading
 * @param {Array}  items    - Array of { quote, name, role, avatar }
 */
const Testimonials = ({ title = 'What people are saying', items = [] }) => (
    <section className="testimonials" aria-label="Testimonials">
        <div className="testimonials__inner">
            {title && <h2 className="testimonials__title">{title}</h2>}
            <div className="testimonials__grid">
                {items.map((t, i) => (
                    <figure key={i} className="testimonial-card">
                        <blockquote className="testimonial-card__quote">"{t.quote}"</blockquote>
                        <figcaption className="testimonial-card__author">
                            {t.avatar && <img src={t.avatar} alt={t.name} className="testimonial-card__avatar" />}
                            <div>
                                <strong className="testimonial-card__name">{t.name}</strong>
                                {t.role && <span className="testimonial-card__role">{t.role}</span>}
                            </div>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </div>
    </section>
);

export default Testimonials;

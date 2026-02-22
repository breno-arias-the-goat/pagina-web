import React, { useState } from 'react';
import './faq.css';

/**
 * FAQ — Uni-Ball Design System Pattern
 *
 * @param {string} title - Section heading
 * @param {Array}  items - Array of { question, answer }
 */
const FAQ = ({ title = 'Frequently Asked Questions', items = [] }) => {
    const [open, setOpen] = useState(null);
    return (
        <section className="faq" aria-label="FAQ">
            <div className="faq__inner">
                {title && <h2 className="faq__title">{title}</h2>}
                <div className="faq__list">
                    {items.map((item, i) => {
                        const isOpen = open === i;
                        return (
                            <div key={i} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
                                <button
                                    className="faq__question"
                                    onClick={() => setOpen(isOpen ? null : i)}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${i}`}
                                >
                                    <span>{item.question}</span>
                                    <svg className="faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                        <polyline points={isOpen ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
                                    </svg>
                                </button>
                                <div
                                    id={`faq-answer-${i}`}
                                    className="faq__answer"
                                    hidden={!isOpen}
                                >
                                    <p>{item.answer}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;

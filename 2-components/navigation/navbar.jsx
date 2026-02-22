import React from 'react';

/**
 * Navbar — Uni-Ball Design System
 *
 * @param {node} brand   - Brand logo / wordmark slot
 * @param {node} nav     - Primary navigation links
 * @param {node} actions - Right-side action buttons (cart, search, etc.)
 * @param {boolean} transparent - Starts transparent, gains background on scroll
 */
const Navbar = ({ brand, nav, actions, transparent = false, className = '' }) => {
    const [scrolled, setScrolled] = React.useState(false);
    React.useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 8);
        window.addEventListener('scroll', handler, { passive: true });
        return () => window.removeEventListener('scroll', handler);
    }, []);

    return (
        <header
            className={[
                'navbar',
                scrolled ? 'navbar--scrolled' : '',
                transparent && !scrolled ? 'navbar--transparent' : '',
                className,
            ].filter(Boolean).join(' ')}
        >
            <div className="navbar__inner">
                {brand && <div className="navbar__brand">{brand}</div>}
                {nav && <nav className="navbar__nav" aria-label="Main navigation">{nav}</nav>}
                {actions && <div className="navbar__actions">{actions}</div>}
            </div>
        </header>
    );
};

export const NavItem = ({ href = '#', active = false, children, ...props }) => (
    <a
        href={href}
        className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
        aria-current={active ? 'page' : undefined}
        {...props}
    >
        {children}
    </a>
);

export const Tabs = ({ tabs = [], activeTab, onChange, variant = 'underline' }) => (
    <div className={`tabs tabs--${variant}`} role="tablist">
        {tabs.map((tab) => (
            <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
                className={`tabs__tab ${activeTab === tab.id ? 'tabs__tab--active' : ''}`}
                onClick={() => onChange && onChange(tab.id)}
            >
                {tab.label}
            </button>
        ))}
    </div>
);

export const Breadcrumb = ({ items = [] }) => (
    <nav aria-label="Breadcrumb" className="breadcrumb">
        <ol className="breadcrumb__list">
            {items.map((item, i) => (
                <li key={i} className="breadcrumb__item">
                    {item.href && i < items.length - 1 ? (
                        <a href={item.href} className="breadcrumb__link">{item.label}</a>
                    ) : (
                        <span aria-current="page">{item.label}</span>
                    )}
                </li>
            ))}
        </ol>
    </nav>
);

export default Navbar;

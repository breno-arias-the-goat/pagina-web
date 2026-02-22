import React from 'react';
import './badge.css';

/**
 * Badge — Uni-Ball Design System
 *
 * @param {string}  variant - 'default' | 'info' | 'success' | 'warning' | 'danger' | 'purple' | 'teal'
 * @param {string}  size    - 'sm' | 'md' | 'lg'
 * @param {boolean} dot     - Shows a dot instead of text (status indicator)
 * @param {boolean} solid   - Uses solid background instead of subtle tint
 * @param {boolean} count   - Renders with count pill styling
 * @param {node}    children
 */
const Badge = ({
    variant = 'default',
    size = 'md',
    dot = false,
    solid = false,
    count = false,
    children,
    className = '',
    ...props
}) => {
    const classes = [
        'badge',
        `badge--${variant}`,
        size !== 'md' ? `badge--${size}` : '',
        dot ? 'badge--dot' : '',
        solid ? 'badge--solid' : '',
        count ? 'badge--count' : '',
        className,
    ].filter(Boolean).join(' ');

    if (dot) {
        return (
            <span className={classes} aria-label={`Status: ${variant}`} {...props}>
                <span className="badge__dot-indicator" />
                {children && <span>{children}</span>}
            </span>
        );
    }

    return <span className={classes} {...props}>{children}</span>;
};

export default Badge;

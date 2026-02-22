import React from 'react';
import './card.css';

/**
 * Card — Uni-Ball Design System
 *
 * @param {string}   variant   - 'default' | 'elevated' | 'outlined' | 'filled' | 'interactive'
 * @param {boolean}  horizontal - Stacks media and content side by side
 * @param {function} onClick   - Makes card clickable (adds interactive styles if given)
 * @param {node}     children  - Card content
 */
const Card = ({
    variant = 'default',
    horizontal = false,
    onClick,
    children,
    className = '',
    ...props
}) => {
    const isInteractive = variant === 'interactive' || !!onClick;
    const classes = [
        'card',
        `card--${variant}`,
        horizontal ? 'card--horizontal' : '',
        isInteractive ? 'card--interactive' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    if (onClick) {
        return (
            <div
                className={classes}
                onClick={onClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onClick(e)}
                {...props}
            >
                {children}
            </div>
        );
    }

    return (
        <div className={classes} {...props}>
            {children}
        </div>
    );
};

export const CardMedia = ({ src, alt = '', children }) =>
    src ? (
        <div className="card__media">
            <img src={src} alt={alt} />
        </div>
    ) : (
        <div className="card__media">{children}</div>
    );

export const CardHeader = ({ children }) => <div className="card__header">{children}</div>;
export const CardBody = ({ children }) => <div className="card__body">{children}</div>;
export const CardFooter = ({ children }) => <div className="card__footer">{children}</div>;
export const CardTitle = ({ children }) => <h3 className="card__title">{children}</h3>;
export const CardSubtitle = ({ children }) => <p className="card__subtitle">{children}</p>;

export default Card;

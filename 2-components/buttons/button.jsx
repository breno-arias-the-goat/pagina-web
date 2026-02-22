import React from 'react';
import './button.css';

/**
 * Button — Uni-Ball Design System
 *
 * @param {string}  variant  - 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'link'
 * @param {string}  size     - 'sm' | 'md' | 'lg'
 * @param {boolean} loading  - Shows a loading spinner
 * @param {boolean} disabled - Disables the button
 * @param {boolean} fullWidth - Stretches button to full container width
 * @param {string}  type     - 'button' | 'submit' | 'reset'
 * @param {function} onClick - Click handler
 * @param {node}    children - Button content
 */
const Button = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
  children,
  className = '',
  ...props
}) => {
  const classes = [
    'btn',
    `btn--${variant}`,
    size !== 'md' ? `btn--${size}` : '',
    fullWidth ? 'btn--full' : '',
    loading ? 'btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

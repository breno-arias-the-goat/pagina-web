import React from 'react';
import './modal.css';

/**
 * Modal — Uni-Ball Design System
 *
 * @param {boolean}  open     - Controls visibility
 * @param {function} onClose  - Called on backdrop click or Escape key
 * @param {string}   size     - 'sm' | 'md' | 'lg' | 'xl' | 'full'
 * @param {string}   title    - Modal heading
 * @param {node}     children - Modal body
 * @param {node}     footer   - Modal footer actions
 */
const Modal = ({
    open = false,
    onClose,
    size = 'md',
    title,
    children,
    footer,
    className = '',
}) => {
    React.useEffect(() => {
        const handler = (e) => { if (open && e.key === 'Escape') onClose?.(); };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="modal-backdrop"
            onClick={(e) => e.target === e.currentTarget && onClose?.()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? 'modal-title' : undefined}
        >
            <div className={`modal modal--${size} ${className}`}>
                {(title || onClose) && (
                    <div className="modal__header">
                        {title && <h2 id="modal-title" className="modal__title">{title}</h2>}
                        {onClose && (
                            <button className="modal__close" onClick={onClose} aria-label="Close modal">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        )}
                    </div>
                )}
                <div className="modal__body">{children}</div>
                {footer && <div className="modal__footer">{footer}</div>}
            </div>
        </div>
    );
};

export default Modal;

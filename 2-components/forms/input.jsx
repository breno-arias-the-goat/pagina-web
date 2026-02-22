import React, { useState } from 'react';
import './input.css';

/**
 * Input — Uni-Ball Design System
 * @param {string}  type     - 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url'
 * @param {string}  label    - Field label
 * @param {string}  helperText - Hint beneath the input
 * @param {string}  error    - Error message (also sets error state)
 * @param {boolean} disabled
 * @param {boolean} required
 * @param {string}  prefix   - Text/icon before input value
 * @param {string}  suffix   - Text/icon after input value
 */
const Input = ({
    type = 'text',
    label,
    helperText,
    error,
    disabled = false,
    required = false,
    prefix,
    suffix,
    id,
    className = '',
    ...props
}) => {
    const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;
    const hasError = Boolean(error);

    return (
        <div className={`form-field ${hasError ? 'form-field--error' : ''} ${className}`}>
            {label && (
                <label className="form-label" htmlFor={inputId}>
                    {label}
                    {required && <span className="form-label__required" aria-hidden="true">*</span>}
                </label>
            )}
            <div className={`input-wrapper ${prefix ? 'input-wrapper--prefix' : ''} ${suffix ? 'input-wrapper--suffix' : ''}`}>
                {prefix && <span className="input-addon input-addon--prefix">{prefix}</span>}
                <input
                    id={inputId}
                    type={type}
                    disabled={disabled}
                    required={required}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
                    className="input"
                    {...props}
                />
                {suffix && <span className="input-addon input-addon--suffix">{suffix}</span>}
            </div>
            {error && <p id={`${inputId}-error`} className="form-helper form-helper--error" role="alert">{error}</p>}
            {helperText && !error && <p id={`${inputId}-helper`} className="form-helper">{helperText}</p>}
        </div>
    );
};

export const Textarea = ({ label, helperText, error, rows = 4, required, id, className = '', ...props }) => {
    const inputId = id || `textarea-${Math.random().toString(36).slice(2, 9)}`;
    const hasError = Boolean(error);
    return (
        <div className={`form-field ${hasError ? 'form-field--error' : ''} ${className}`}>
            {label && (
                <label className="form-label" htmlFor={inputId}>
                    {label}{required && <span className="form-label__required" aria-hidden>*</span>}
                </label>
            )}
            <textarea id={inputId} rows={rows} className="input textarea" aria-invalid={hasError} {...props} />
            {error && <p className="form-helper form-helper--error" role="alert">{error}</p>}
            {helperText && !error && <p className="form-helper">{helperText}</p>}
        </div>
    );
};

export const Select = ({ label, helperText, error, options = [], required, id, className = '', ...props }) => {
    const inputId = id || `select-${Math.random().toString(36).slice(2, 9)}`;
    const hasError = Boolean(error);
    return (
        <div className={`form-field ${hasError ? 'form-field--error' : ''} ${className}`}>
            {label && (
                <label className="form-label" htmlFor={inputId}>
                    {label}{required && <span className="form-label__required" aria-hidden>*</span>}
                </label>
            )}
            <select id={inputId} className="input select" aria-invalid={hasError} {...props}>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            {error && <p className="form-helper form-helper--error" role="alert">{error}</p>}
            {helperText && !error && <p className="form-helper">{helperText}</p>}
        </div>
    );
};

export const Checkbox = ({ label, helperText, error, id, className = '', ...props }) => {
    const inputId = id || `checkbox-${Math.random().toString(36).slice(2, 9)}`;
    return (
        <div className={`form-check ${className}`}>
            <input id={inputId} type="checkbox" className="form-check__input" {...props} />
            <label htmlFor={inputId} className="form-check__label">{label}</label>
            {helperText && <p className="form-helper">{helperText}</p>}
            {error && <p className="form-helper form-helper--error" role="alert">{error}</p>}
        </div>
    );
};

export const Radio = ({ label, id, className = '', ...props }) => {
    const inputId = id || `radio-${Math.random().toString(36).slice(2, 9)}`;
    return (
        <div className={`form-check ${className}`}>
            <input id={inputId} type="radio" className="form-check__input form-check__input--radio" {...props} />
            <label htmlFor={inputId} className="form-check__label">{label}</label>
        </div>
    );
};

export default Input;

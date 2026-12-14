import React, { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  helperText?: string;
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      options,
      error,
      helperText,
      placeholder,
      id,
      className = '',
      disabled,
      onChange,
      value,
      defaultValue,
      ...props
    },
    ref
  ) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const innerRef = useRef<HTMLSelectElement | null>(null);

    const [selectedValue, setSelectedValue] = useState<string>(() => {
      if (value !== undefined) return String(value);
      if (defaultValue !== undefined) return String(defaultValue);
      if (placeholder) return '';
      return options[0]?.value ?? '';
    });

    const setMergedRef = useCallback(
      (node: HTMLSelectElement | null) => {
        innerRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    // Keep visual label synchronized with uncontrolled/react-hook-form ref mutations (e.g. setValue/reset)
    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(String(value));
        return;
      }
      const domVal = innerRef.current?.value;
      if (domVal !== undefined && domVal !== selectedValue) {
        setSelectedValue(domVal);
      }
    });

    const currentValue = value !== undefined ? String(value) : selectedValue;
    const matchedOption = options.find((opt) => opt.value === currentValue);
    const displayLabel = matchedOption?.label ?? placeholder ?? options[0]?.label ?? '';
    const isPlaceholder = !matchedOption && Boolean(placeholder);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      setSelectedValue(e.target.value);
      onChange?.(e);
    };

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-xs font-sans tracking-[-0.005em] text-secondary font-semibold"
          >
            {label}
            {props.required && (
              <span className="text-accent ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}
        <div className="relative">
          <select
            ref={setMergedRef}
            id={selectId}
            disabled={disabled}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={
              error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined
            }
            className="peer absolute inset-0 z-10 h-full w-full opacity-0 cursor-pointer disabled:cursor-not-allowed bg-surface text-primary"
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <div
            aria-hidden="true"
            className={`w-full bg-surface border rounded-xl pl-4 pr-10 py-3 text-sm transition-colors duration-200 flex items-center min-h-[46px] select-none ${
              isPlaceholder ? 'text-muted/60' : 'text-primary'
            } ${
              error
                ? 'border-red-500 peer-focus-visible:ring-2 peer-focus-visible:ring-red-500'
                : 'border-border peer-hover:border-primary/40 peer-focus-visible:ring-2 peer-focus-visible:ring-ember peer-focus-visible:border-transparent'
            } peer-disabled:opacity-40 ${className}`}
          >
            <span className="truncate">{displayLabel}</span>
          </div>

          <ChevronDown
            size={16}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"
            aria-hidden="true"
          />
        </div>
        {error && (
          <p id={`${selectId}-error`} className="text-xs text-red-500 font-medium">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={`${selectId}-helper`} className="text-xs text-muted">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
export default Select;

import React from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'ember';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  href?: string;
  external?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  // Apple pills: flat fills, no shadows, instant press feedback (scale on :active, 100ms)
  primary:
    'bg-primary text-background hover:bg-accent-hover border border-transparent',
  secondary:
    'bg-surface hover:bg-surface-hover text-primary border border-transparent',
  outline:
    'bg-transparent text-primary border border-primary hover:bg-primary hover:text-background',
  ghost:
    'bg-transparent text-link hover:underline underline-offset-2 border border-transparent',
  ember:
    'bg-ember hover:bg-ember-hover text-white border border-transparent',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'text-[12px] px-3.5 h-7 rounded-full gap-1.5',
  md: 'text-[14px] px-4 h-9 rounded-full gap-1.5',
  lg: 'text-[17px] px-6 min-h-[44px] py-2.5 rounded-full gap-2',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  to,
  href,
  external,
  leftIcon,
  rightIcon,
  isLoading,
  className = '',
  disabled,
  children,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-sans font-normal tracking-[-0.016em] transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97] active:duration-100 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none';
  const combinedClasses = `${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <>
      {isLoading && (
        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin mr-1.5" aria-hidden="true" />
      )}
      {!isLoading && leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0 transition-transform group-hover:translate-x-0.5">{rightIcon}</span>}
    </>
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={`group ${combinedClasses}`} onClick={props.onClick as any}>
        {content}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a
        href={href}
        className={`group ${combinedClasses}`}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={props.onClick as any}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={`group ${combinedClasses}`} disabled={disabled || isLoading} {...props}>
      {content}
    </button>
  );
};

export default Button;

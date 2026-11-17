import React from 'react';

export type BadgeVariant =
  | 'default'
  | 'outline'
  | 'ember'
  | 'live'
  | 'beta'
  | 'prototype'
  | 'client'
  | 'product'
  | 'opensource';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
  children: React.ReactNode;
}

// Apple-neutral: soft fills, no outlines; colour only where it carries status meaning
const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-surface text-secondary',
  outline: 'bg-transparent text-secondary ring-1 ring-inset ring-border',
  ember: 'bg-ember/10 text-primary',
  live: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  beta: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  prototype: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
  client: 'bg-surface text-primary',
  product: 'bg-primary text-background',
  opensource: 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-muted',
  outline: 'bg-secondary',
  ember: 'bg-ember',
  live: 'bg-emerald-500',
  beta: 'bg-amber-500',
  prototype: 'bg-blue-500',
  client: 'bg-primary',
  product: 'bg-background',
  opensource: 'bg-purple-500',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  dot = false,
  className = '',
  children,
  ...props
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold tracking-[-0.005em] px-2.5 py-0.5 rounded-full select-none transition-colors ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
          {variant === 'live' && (
            <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-60 animate-ping motion-reduce:hidden" />
          )}
          <span className={`relative h-1.5 w-1.5 rounded-full ${dotColors[variant]}`} />
        </span>
      )}
      <span>{children}</span>
    </span>
  );
};

export default Badge;

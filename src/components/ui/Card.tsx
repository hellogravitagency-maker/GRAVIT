import React from 'react';

export type CardVariant = 'default' | 'canvas' | 'space' | 'outline' | 'interactive';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

const variantStyles: Record<CardVariant, string> = {
  // Apple tiles: flat neutral fill, no border, no lift. Hover darkens a step; press compresses.
  default: 'bg-surface',
  canvas: 'bg-surface-raised border border-border-subtle',
  space: 'surface-space bg-[#161617]',
  outline: 'bg-transparent border border-border',
  interactive:
    'bg-surface hover:bg-surface-hover transition-[background-color,transform] duration-300 active:scale-[0.99]',
};

const paddingStyles = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-6 sm:p-8',
  lg: 'p-8 sm:p-10 md:p-12',
  xl: 'p-10 sm:p-12 md:p-16',
};

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  className = '',
  children,
  ...props
}) => {
  return (
    <div
      className={`rounded-[22px] sm:rounded-[28px] relative overflow-hidden transition-colors ${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

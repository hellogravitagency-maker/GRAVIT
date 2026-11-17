import React from 'react';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  serifWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  serifWord,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`max-w-3xl mb-12 md:mb-20 ${
        isCenter ? 'mx-auto text-center' : 'text-left'
      } ${className}`}
    >
      {eyebrow && (
        <p className="eyebrow mb-2 md:mb-3">
          {eyebrow}
        </p>
      )}

      <h2 className="display-section text-primary">
        {title}
        {serifWord && (
          <>
            {' '}
            <span className="text-secondary">
              {serifWord}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="text-lead mt-4 md:mt-5 text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;

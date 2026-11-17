import { ReactNode } from 'react';

// Shared opener for inner pages; the h1 gets the masked line reveal from PageTransition.
export default function PageIntro({ eyebrow, title, subtitle }: { eyebrow: string; title: ReactNode; subtitle?: ReactNode }) {
  return (
    <section className="pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 text-center">
      <p className="eyebrow mb-3 sm:mb-4 text-[17px] sm:text-[21px]">{eyebrow}</p>
      <h1 className="page-title display-hero text-primary max-w-4xl mx-auto">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lead mt-5 sm:mt-6 max-w-2xl mx-auto">{subtitle}</p>
      )}
    </section>
  );
}

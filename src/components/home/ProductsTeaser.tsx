import React from 'react';
import { Link } from 'react-router-dom';
import { WINDOWS_PRODUCTS } from '../../config/products';
import { Tilt } from '../ui/Interactive';

// Home band: GRAVIT's own apps. Two rows, no images — light enough for any phone.
export default function ProductsTeaser() {
  return (
    <section className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-[1024px]">
        <p className="eyebrow mb-2 text-[17px] sm:text-[21px]">From the studio</p>
        <h2 className="display-section text-primary max-w-2xl">
          We ship our own apps too. <span className="text-secondary">Coming soon to Windows.</span>
        </h2>
        <ul className="mt-8 sm:mt-10 grid gap-3 sm:grid-cols-2">
          {WINDOWS_PRODUCTS.map((p, i) => (
            <li key={p.slug} data-reveal style={{ '--i': i } as React.CSSProperties}>
              <Tilt className="h-full"><Link
                to={`/products/${p.slug}`}
                className="flex h-full flex-col rounded-[22px] bg-surface p-6 transition-[background-color,transform] duration-200 hover:bg-surface-hover active:scale-[0.99]"
              >
                <span className="text-[12px] font-semibold text-secondary">{p.status} · {p.platform}</span>
                <span className="mt-2 text-[24px] font-semibold tracking-[-0.022em] text-primary">{p.name}</span>
                <span className="mt-1 text-[17px] leading-[1.4] text-secondary">{p.tagline}</span>
                <span className="link-chevron mt-4 text-[15px]">Learn more</span>
              </Link></Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

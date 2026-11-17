import { Link } from 'react-router-dom';
import { INDUSTRY_PHOTOS } from '../../config/mockups';

// A slow, endless photo marquee of the industries our concept demos cover.
// Pauses on hover/touch; reduced-motion users get a plain swipe row.
export default function IndustryStrip() {
  const row = [...INDUSTRY_PHOTOS, ...INDUSTRY_PHOTOS];
  return (
    <section className="py-12 sm:py-16" aria-labelledby="industries">
      <div className="mx-auto max-w-[1180px] px-5 flex items-end justify-between gap-4">
        <h2 id="industries" data-reveal className="text-[24px] sm:text-[32px] font-semibold leading-tight tracking-[-0.024em] text-primary">
          Built for every industry. <span className="text-secondary">Tap one to try it.</span>
        </h2>
      </div>
      <div className="marquee swipe-fade mt-6 overflow-hidden">
        <ul className="marquee-track flex w-max gap-3 px-5">
          {row.map((p, k) => (
            <li key={k} aria-hidden={k >= INDUSTRY_PHOTOS.length || undefined} className="w-[150px] sm:w-[200px] shrink-0">
              <Link
                to={p.to}
                tabIndex={k >= INDUSTRY_PHOTOS.length ? -1 : undefined}
                className="tap group relative block overflow-hidden rounded-[20px]"
              >
                <img
                  src={p.img}
                  alt={k < INDUSTRY_PHOTOS.length ? `${p.label} concept demo` : ''}
                  width={400}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-10 text-[14px] font-semibold text-white">
                  {p.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

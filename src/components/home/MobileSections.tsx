import React from 'react';
import { Link } from 'react-router-dom';
import { clients, concepts } from '../../config/work';
import { SHOWCASE, shot } from '../../config/mockups';
import { PhoneFrame, SwipeRow, Tilt } from '../ui/Interactive';

// Phone-only home sections. Real proof first, classic device mockups with video inside.

const thumb = (image: string) => image.replace('.webp', '-400w.webp');
const sizes = (image: string) => {
  const base = image.replace('.webp', '');
  return `${base}-400w.webp 400w, ${base}-600w.webp 600w`;
};

/** Hero visual: one real, live client site. */
export function MobileHeroShot() {
  const c = clients[0];
  return (
    <figure className="mx-auto w-full max-w-[420px] px-5">
      <a href={c.link} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-[20px] bg-surface ring-1 ring-border-subtle active:scale-[0.99] transition-transform">
        <img
          src={c.image.replace('.webp', '-600w.webp')}
          srcSet={sizes(c.image)}
          sizes="(max-width: 440px) 90vw, 420px"
          alt={`${c.name} website, built by GRAVIT`}
          width={600}
          height={375}
          fetchPriority="high"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </a>
      <figcaption className="mt-3 flex items-center justify-between gap-3 text-[13px]">
        <span className="flex items-center gap-1.5 text-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          Live client site · <span className="text-primary font-semibold">{c.name}</span>
        </span>
        <a href={c.link} target="_blank" rel="noopener noreferrer" className="link-chevron text-[13px]">Visit</a>
      </figcaption>
    </figure>
  );
}

/** Work: real client sites as live phone mockups (video plays inside when available), then concept demos. */
export function MobileWork({ section = 'all' }: { section?: 'all' | 'clients' | 'concepts' }) {
  const live = SHOWCASE.filter((s) => s.kind === 'Live client site');
  const showClients = section !== 'concepts';
  const showConcepts = section !== 'clients';
  const padClass =
    section === 'clients' ? 'pt-14 pb-12' : section === 'concepts' ? 'py-12' : 'py-14';

  return (
    <section
      className={padClass}
      aria-labelledby={showClients ? 'm-work' : 'm-concepts'}
    >
      {showClients && (
        <>
          <div className="px-5" data-reveal>
            <p className="eyebrow mb-2">Our work</p>
            <h2 id="m-work" className="display-section text-primary">Client work</h2>
          </div>

          <SwipeRow
            className="mt-8"
            label="Live client websites"
            items={live}
            slideClass="w-[64%]"
            render={(s, i, active) => {
              const c = clients.find((x) => x.link === s.href);
              return (
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="block">
                  <Tilt className="mx-auto w-[86%]">
                    <PhoneFrame
                      src={shot(s.slug, 'phone')}
                      videoSrc={s.mobileVideo}
                      alt={`${s.name} website on a phone`}
                      live={active}
                      eager={i === 0}
                    />
                  </Tilt>
                  <span className="mt-4 block text-center text-[12px] font-semibold text-secondary">{c?.tag ?? s.kind}</span>
                  <span className="block text-center text-[19px] font-semibold tracking-[-0.018em] text-primary">{s.name}</span>
                  <span className="link-chevron mt-1 flex justify-center text-[14px]">Visit live site</span>
                </a>
              );
            }}
          />
        </>
      )}

      {showConcepts && (
        <>
          <div className={`${showClients ? 'mt-12' : ''} px-5 flex items-baseline justify-between gap-4`}>
            <div>
              {!showClients && <p className="eyebrow mb-1">Concept demos</p>}
              <h2
                id={!showClients ? 'm-concepts' : undefined}
                className="text-[22px] font-semibold tracking-[-0.02em] text-primary"
              >
                {showClients ? 'Concept demos' : 'Working demos for six industries'}
              </h2>
              {!showClients && (
                <p className="mt-1 text-[14px] text-secondary">
                  Open one and click around. They are our own builds, not client sites.
                </p>
              )}
            </div>
            <Link to="/work" className="link-chevron shrink-0 text-[14px]">See all</Link>
          </div>
          <SwipeRow
            className="mt-4"
            label="Concept demo websites"
            items={concepts}
            slideClass="w-[78%]"
            render={(p) => (
              <Tilt>
                <Link to={p.route} className="tap block overflow-hidden rounded-[20px] bg-surface">
                  <img
                    src={thumb(p.image)}
                    alt={`${p.brandName} concept website`}
                    width={400}
                    height={250}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="block p-4">
                    <span className="block text-[12px] font-semibold text-secondary">{p.categoryTag}</span>
                    <span className="block text-[17px] font-semibold tracking-[-0.016em] text-primary">{p.brandName}</span>
                    <span className="block text-[13px] text-secondary">{p.industry}</span>
                  </span>
                </Link>
              </Tilt>
            )}
          />
        </>
      )}
    </section>
  );
}

/** INEX Studio: one compact card. */
export function MobileInexCard() {
  return (
    <section className="px-3 sm:px-6 py-6 sm:py-12" aria-labelledby="m-inex" data-reveal>
      <Link
        to="/inex"
        className="tap surface-space lift-dark mx-auto grid max-w-[1180px] overflow-hidden rounded-[24px] sm:rounded-[32px] md:grid-cols-2 md:items-center"
      >
        <img
          src="/images/inex-studio.webp"
          alt="INEX Studio commercial production set"
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover md:aspect-auto md:h-full"
        />
        <span className="block p-6 sm:p-10 md:p-14">
          <span className="block text-[12px] sm:text-[14px] font-semibold text-secondary">Creative partner</span>
          <span id="m-inex" className="mt-1 block text-[24px] sm:text-[40px] font-semibold leading-tight tracking-[-0.026em] text-primary">INEX Studio</span>
          <span className="mt-2 block text-[15px] sm:text-[19px] leading-snug text-secondary max-w-md">
            Our production partner for product photography, lookbooks and brand films, shot for fast websites.
          </span>
          <span className="link-chevron mt-5 text-[15px] sm:text-[17px]">Visit INEX Studio</span>
        </span>
      </Link>
    </section>
  );
}

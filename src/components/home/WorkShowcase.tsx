import React from 'react';
import { Link } from 'react-router-dom';
import { clients, concepts } from '../../config/work';
import { CLIENT_SHOT, CONCEPT_SHOT, shot } from '../../config/mockups';
import { BrowserFrame, LaptopFrame, PhoneFrame } from '../ui/Interactive';

// Our work, Apple-calm: real clients first in the classic laptop + floating phone
// mockup composition with showcase videos playing live inside the device screens,
// then concept demos as a grid whose screen scrolls on hover.
export default function WorkShowcase({
  heading = true,
  section = 'all',
}: {
  heading?: boolean;
  section?: 'all' | 'clients' | 'concepts';
}) {
  const showClients = section !== 'concepts';
  const showConcepts = section !== 'clients';
  const paddingClass =
    section === 'clients'
      ? 'pt-20 sm:pt-28 pb-16 sm:pb-24'
      : section === 'concepts'
        ? 'py-16 sm:py-24'
        : 'py-20 sm:py-28';

  return (
    <section
      className={paddingClass}
      aria-labelledby={showClients && heading ? 'work-title' : !showClients ? 'concepts-title' : undefined}
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        {showClients && heading && (
          <div data-reveal className="max-w-3xl">
            <p className="eyebrow mb-2 text-[17px] sm:text-[21px]">Our work</p>
            <h2 id="work-title" className="display-section text-primary">Client work</h2>
          </div>
        )}

        {/* Clients — classic laptop + floating phone with videos playing inside */}
        {showClients && (
          <ol className={`${heading ? 'mt-12 sm:mt-16' : ''} flex flex-col gap-20 sm:gap-28`}>
            {clients.map((c, i) => {
              const s = CLIENT_SHOT[c.slug];
              const flip = i % 2 === 1;
              return (
                <li key={c.slug} data-reveal className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                  <div className={`relative md:col-span-7 ${flip ? 'md:order-2 slide-in-r' : 'slide-in-l'}`} data-reveal>
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${c.name} (opens the live site)`}
                      className="block pb-[8%]"
                    >
                      <LaptopFrame
                        src={shot(s, 'desktop')}
                        videoSrc={c.desktopVideo ?? c.video}
                        poster={c.poster}
                        hasAudio={c.hasAudio && !c.desktopVideo?.includes('desktop-loop')}
                        alt={`${c.name} website walkthrough on a laptop`}
                        className="w-[88%]"
                      />
                      <div className="absolute bottom-0 right-0 w-[24%]">
                        <PhoneFrame
                          src={shot(s, 'phone')}
                          videoSrc={c.mobileVideo}
                          alt={`${c.name} website on a phone`}
                        />
                      </div>
                    </a>
                  </div>
                  <div className={`md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
                    <p className="text-[13px] font-semibold text-secondary">
                      <span className="mr-1.5 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-emerald-500 align-middle" aria-hidden="true" />
                      Live client site · {c.tag}
                    </p>
                    <h3 className="mt-2 text-[32px] sm:text-[40px] font-semibold leading-[1.08] tracking-[-0.028em] text-primary">
                      {c.name}
                    </h3>
                    <p className="mt-3 text-[17px] sm:text-[19px] leading-[1.45] text-secondary">{c.result}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
                      {c.stack.map((t) => (
                        <li key={t} className="rounded-full bg-surface px-3 py-1 text-[13px] text-secondary ring-1 ring-border-subtle">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <a href={c.link} target="_blank" rel="noopener noreferrer" className="link-chevron">
                        Visit live site
                      </a>
                      <Link to={`/work/${c.slug}`} className="link-chevron">
                        Read the case study
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {/* Concept demos */}
        {showConcepts && (
          <div className={showClients ? 'mt-24 sm:mt-32' : ''}>
            <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-2 text-[17px] sm:text-[21px]">Concept demos</p>
                <h2 id={!showClients ? 'concepts-title' : undefined} className="text-[28px] sm:text-[36px] font-semibold leading-tight tracking-[-0.026em] text-primary">
                  Working demos for six industries
                </h2>
                <p className="mt-2 text-[17px] text-secondary">Open one and click around. They are our own builds, not client sites.</p>
              </div>
            </div>
            <ul className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {concepts.map((p, i) => (
                <li key={p.id} data-reveal style={{ '--i': i % 3 } as React.CSSProperties}>
                  <Link to={p.route} className="hover-scroll group block rounded-[16px] outline-offset-4">
                    <BrowserFrame
                      src={shot(CONCEPT_SHOT[p.route], 'desktop')}
                      alt={`${p.brandName} concept website`}
                      url={`gravit.agency${p.route}`}
                    />
                    <span className="mt-4 block text-[12px] font-semibold text-secondary">{p.categoryTag}</span>
                    <span className="block text-[19px] font-semibold tracking-[-0.018em] text-primary">{p.brandName}</span>
                    <span className="link-chevron mt-1 text-[15px]">Open the demo</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

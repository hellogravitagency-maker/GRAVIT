import { ReactNode, useEffect, useRef } from 'react';

const EASE = 'expo.out';
const DESKTOP_MOTION = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';

// Every route mounts inside this wrapper, so one GSAP layer covers the whole site.
// Phones (most Indian visitors, often on 4G) never download GSAP: content renders
// instantly and static. Desktop with motion allowed lazy-loads it after first paint.
export default function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia(DESKTOP_MOTION).matches) return;
    let cancelled = false;
    let revert = () => {};

    Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('gsap/SplitText')]).then(
      ([{ gsap }, { ScrollTrigger }, { SplitText }]) => {
        if (cancelled || !ref.current) return;
        gsap.registerPlugin(ScrollTrigger, SplitText);

        const ctx = gsap.context(() => {
          const q = gsap.utils.selector(ref);

          gsap.from(ref.current, { opacity: 0, duration: 0.6, ease: 'power2.out' });

          // Hero: whole lines fade and settle, then pin while the product stage grows
          const hero = q('.hero')[0];
          if (hero) {
            gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 }, delay: 0.05 })
              .from(q('.hero-eyebrow, .hero-line'), { opacity: 0, y: 18, filter: 'blur(14px)', stagger: 0.1, clearProps: 'filter' })
              .from(q('.hero-subtitle, .hero-ctas, .hero-stack'), { opacity: 0, y: 14, stagger: 0.07 }, '<0.25')
              .from(q('.hero-stage-inner'), { opacity: 0, y: 60, scale: 0.97, duration: 1.4, ease: EASE }, '<0.1');

            gsap.timeline({
              scrollTrigger: { trigger: hero, start: 'top top', end: '+=70%', scrub: true, pin: true },
            })
              .to(q('.hero-content'), { y: -120, opacity: 0, ease: 'none' }, 0)
              .fromTo(q('.hero-stage'), { scale: 0.84 }, { scale: 1, y: -140, ease: 'none' }, 0);
          }

          // Section headings: masked line-rise
          q('h1.page-title, h2.display-editorial, h2.font-heading').forEach((h) => {
            const owner = h.closest('[style*="opacity"]');
            if ((owner && owner !== ref.current) || h.querySelector('.text-gradient-accent')) return;
            SplitText.create(h, {
              type: 'lines', mask: 'lines', autoSplit: true,
              onSplit: (self) => gsap.from(self.lines, {
                yPercent: 105, duration: 1, ease: EASE, stagger: 0.07,
                scrollTrigger: { trigger: h, start: 'top 88%', once: true },
              }),
            });
          });

          // Groups whose children fade up one after another
          q('.gsap-stagger').forEach((el) => {
            gsap.from(el.children, {
              y: 16, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.06, clearProps: 'transform',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            });
          });

          // Images that settle from a slight zoom as they scroll through
          q('.gsap-parallax').forEach((img) => {
            gsap.fromTo(img, { scale: 1.08 }, {
              scale: 1, ease: 'none',
              scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
            });
          });

          // Panels that grow into place as they enter
          q('.gsap-zoom').forEach((el) => {
            gsap.fromTo(el, { scale: 0.95 }, {
              scale: 1, ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true },
            });
          });

          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        }, ref);

        revert = () => ctx.revert();
      }
    );

    return () => { cancelled = true; revert(); };
  }, []);

  return <div ref={ref} className="w-full h-full">{children}</div>;
}

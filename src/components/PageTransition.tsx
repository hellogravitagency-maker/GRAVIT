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

    const hasHeadingSplit = Boolean(
      ref.current?.querySelector('h1.page-title, h2.display-editorial, h2.font-heading')
    );

    Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      hasHeadingSplit ? import('gsap/SplitText') : Promise.resolve(null),
    ]).then(([{ gsap }, { ScrollTrigger }, splitMod]) => {
      if (cancelled || !ref.current) return;
      const SplitText = splitMod?.SplitText;
      gsap.registerPlugin(...(SplitText ? [ScrollTrigger, SplitText] : [ScrollTrigger]));

      const ctx = gsap.context(() => {
        const q = gsap.utils.selector(ref);

        // Hero: whole lines settle without expensive CSS blur filters, then pin while the stage grows
        const hero = q('.hero')[0];
        if (hero) {
          gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.85 }, delay: 0.04 })
            .from(q('.hero-eyebrow, .hero-line'), { opacity: 0, y: 16, stagger: 0.08 })
            .from(q('.hero-subtitle, .hero-ctas, .hero-stack'), { opacity: 0, y: 12, stagger: 0.06 }, '<0.2')
            .from(q('.hero-stage-inner'), { opacity: 0, y: 40, scale: 0.98, duration: 1.0, ease: EASE }, '<0.08');

          gsap.timeline({
            scrollTrigger: { trigger: hero, start: 'top top', end: '+=70%', scrub: true, pin: true },
          })
            .to(q('.hero-content'), { y: -120, opacity: 0, ease: 'none' }, 0)
            .fromTo(q('.hero-stage'), { scale: 0.84 }, { scale: 1, y: -140, ease: 'none' }, 0);
        }

        // Section headings: masked line-rise (loaded only when route contains heading targets)
        if (SplitText) {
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
        }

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

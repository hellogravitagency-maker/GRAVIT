import { useEffect } from 'react';

// One IntersectionObserver for the whole app: any element with [data-reveal]
// gets `.is-in` the first time it scrolls into view. Elements added later (route
// changes, lazy sections) are picked up by a MutationObserver. ~1 KB, no GSAP.
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    const inViewIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          e.target.setAttribute('data-inview', e.isIntersecting ? 'true' : 'false');
        }
      },
      { rootMargin: '120px 0px' }
    );

    const scan = (node: ParentNode) => {
      node.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
      node.querySelectorAll('.device-screen, .device-float').forEach((el) => inViewIo.observe(el));
    };

    scan(document);
    root.classList.add('reveal-ready');

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches('[data-reveal]:not(.is-in)')) io.observe(n);
          if (n.matches('.device-screen, .device-float')) inViewIo.observe(n);
          scan(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      inViewIo.disconnect();
      mo.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, []);
}

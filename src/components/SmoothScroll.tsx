import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<any>(null);
  const location = useLocation();
  const isNativeScrollRoute =
    location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/concepts/') ||
    location.pathname.startsWith('/inex');

  useEffect(() => {
    if (isNativeScrollRoute || typeof window === 'undefined') return;
    // Respect reduced motion and keep native scroll on touch/small viewports
    if (
      window.matchMedia('(max-width: 767px)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let cancelled = false;
    let cleanup = () => {};

    Promise.all([
      import('lenis'),
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 0.75,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 2,
      });

      lenisRef.current = lenis;

      // Connect Lenis to GSAP ScrollTrigger without redundant store allocations
      lenis.on('scroll', ScrollTrigger.update);

      const ticker = gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      cleanup = () => {
        lenis.destroy();
        if (lenisRef.current === lenis) lenisRef.current = null;
        gsap.ticker.remove(ticker);
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [isNativeScrollRoute]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [location.pathname]);

 return <>{children}</>;
}

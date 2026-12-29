import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { PHONE_DISPLAY, whatsappLink } from '../config/products';

// Original GRAVIT floating pill nav (restored). Products link kept from the redesign.
const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'Internships', href: '/internships' },
  { label: 'About', href: '/about' },
];

const WHATSAPP_URL = whatsappLink('Hi GRAVIT, I would like to discuss a project.');

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    if (href === '/internships') {
      return (
        location.pathname.startsWith('/internships') ||
        location.pathname.startsWith('/courses') ||
        location.pathname.startsWith('/verify')
      );
    }
    return location.pathname.startsWith(href);
  };

  // Close the menu on route change
  useEffect(() => { setMobileMenuOpen(false); }, [location.pathname]);

  // Lock body scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMobileMenuOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const delta = currentY - lastY;
          if (Math.abs(delta) > 8) {
            if (delta > 0 && currentY > 150) {
              if (!mobileMenuOpen) setIsVisible(false);
            } else if (delta < 0) {
              setIsVisible(true);
            }
            lastY = currentY;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenuOpen]);

  const closeAll = () => setMobileMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 md:left-8 md:right-8 lg:max-w-5xl lg:mx-auto rounded-full transition-all duration-500 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-20 pointer-events-none'
        } ${mobileMenuOpen ? 'z-[1002]' : 'z-[160]'}`}
        id="navbar"
        aria-label="Global"
      >
        {/* Inner Glass Surface */}
        <div className="relative z-10 w-full glass-nav !border rounded-full flex items-center justify-between pl-4 sm:pl-5 pr-2 py-2 border-border-subtle shadow-[0_10px_40px_-15px_rgba(0,0,0,0.25)]">
          {/* Left: Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 group relative min-h-[40px]"
            onClick={() => { closeAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <Logo className="w-5 h-5 sm:w-6 sm:h-6 text-primary transition-transform group-hover:scale-110" />
            <span className="text-primary font-semibold tracking-[-0.02em] text-[16px] sm:text-[17px] uppercase">GRAVIT®</span>
          </Link>

          {/* Center: Desktop Navigation (Absolute Centered) */}
          <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2 p-1 rounded-full bg-surface/50 border border-border-subtle/60 backdrop-blur-md">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex items-center gap-1.5 whitespace-nowrap px-3 xl:px-3.5 py-1.5 rounded-full text-[13px] tracking-tight transition-all duration-300 ${
                    active
                      ? 'text-primary bg-background shadow-xs font-medium'
                      : 'text-secondary hover:text-primary hover:bg-surface'
                  }`}
                >
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-ember" aria-hidden="true" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: CTA & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            <div className="flex items-center border-r border-black/10 dark:border-white/10 pr-1.5 sm:pr-2 md:pr-3">
              <AnimatedThemeToggler />
            </div>

            <Link
              to="/contact"
              onClick={closeAll}
              className="hidden md:flex items-center px-5 py-2.5 rounded-full bg-primary text-background text-[13px] font-medium hover:opacity-90 active:scale-[0.97] transition-all shadow-xs"
            >
              Start a Project
            </Link>

            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] relative p-[1px] rounded-full overflow-hidden group transition-transform active:scale-95 flex items-center justify-center cursor-pointer"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-dialog"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-white/5 opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-full h-full bg-background/50 backdrop-blur-md rounded-full border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] flex items-center justify-center text-primary">
                  {mobileMenuOpen ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="3" y1="12" x2="21" y2="12"></line>
                      <line x1="3" y1="6" x2="21" y2="6"></line>
                      <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- MOBILE MENU (FLOATING CARD) --- sits above the WhatsApp/Call bar (z 990) */}
      <div
        className={`fixed inset-0 z-[1000] lg:hidden bg-black/40 backdrop-blur-md transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeAll}
        aria-hidden="true"
      />

      <div
        id="mobile-nav-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
        aria-hidden={!mobileMenuOpen}
        className={`fixed top-[74px] sm:top-[88px] left-3 right-3 sm:left-4 sm:right-4 max-h-[calc(100svh-90px)] z-[1001] lg:hidden bg-background/95 backdrop-blur-2xl border border-border-subtle rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ease-out transform ${
          mobileMenuOpen ? 'visible opacity-100 translate-y-0 scale-100 pointer-events-auto' : 'invisible opacity-0 -translate-y-4 scale-95 pointer-events-none'
        }`}
      >
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5 flex flex-col gap-1 no-scrollbar">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                to={item.href}
                onClick={closeAll}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center justify-between py-3.5 px-3 rounded-2xl text-[16px] sm:text-[17px] font-medium tracking-tight transition-all active:scale-[0.99] ${
                  active
                    ? 'text-primary font-semibold bg-surface border border-border-subtle'
                    : 'text-secondary hover:text-primary hover:bg-surface/50'
                }`}
              >
                <span>{item.label}</span>
                {active ? (
                  <span className="w-2 h-2 rounded-full bg-ember" aria-hidden="true" />
                ) : (
                  <span className="text-muted text-xs" aria-hidden="true">→</span>
                )}
              </Link>
            );
          })}

          {/* Quick Direct WhatsApp Access for Mobile Clients */}
          <div className="mt-3 pt-3 border-t border-border-subtle">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAll}
              className="w-full flex items-center justify-between py-3 px-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-primary text-sm font-medium hover:bg-emerald-500/15 active:scale-[0.99] transition-all"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M12.031 2C6.511 2 2.016 6.494 2.016 12.014c0 1.763.459 3.483 1.332 5.001L2 22l5.127-1.344a9.988 9.988 0 004.904 1.272h.004c5.518 0 10.014-4.494 10.014-10.014 0-2.673-1.041-5.187-2.932-7.078A9.933 9.933 0 0012.031 2zm0 18.292c-1.503 0-2.975-.404-4.258-1.168l-.306-.182-3.165.83.844-3.084-.199-.317a8.232 8.232 0 01-1.265-4.357c0-4.57 3.719-8.289 8.289-8.289 2.214 0 4.296.862 5.861 2.428 1.565 1.566 2.427 3.648 2.427 5.862 0 4.571-3.719 8.29-8.288 8.29zm4.542-6.202c-.249-.125-1.472-.727-1.7-.81-.228-.083-.394-.125-.56.125-.166.249-.644.81-.789.976-.145.166-.29.187-.539.062-.249-.125-1.05-.387-2-1.234-.739-.659-1.238-1.473-1.383-1.722-.145-.249-.015-.383.109-.507.112-.112.249-.29.373-.435.125-.145.166-.249.249-.415.083-.166.042-.311-.021-.435-.062-.125-.56-1.349-.768-1.847-.202-.486-.407-.419-.56-.427l-.477-.008c-.166 0-.436.062-.664.311-.228.249-.871.851-.871 2.075 0 1.224.892 2.407 1.016 2.573.125.166 1.756 2.681 4.254 3.759.594.257 1.058.41 1.42.525.597.19 1.141.163 1.57.099.479-.071 1.472-.602 1.68-1.183.208-.581.208-1.079.145-1.183-.062-.104-.228-.166-.477-.291z" />
                  </svg>
                </span>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-semibold leading-tight">Chat on WhatsApp</span>
                  <span className="text-[11px] font-mono text-muted">{PHONE_DISPLAY}</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                <span>Instant</span>
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="p-4 sm:p-6 pt-2 pb-6 flex flex-col gap-3 shrink-0 bg-background/50 border-t border-border-subtle">
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              onClick={closeAll}
              className="flex-1 flex items-center justify-center py-3.5 bg-primary text-background text-[15px] font-medium rounded-2xl hover:opacity-90 active:scale-[0.98] transition-all min-h-[48px] shadow-sm"
            >
              Start a Project
            </Link>
            <div className="flex items-center justify-center p-3 border border-border-subtle rounded-2xl min-h-[48px] min-w-[48px]">
              <AnimatedThemeToggler />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-muted px-1">
            <span>STUDIO · BENGALURU, INDIA</span>
            <span className="text-ember">SLA &lt; 24H</span>
          </div>
        </div>
      </div>
    </>
  );
}

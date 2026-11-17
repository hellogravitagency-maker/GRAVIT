import { whatsappLink, PHONE_DISPLAY, WHATSAPP_NUMBER } from '../config/products';

// Phones only: most Indian clients reach out on WhatsApp or a call, not a form.
// Thumb-reach bar at the bottom, always visible, 48px targets, safe-area aware.
export default function MobileActionBar() {
  return (
    <>
      <nav
        aria-label="Quick contact"
        className="glass-nav !border-b-0 border-t border-border-subtle fixed inset-x-0 bottom-0 z-[990] md:hidden px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]"
      >
        <div className="mx-auto flex max-w-md gap-2">
          <a
            href={whatsappLink('Hi GRAVIT, I would like to discuss a project.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] text-[16px] font-semibold text-[#0b3d1f] active:scale-[0.97] transition-transform"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M12.03 2C6.51 2 2.02 6.49 2.02 12.01c0 1.76.46 3.48 1.33 5L2 22l5.13-1.34a9.99 9.99 0 0 0 4.9 1.27c5.52 0 10.01-4.49 10.01-10.01S17.55 2 12.03 2Zm4.54 14.09c-.19.53-1.12 1.03-1.55 1.07-.4.04-.77.19-2.6-.54-2.2-.87-3.6-3.13-3.71-3.28-.11-.15-.89-1.18-.89-2.25s.56-1.6.76-1.82c.2-.22.44-.27.58-.27l.42.01c.14 0 .32-.05.5.38.19.45.64 1.55.7 1.66.06.11.09.24.02.39-.08.15-.11.24-.23.37l-.34.4c-.11.11-.23.23-.1.46.13.22.58.96 1.25 1.55.86.77 1.58 1 1.81 1.12.22.11.36.09.49-.06.14-.15.57-.66.72-.89.15-.22.3-.19.5-.11.21.07 1.31.62 1.53.73.23.11.38.17.43.26.06.1.06.53-.13 1.07Z" />
            </svg>
            WhatsApp
          </a>
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            aria-label={`Call GRAVIT on ${PHONE_DISPLAY}`}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-[16px] font-semibold text-background active:scale-[0.97] transition-transform"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
            </svg>
            Call
          </a>
        </div>
      </nav>
      {/* Spacer so the footer's last line is never hidden behind the bar */}
      <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom,0px))] md:hidden" />
    </>
  );
}

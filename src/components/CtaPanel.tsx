import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { whatsappLink } from '../config/products';

// Closing call-to-action panel shared by Home, Work, Services and About; grows in via .gsap-zoom.
export default function CtaPanel() {
  return (
    <section className="px-3 sm:px-6 pb-16 sm:pb-24">
      <div className="gsap-zoom mx-auto max-w-[1400px] rounded-[28px] sm:rounded-[36px] bg-surface px-6 py-16 sm:py-24 md:py-32 text-center">
        <div data-reveal className="logo-ring relative mx-auto mb-6 grid h-20 w-20 place-items-center text-primary" aria-hidden="true">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="3" pathLength="100" />
          </svg>
          <Logo className="h-8 w-8" />
        </div>
        
        <h2 className="display-hero text-primary max-w-3xl mx-auto">Have a project in mind?</h2>

        <p className="text-lead mt-5 sm:mt-6 max-w-xl mx-auto">
          Send a WhatsApp message or fill in the form. We reply within 24 hours.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Link to="/contact" className="btn-pill-primary">Start a project</Link>
          <a
            href={whatsappLink('Hi GRAVIT, I would like to discuss a project.')}
            target="_blank"
            rel="noopener noreferrer"
            className="link-chevron"
          >
            Chat on WhatsApp
          </a>
          <Link to="/work" className="link-chevron">See our work</Link>
        </div>
      </div>
    </section>
  );
}

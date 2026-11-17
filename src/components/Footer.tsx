import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { Linkedin, Instagram } from 'lucide-react';

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
  </svg>
);

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.031 2C6.511 2 2.016 6.494 2.016 12.014c0 1.763.459 3.483 1.332 5.001L2 22l5.127-1.344a9.988 9.988 0 004.904 1.272h.004c5.518 0 10.014-4.494 10.014-10.014 0-2.673-1.041-5.187-2.932-7.078A9.933 9.933 0 0012.031 2zm0 18.292c-1.503 0-2.975-.404-4.258-1.168l-.306-.182-3.165.83.844-3.084-.199-.317a8.232 8.232 0 01-1.265-4.357c0-4.57 3.719-8.289 8.289-8.289 2.214 0 4.296.862 5.861 2.428 1.565 1.566 2.427 3.648 2.427 5.862 0 4.571-3.719 8.29-8.288 8.29zm4.542-6.202c-.249-.125-1.472-.727-1.7-.81-.228-.083-.394-.125-.56.125-.166.249-.644.81-.789.976-.145.166-.29.187-.539.062-.249-.125-1.05-.387-2-1.234-.739-.659-1.238-1.473-1.383-1.722-.145-.249-.015-.383.109-.507.112-.112.249-.29.373-.435.125-.145.166-.249.249-.415.083-.166.042-.311-.021-.435-.062-.125-.56-1.349-.768-1.847-.202-.486-.407-.419-.56-.427l-.477-.008c-.166 0-.436.062-.664.311-.228.249-.871.851-.871 2.075 0 1.224.892 2.407 1.016 2.573.125.166 1.756 2.681 4.254 3.759.594.257 1.058.41 1.42.525.597.19 1.141.163 1.57.099.479-.071 1.472-.602 1.68-1.183.208-.581.208-1.079.145-1.183-.062-.104-.228-.166-.477-.291z" />
  </svg>
);

type SubState = 'idle' | 'sending' | 'done' | 'error';

const linkCls = 'text-secondary hover:text-primary text-sm transition-colors duration-300';
const headCls = 'text-[11px] font-mono text-muted uppercase tracking-[0.1em] font-semibold mb-1';
const iconBtn = 'w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary hover:text-primary hover:bg-white/10 transition-all duration-300 backdrop-blur-sm active:scale-95';
const WA_UPDATES = 'https://wa.me/919390009700?text=Hi%20GRAVIT%2C%20please%20add%20me%20to%20your%20updates.';
const WA_PROJECT = 'https://wa.me/919390009700?text=Hi%20GRAVIT%2C%20I%20would%20like%20to%20discuss%20a%20project.';

// Original GRAVIT glass footer (restored). Links point at the current pages.
export default function Footer() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<SubState>('idle');

  // Real signup: sends the address to the studio inbox through Web3Forms
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!email.trim() || !key) { setState('error'); return; }
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, subject: 'GRAVIT newsletter signup', email, from_name: 'GRAVIT website footer' }),
      });
      const data = await res.json();
      if (!data.success) throw new Error('failed');
      setState('done');
      setEmail('');
    } catch {
      setState('error');
    }
  };

  return (
    <footer className="relative z-10 w-full text-primary font-sans pt-12 sm:pt-16 md:pt-20 pb-4 sm:pb-6 md:pb-8 px-2 sm:px-4 md:px-6 lg:px-8">
      {/* Liquid Glass Outer Container */}
      <div
        className="w-full rounded-[28px] sm:rounded-[36px] md:rounded-[44px] p-[1px] shadow-2xl shadow-black/50"
        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 20%, rgba(255,255,255,0) 100%)' }}
      >
        {/* Inner Glass Surface */}
        <div className="w-full rounded-[27px] sm:rounded-[35px] md:rounded-[43px] bg-background/60 backdrop-blur-3xl px-5 py-8 sm:px-8 sm:py-12 md:px-12 md:py-14 lg:px-16 lg:py-16 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),_inset_0_-1px_1.5px_rgba(0,0,0,0.5)] border border-white/5">
          <div className="w-full max-w-[1700px] mx-auto">

            {/* Top Row */}
            <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16 xl:gap-24">

              {/* Brand & Newsletter Column */}
              <div className="flex flex-col w-full lg:max-w-md xl:max-w-lg gap-6 sm:gap-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter uppercase mb-3 text-primary">GRAVIT</h2>
                  <p className="text-secondary text-sm sm:text-base leading-relaxed max-w-md">
                    High-performance digital products and AI systems crafted with care for ambitious teams that love detail.
                  </p>
                </div>

                {/* Liquid Glass Newsletter Input */}
                <form onSubmit={handleSubmit} className="relative flex flex-col gap-2 w-full max-w-md">
                  <div className="w-full rounded-full p-[1px] bg-gradient-to-b from-white/30 to-white/5">
                    <div className="w-full rounded-full bg-background/40 backdrop-blur-md flex items-center pr-1.5 overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); if (state !== 'sending') setState('idle'); }}
                        placeholder="Your email address"
                        required
                        aria-label="Email for newsletter"
                        className="w-full min-w-0 bg-transparent border-none outline-none text-primary placeholder:text-muted text-base sm:text-sm px-4 sm:px-6 py-3 sm:py-3.5"
                      />
                      <button
                        type="submit"
                        disabled={state === 'sending'}
                        className="group flex-shrink-0 h-8 sm:h-9 px-4 sm:px-5 bg-primary text-primary-foreground rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition-all disabled:opacity-60"
                      >
                        {state === 'sending' ? 'Sending…' : state === 'done' ? 'Subscribed' : 'Subscribe'}
                      </button>
                    </div>
                  </div>
                  <p className="min-h-[1.25rem] px-4 text-xs text-secondary" role="status" aria-live="polite">
                    {state === 'done' && 'Thanks. You are on the list.'}
                    {state === 'error' && (
                      <>
                        Could not subscribe right now.{' '}
                        <a href={WA_UPDATES} target="_blank" rel="noopener noreferrer" className="text-link hover:underline">Message us on WhatsApp</a>
                      </>
                    )}
                  </p>
                </form>
              </div>

              {/* Links Columns */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-12 md:gap-16 lg:gap-16 xl:gap-20 w-full lg:w-auto">
                <div className="flex flex-col gap-3.5 sm:gap-4">
                  <span className={headCls}>Navigation</span>
                  <Link to="/work" className={linkCls}>Work</Link>
                  <Link to="/services" className={linkCls}>Services</Link>
                  <Link to="/products" className={linkCls}>Products</Link>
                  <Link to="/about" className={linkCls}>About</Link>
                  <Link to="/inex" className={linkCls}>INEX Studio</Link>
                  <Link to="/contact" className={linkCls}>Initiate Project</Link>
                </div>

                <div className="flex flex-col gap-3.5 sm:gap-4">
                  <span className={headCls}>Services</span>
                  <Link to="/services" className={linkCls}>Web Development</Link>
                  <Link to="/services/software-saas" className={linkCls}>SaaS Development</Link>
                  <Link to="/services/ai-automation" className={linkCls}>AI Automation</Link>
                  <Link to="/services" className={linkCls}>UI/UX Design</Link>
                </div>

                <div className="flex flex-col gap-3.5 sm:gap-4 col-span-2 sm:col-span-1">
                  <span className={headCls}>Legal</span>
                  <Link to="/privacy" className={linkCls}>Privacy Policy</Link>
                  <Link to="/terms" className={linkCls}>Terms of Service</Link>
                  <Link to="/refund-policy" className={linkCls}>Refund Policy</Link>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-white/10 dark:bg-white/5 my-8 sm:my-10 md:my-12" />

            {/* Bottom Row */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-secondary text-xs sm:text-[13px]">
                <p>© {new Date().getFullYear()} GRAVIT. All rights reserved.</p>
                <span className="hidden sm:inline text-white/20">•</span>
                <p className="text-secondary/70">
                  Photography & Visual Partner:{' '}
                  <Link to="/inex" className="text-primary font-medium hover:underline">INEX STUDIO</Link>
                </p>
              </div>

              <div className="flex items-center flex-wrap justify-center gap-2.5 sm:gap-3">
                <a href={WA_PROJECT} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (+91 93900 09700)" className="h-10 px-3.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-primary hover:bg-emerald-500/20 transition-all duration-300 backdrop-blur-sm active:scale-95">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span className="text-xs font-mono font-medium">+91 93900 09700</span>
                </a>
                <a href="https://www.linkedin.com/in/gravit-agency-235943427" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}><Linkedin className="w-4 h-4" /></a>
                <a href="https://x.com/gravit_agency" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className={iconBtn}><XIcon className="w-4 h-4" /></a>
                <a href="https://www.instagram.com/gravit_agency/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={iconBtn}><Instagram className="w-4 h-4" /></a>
                <a href="https://discord.com/users/gravit.agency_92986" title="Discord: gravit.agency_92986" target="_blank" rel="noopener noreferrer" aria-label="Discord" className={iconBtn}><DiscordIcon className="w-4 h-4" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

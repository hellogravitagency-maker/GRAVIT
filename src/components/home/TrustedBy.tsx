// Quiet proof line under the hero: real clients and partner, no ticker, no pills.
const CLIENTS = ['Little Stars Academy', 'SSV School', 'Wonderkids Academy'];

export default function TrustedBy() {
  return (
    <section className="px-5 py-10 sm:py-14" aria-label="Clients and partners">
      <div data-reveal className="mx-auto flex max-w-[1024px] flex-col items-center gap-4 text-center">
        <p className="text-[13px] font-semibold text-muted">Trusted by schools and studios across India</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
          {CLIENTS.map((c) => (
            <li key={c} className="text-[17px] sm:text-[21px] font-semibold tracking-[-0.02em] text-secondary">{c}</li>
          ))}
          <li className="flex items-center gap-2 text-[17px] sm:text-[21px] font-semibold tracking-[-0.02em] text-secondary">
            <span className="text-[12px] font-semibold text-muted">Partner</span> INEX Studio
          </li>
        </ul>
      </div>
    </section>
  );
}

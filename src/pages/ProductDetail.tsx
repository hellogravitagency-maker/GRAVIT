import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import Badge from '../components/ui/Badge';
import ProductMock from '../components/products/ProductMock';
import NotFound from '../components/NotFound';
import { PRODUCTS, getProduct, whatsappLink } from '../config/products';

// /products/:slug — hero → see it → planned features → FAQ → notify. Short on purpose.
export default function ProductDetail() {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;

  const notify = whatsappLink(`Hi GRAVIT, please notify me when ${p.name} launches.`);
  const other = PRODUCTS.find((x) => x.slug !== p.slug);

  return (
    <div className="bg-background">
      <SEO title={`${p.name} for ${p.platform} | GRAVIT`} description={`${p.tagline} ${p.summary}`} />

      {/* Hero */}
      <section className="pt-24 sm:pt-36 pb-8 sm:pb-12 px-5 text-center">
        <div className="flex items-center justify-center gap-2">
          <Badge variant="prototype" dot>{p.status}</Badge>
          <span className="text-[12px] text-muted">For {p.platform}</span>
        </div>
        <h1 className="page-title display-hero mt-4 text-primary">{p.name}</h1>
        <p className="mt-2 text-[24px] sm:text-[32px] font-semibold leading-tight tracking-[-0.024em] text-secondary max-w-2xl mx-auto">
          {p.tagline}
        </p>
        <p className="text-lead mt-4 sm:mt-5 max-w-xl mx-auto">{p.summary}</p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
          <a href={notify} target="_blank" rel="noopener noreferrer" className="btn-pill-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
            Notify me on WhatsApp
          </a>
          <a href="#features" className="link-chevron">See what it does</a>
        </div>
      </section>

      {/* See it */}
      <section className="px-3 sm:px-6 pb-16 sm:pb-24" aria-label={`${p.name} preview`}>
        <ProductMock visual={p.visual} />
        <p className="mt-3 text-center text-[12px] text-muted">Illustration of the planned design. Not a screenshot of a released build.</p>
      </section>

      {/* Planned features */}
      <section id="features" className="surface-canvas scroll-mt-16 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-[1024px]">
          <p className="eyebrow mb-2">Planned features</p>
          <h2 className="display-section text-primary max-w-2xl">
            Everything in one place. <span className="text-secondary">Nothing in your way.</span>
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f) => (
              <li key={f.title} className="rounded-[22px] bg-surface p-6">
                <h3 className="text-[19px] font-semibold tracking-[-0.018em] text-primary">{f.title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.45] text-secondary">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ — native <details>: zero JS, works on every phone */}
      <section className="px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-[760px]">
          <h2 className="display-section text-primary">Questions</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {p.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.016em] text-primary [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-[22px] font-normal text-secondary transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-[17px] leading-[1.47] text-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Notify + cross-link */}
      <section className="px-3 sm:px-6 pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1180px] rounded-[28px] bg-surface px-6 py-14 sm:py-20 text-center">
          <h2 className="display-section text-primary">Be first to try {p.name}.</h2>
          <p className="text-lead mt-3 max-w-md mx-auto">One WhatsApp message on launch day. No spam.</p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
            <a href={notify} target="_blank" rel="noopener noreferrer" className="btn-pill-primary">Notify me on WhatsApp</a>
            {other && <Link to={`/products/${other.slug}`} className="link-chevron">See {other.name}</Link>}
          </div>
        </div>
      </section>
    </div>
  );
}

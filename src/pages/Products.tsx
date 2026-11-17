import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Badge from '../components/ui/Badge';
import ProductMock from '../components/products/ProductMock';
import { PRODUCTS, whatsappLink } from '../config/products';

// /products — GRAVIT-owned software. Simple, mobile-first: one tile per product.
export default function Products() {
  return (
    <div className="bg-background">
      <SEO
        title="Products | GRAVIT"
        description="X-Notch and X-Dock: Windows apps designed and built by GRAVIT in Bengaluru. In development."
      />

      <section className="pt-24 sm:pt-36 pb-10 sm:pb-14 px-5 text-center">
        <p className="eyebrow mb-2 text-[17px] sm:text-[21px]">Made by GRAVIT</p>
        <h1 className="page-title display-hero text-primary max-w-3xl mx-auto">
          Our own apps. <span className="text-secondary">Built in Bengaluru.</span>
        </h1>
        <p className="text-lead mt-4 sm:mt-6 max-w-xl mx-auto">
          Small Windows tools we design and engineer ourselves — the same care we bring to client work.
        </p>
      </section>

      <section className="px-3 sm:px-6 pb-20 sm:pb-28">
        <ul className="mx-auto grid max-w-[1180px] gap-3 sm:gap-5 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <li key={p.slug} className="flex flex-col rounded-[24px] sm:rounded-[28px] bg-surface p-6 sm:p-10">
              <div className="flex items-center gap-2">
                <Badge variant="prototype" dot>{p.status}</Badge>
                <span className="text-[12px] text-muted">For {p.platform}</span>
              </div>
              <h2 className="mt-4 text-[32px] sm:text-[40px] font-semibold leading-[1.08] tracking-[-0.028em] text-primary">{p.name}</h2>
              <p className="mt-1 text-[19px] sm:text-[21px] leading-snug tracking-[-0.016em] text-secondary">{p.tagline}</p>

              <div className="my-7 sm:my-9">
                <ProductMock visual={p.visual} interactive={false} />
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link to={`/products/${p.slug}`} className="btn-pill-primary">Learn more</Link>
                <a
                  href={whatsappLink(`Hi GRAVIT, please notify me when ${p.name} launches.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-chevron"
                >
                  Get notified
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

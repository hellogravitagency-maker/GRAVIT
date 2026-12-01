import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Download } from 'lucide-react';
import SEO from '../components/SEO';
import Badge from '../components/ui/Badge';
import EchoSplashHeading from '../components/products/EchoSplashHeading';
import ProductMock from '../components/products/ProductMock';
import { Tilt } from '../components/ui/Interactive';
import { MOBILE_PRODUCTS, WINDOWS_PRODUCTS, whatsappLink } from '../config/products';
import { formatApkSize, useEchoRelease } from '../lib/useEchoRelease';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// /products — clean, minimal Apple-calm cards: ECHO first, then X-Notch & X-Dock.
export default function Products() {
  const reduceMotion = useReducedMotion();
  const release = useEchoRelease();

  return (
    <div className="bg-background">
      <SEO
        title="Products | GRAVIT"
        description={`ECHO (v${release.versionName}), X-Notch, and X-Dock: apps designed and built by GRAVIT in Bengaluru.`}
        path="/products"
      />

      {/* Main Heading */}
      <section className="pt-24 sm:pt-36 pb-10 sm:pb-14 px-5 text-center">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="eyebrow mb-2 text-[17px] sm:text-[21px]"
        >
          Made by GRAVIT
        </motion.p>
        <h1 className="page-title display-hero text-primary max-w-3xl mx-auto">
          Our own apps. <span className="text-secondary">Built in Bengaluru.</span>
        </h1>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          className="text-lead mt-4 sm:mt-6 max-w-xl mx-auto"
        >
          Apps we design and engineer ourselves — the same care we bring to client work.
        </motion.p>
      </section>

      {/* 01: ECHO (Android) */}
      <section className="px-3 sm:px-6 pb-5 sm:pb-7" aria-label="ECHO for Android">
        <ul className="mx-auto max-w-[1180px] grid gap-3 sm:gap-5">
          {MOBILE_PRODUCTS.map((p) => (
            <motion.li
              key={p.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <Tilt max={3}>
                <div className="grid items-center gap-8 lg:grid-cols-12 rounded-[24px] sm:rounded-[28px] bg-surface p-6 sm:p-10">
                  <div className="lg:col-span-5 flex flex-col">
                    <div className="flex items-center gap-2">
                      <Badge variant="beta" dot>v{release.versionName}</Badge>
                      <span className="text-[12px] text-muted">For Android · {formatApkSize(release.apkSize)}</span>
                    </div>
                    <EchoSplashHeading title={p.name} as="h2" layout="inline" className="mt-4" />
                    <p className="mt-1.5 text-[19px] sm:text-[21px] leading-snug tracking-[-0.016em] text-secondary">
                      {p.tagline}
                    </p>
                    <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <a
                        href={release.downloadUrl}
                        download={release.fileName}
                        className="btn-pill-primary gap-2"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download APK</span>
                      </a>
                      <Link to="/products/echo" className="link-chevron">
                        Learn more
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <ProductMock visual={p.visual} interactive={false} />
                  </div>
                </div>
              </Tilt>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* 02: X-Notch & X-Dock (Windows) */}
      <section className="px-3 sm:px-6 pb-20 sm:pb-28" aria-label="Windows apps">
        <ul className="mx-auto grid max-w-[1180px] gap-3 sm:gap-5 md:grid-cols-2">
          {WINDOWS_PRODUCTS.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
              className="h-full"
            >
              <Tilt max={4} className="h-full">
                <div className="flex h-full flex-col rounded-[24px] sm:rounded-[28px] bg-surface p-6 sm:p-10">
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
                </div>
              </Tilt>
            </motion.li>
          ))}
        </ul>
      </section>
    </div>
  );
}

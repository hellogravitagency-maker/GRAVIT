import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Film, Image as ImageIcon, Expand } from 'lucide-react';
import { projectsData } from './Work';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SEO from './SEO';
import { generateBreadcrumbSchema } from '../lib/seo';
import ProjectVideo from './ui/ProjectVideo';
import GalleryLightbox from './ui/GalleryLightbox';

gsap.registerPlugin(ScrollTrigger);

type GalleryFilter = 'all' | 'desktop' | 'mobile' | 'sheet';

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const [heroMode, setHeroMode] = useState<'video' | 'image'>('video');
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const project = slug ? projectsData[slug] : undefined;
  const allSlugs = Object.keys(projectsData);
  const currentIdx = slug ? allSlugs.indexOf(slug) : -1;
  const nextProject = projectsData[allSlugs[(currentIdx + 1) % allSlugs.length]];

  const visibleGallery = useMemo(() => {
    if (!project) return [];
    if (filter === 'desktop') return project.gallery.filter((g) => g.viewport === 'desktop');
    if (filter === 'mobile') return project.gallery.filter((g) => g.viewport === 'mobile');
    return project.gallery;
  }, [project, filter]);

  useEffect(() => {
    setHeroMode('video');
    setFilter('all');
    setLightboxIndex(null);
  }, [slug]);

  useEffect(() => {
    if (!project) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const elements = document.querySelectorAll('.reveal-up');
    const triggers: ScrollTrigger[] = [];

    elements.forEach((el) => {
      const tween = gsap.fromTo(
        el,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
          },
        }
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [slug, project]);

  if (!slug || !project) {
    return <Navigate to="/404" replace />;
  }

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Work', item: '/work' },
    { name: project.title, item: `/work/${slug}` },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const desktopCount = project.gallery.filter((g) => g.viewport === 'desktop').length;
  const mobileCount = project.gallery.filter((g) => g.viewport === 'mobile').length;

  return (
    <div className="w-full bg-background min-h-screen text-primary font-sans overflow-x-hidden selection:bg-ember selection:text-white">
      <SEO
        title={`${project.title} Case Study | GRAVIT®`}
        description={project.desc}
        path={`/work/${slug}`}
        jsonLd={breadcrumbSchema}
      />

      {/* Top Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-4">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-sans tracking-[-0.005em] text-muted hover:text-primary transition-colors group py-1 font-semibold"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>Back to Selected Work</span>
        </Link>
      </div>

      {/* 01: HERO */}
      <section className="relative w-full pt-4 sm:pt-6 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="border-b border-border-subtle pb-8 sm:pb-12 mb-8 sm:mb-10">
          {/* Eyebrow & Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-border-subtle bg-surface/80 text-xs font-sans tracking-[-0.005em] text-accent font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>CASE STUDY — {project.year}</span>
            </span>
            <span className="font-sans text-xs text-muted tracking-[-0.005em] font-semibold">
              {project.category}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-heading font-semibold tracking-[-0.04em] leading-[0.98] sm:leading-[0.95] mb-6 sm:mb-8 text-primary">
            {project.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-end">
            <div className="md:col-span-8">
              <p className="text-base sm:text-2xl text-secondary leading-relaxed font-normal">
                {project.desc}
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col md:items-end justify-end gap-2 sm:gap-3 text-xs font-mono text-muted">
              <div className="md:text-right">
                <span className="text-secondary/70">CLIENT: </span>
                <span className="text-primary font-medium">{project.client}</span>
              </div>
              <div className="md:text-right">
                <span className="text-secondary/70">ROLE: </span>
                <span className="text-primary font-medium">{project.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Mode Toggle */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Hero media view"
            className="inline-flex items-center gap-1 rounded-full bg-surface p-1 ring-1 ring-border-subtle"
          >
            <button
              type="button"
              role="tab"
              aria-selected={heroMode === 'video'}
              onClick={() => setHeroMode('video')}
              className={`tap inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-all ${
                heroMode === 'video'
                  ? 'bg-background text-primary shadow-[0_1px_3px_rgba(0,0,0,0.12)]'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              <Film size={13} aria-hidden="true" />
              <span>Showcase film</span>
              <span className="font-mono text-[10px] text-muted">{project.videoDuration}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={heroMode === 'image'}
              onClick={() => setHeroMode('image')}
              className={`tap inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-all ${
                heroMode === 'image'
                  ? 'bg-background text-primary shadow-[0_1px_3px_rgba(0,0,0,0.12)]'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              <ImageIcon size={13} aria-hidden="true" />
              <span>Hero capture</span>
            </button>
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-primary transition-colors"
          >
            <span>Open live site</span>
            <ExternalLink size={13} />
          </a>
        </div>

        {/* Hero Visual Stage */}
        {heroMode === 'video' ? (
          <ProjectVideo
            src={project.video}
            poster={project.poster}
            label={project.videoLabel}
            durationLabel={project.videoDuration}
            hasAudio={project.hasAudio}
            eager
            className="sm:rounded-[28px]"
          />
        ) : (
          <div className="showcase-in w-full aspect-[16/10] relative overflow-hidden rounded-[20px] sm:rounded-[28px] bg-surface-hover border border-border-subtle shadow-[0_32px_70px_-34px_rgba(0,0,0,0.45)] group">
            <img
              src={project.image}
              srcSet={`${encodeURI(project.image.replace('.webp', '-400w.webp'))} 400w, ${encodeURI(project.image.replace('.webp', '-800w.webp'))} 800w, ${encodeURI(project.image)} 1200w`}
              sizes="(max-width: 768px) 100vw, 1280px"
              alt={`${project.title} Interface`}
              className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.015]"
            />
          </div>
        )}
      </section>

      {/* 02: EDITORIAL CONTENT & OUTCOMES */}
      <section className="w-full py-14 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main Storytelling (Left 8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-14 md:gap-18">
            <div className="reveal-up border-t border-border-subtle pt-8">
              <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-4">
                01 / The Challenge
              </span>
              <p className="text-xl sm:text-2xl md:text-[28px] text-primary leading-relaxed font-normal">
                {project.challenge}
              </p>
            </div>

            <div className="reveal-up border-t border-border-subtle pt-8">
              <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-4">
                02 / Architectural Solution
              </span>
              <p className="text-xl sm:text-2xl md:text-[28px] text-primary leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>

            <div className="reveal-up border-t border-border-subtle pt-8">
              <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-4">
                03 / Engineering & Delivery
              </span>
              <p className="text-base sm:text-lg text-secondary leading-relaxed font-normal mb-6">
                Every interface section was captured across desktop and mobile viewports, paired with compressed responsive WebP imagery and an H.264 showcase walkthrough engineered for fast initial paint and smooth scrolling.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-surface border border-border-subtle font-mono text-xs text-primary font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar (Right 4 Cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-8 lg:sticky lg:top-28 h-fit">
            <div className="reveal-up rounded-3xl p-7 bg-surface/70 border border-border-subtle">
              <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-4">
                04 / Built with
              </span>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="rounded-full bg-background px-3 py-1 text-[13px] text-secondary ring-1 ring-border-subtle">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-6 border-t border-border-subtle">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-background px-6 py-3.5 text-xs font-medium tracking-[-0.005em] font-sans rounded-full hover:opacity-90 active:scale-[0.98] transition-all w-full text-center"
                >
                  <span>Launch Live Platform</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="rounded-3xl p-6 bg-surface-hover/60 border border-border-subtle">
              <h3 className="font-semibold text-primary text-sm">Need a similar build?</h3>
              <p className="mt-1.5 text-xs text-secondary leading-relaxed font-normal">
                We design and engineer fast, responsive web platforms tailored to your audience.
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
              >
                <span>Start a project brief</span>
                <span>→</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 03: VISUAL WALKTHROUGH / SCREENSHOT ARCHIVE */}
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-border-subtle">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-2">
              05 / Interface Archive
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-semibold tracking-[-0.025em] text-primary">
              Screens &amp; walkthrough captures
            </h2>
            <p className="mt-2 text-sm sm:text-base text-secondary">
              Select any frame to inspect full-size with keyboard navigation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter screenshots"
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-surface p-1 ring-1 ring-border-subtle w-fit"
          >
            {(
              [
                { id: 'all', label: `All (${project.gallery.length})` },
                { id: 'desktop', label: `Desktop (${desktopCount})` },
                { id: 'mobile', label: `Mobile (${mobileCount})` },
                ...(project.contactSheet ? [{ id: 'sheet', label: 'Overview sheet' }] : []),
              ] as Array<{ id: GalleryFilter; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`tap h-8 rounded-full px-3.5 text-xs font-medium transition-all ${
                  filter === tab.id
                    ? 'bg-background text-primary shadow-[0_1px_3px_rgba(0,0,0,0.12)]'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filter === 'sheet' && project.contactSheet ? (
          <figure className="showcase-in overflow-hidden rounded-2xl sm:rounded-3xl border border-border-subtle bg-surface">
            <img
              src={project.contactSheet}
              alt={`${project.title} showcase contact sheet`}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="px-5 py-3.5 text-xs sm:text-sm text-secondary border-t border-border-subtle font-mono">
              Complete director contact sheet · {project.title}
            </figcaption>
          </figure>
        ) : (
          <div className={`grid gap-5 sm:gap-6 ${filter === 'mobile' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
            {visibleGallery.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface/50 transition-all duration-300 hover:border-border hover:bg-surface focus-visible:outline-2 focus-visible:outline-ember"
              >
                <div
                  className={`relative w-full overflow-hidden bg-surface-hover ${
                    item.viewport === 'mobile' ? 'aspect-[9/14] flex items-center justify-center p-4 sm:p-6' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={
                      item.viewport === 'mobile'
                        ? 'h-full w-auto rounded-xl object-contain shadow-lg ring-1 ring-black/10 transition-transform duration-500 group-hover:scale-[1.02]'
                        : 'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]'
                    }
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand size={14} />
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 p-4">
                  <p className="text-xs sm:text-sm text-secondary leading-snug">{item.caption}</p>
                  <span className="shrink-0 rounded-full bg-background px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted ring-1 ring-border-subtle">
                    {item.viewport}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 04: NEXT PROJECT CTA */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto text-center border-t border-border-subtle mt-8">
        <span className="text-xs font-sans tracking-[-0.005em] text-muted block mb-3 font-semibold">
          Next Case Study
        </span>
        <h2 className="text-3xl sm:text-6xl font-heading font-semibold tracking-tight mb-6">
          <Link to={`/work/${nextProject.slug}`} className="hover:text-accent transition-colors text-primary inline-flex items-center gap-2">
            <span>{nextProject.title}</span>
            <ArrowUpRight size={32} />
          </Link>
        </h2>
        <Link to="/work" className="link-chevron text-sm">
          Explore all projects
        </Link>
      </section>

      {lightboxIndex !== null && (
        <GalleryLightbox
          items={visibleGallery}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}

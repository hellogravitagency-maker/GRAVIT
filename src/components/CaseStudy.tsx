import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { projectsData } from './Work';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SEO from './SEO';
import { generateBreadcrumbSchema } from '../lib/seo';

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();

  if (!slug || !projectsData[slug]) {
    return <Navigate to="/404" replace />;
  }

  const project = projectsData[slug];

  const breadcrumbs = [
    { name: "Home", item: "/" },
    { name: "Work", item: "/work" },
    { name: project.title, item: `/work/${slug}` }
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-up');

    elements.forEach((el) => {
      gsap.fromTo(el, 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [slug]);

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
        <div className="border-b border-border-subtle pb-8 sm:pb-12 mb-8 sm:mb-12">
          
          {/* Eyebrow & Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-border-subtle bg-surface/80 text-xs font-sans tracking-[-0.005em] text-accent font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>CASE STUDY — {project.year}</span>
            </span>
            <span className="font-sans text-xs text-muted tracking-[-0.005em] font-semibold">
              {project.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-6xl lg:text-8xl font-heading font-semibold tracking-[-0.04em] leading-[0.98] sm:leading-[0.95] mb-6 sm:mb-8 text-primary">
            {project.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-end">
            <div className="md:col-span-8">
              <p className="text-base sm:text-2xl md:text-3xl text-secondary leading-relaxed font-normal">
                {project.desc}
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col md:items-end justify-end gap-2 sm:gap-3 text-xs font-mono text-muted">
              <div>
                <span className="text-secondary/70">CLIENT: </span>
                <span className="text-primary font-medium">{project.client}</span>
              </div>
              <div>
                <span className="text-secondary/70">ROLE: </span>
                <span className="text-primary font-medium">{project.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Massive Hero Visual Window */}
        <div className="w-full aspect-[16/10] sm:aspect-[21/9] relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] bg-surface-hover border border-border-subtle shadow-2xl group">
          <img 
            src={project.image} 
            srcSet={`${encodeURI(project.image.replace('.webp', '-400w.webp'))} 400w, ${encodeURI(project.image.replace('.webp', '-800w.webp'))} 800w, ${encodeURI(project.image)} 1200w`}
            sizes="(max-width: 768px) 100vw, 100vw"
            alt={`${project.title} Interface`} 
            className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </section>

      {/* 02: EDITORIAL CONTENT & OUTCOMES */}
      <section className="w-full py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Main Storytelling (Left 8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-16 md:gap-20">
            
            {/* Challenge */}
            <div className="reveal-up border-t border-border-subtle pt-8">
              <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-4">
                01 / The Challenge
              </span>
              <p className="text-xl sm:text-2xl md:text-3xl text-primary leading-relaxed font-normal">
                {project.challenge}
              </p>
            </div>

            {/* Approach & Solution */}
            <div className="reveal-up border-t border-border-subtle pt-8">
              <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-4">
                02 / Architectural Solution
              </span>
              <p className="text-xl sm:text-2xl md:text-3xl text-primary leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>

            {/* Technical Execution */}
            <div className="reveal-up border-t border-border-subtle pt-8">
              <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-4">
                03 / Engineering & Stack Strategy
              </span>
              <p className="text-base sm:text-lg text-secondary leading-relaxed font-normal mb-6">
                By stripping away unnecessary visual decoration and focusing entirely on component performance, relational integrity, and CDN edge caching, we delivered a system that operates reliably under sudden traffic surges with zero layout shift.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags?.map((tag: string) => (
                  <span key={tag} className="px-3 py-1.5 rounded-lg bg-surface border border-border-subtle font-mono text-xs text-primary font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar / Results & Actions (Right 4 Cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-10 lg:sticky lg:top-28 h-fit">
            
            {/* Project facts card (no unverified figures) */}
            <div className="reveal-up rounded-3xl p-7 bg-surface/70 border border-border-subtle shadow-md">
              <span className="text-xs font-sans tracking-[-0.005em] text-accent font-semibold block mb-4">
                04 / Built with
              </span>

              <ul className="flex flex-wrap gap-2">
                {project.tags?.map((t: string) => (
                  <li key={t} className="rounded-full bg-surface px-3 py-1 text-[13px] text-secondary">{t}</li>
                ))}
              </ul>

              {/* Direct Link Action */}
              <div className="mt-8 pt-6 border-t border-border-subtle">
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-background px-6 py-3.5 text-xs font-medium tracking-[-0.005em] font-sans rounded-full hover:opacity-90 active:scale-[0.98] transition-all w-full text-center shadow-xs"
                >
                  <span>Launch Live Platform</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Quick Contact Box */}
            <div className="rounded-3xl p-6 bg-surface-hover/50 border border-border-subtle">
              <h3 className="font-semibold text-primary text-sm">Need a similar architecture?</h3>
              <p className="mt-1 text-xs text-secondary leading-relaxed font-normal">
                We engineer bespoke web applications with guaranteed sub-second delivery.
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
              >
                <span>Initiate a project brief</span>
                <span>→</span>
              </Link>
            </div>

          </aside>

        </div>
      </section>

      {/* 03: FOOTER CTA & ARCHIVE */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center border-t border-border-subtle mt-16">
        <span className="text-xs font-sans tracking-[-0.005em] text-muted block mb-4 font-semibold">
          Continue Exploring
        </span>
        <h2 className="text-4xl sm:text-6xl font-heading font-semibold tracking-tight mb-8">
          <Link to="/work" className="hover:text-accent transition-colors text-primary inline-flex items-center gap-2">
            <span>Explore All Projects</span>
            <ArrowUpRight size={32} />
          </Link>
        </h2>
      </section>

    </div>
  );
}

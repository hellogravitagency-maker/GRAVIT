import React, { useEffect, useId, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FlaskConical,
  FolderGit2,
  Layers,
  Moon,
  Printer,
  Rocket,
  Target,
} from 'lucide-react';
import SEO from '../components/SEO';
import NotFound from '../components/NotFound';
import { Expandable } from '../components/ui/Interactive';
import BrochureModal, { type BrochureEdition } from '../components/internships/BrochureModal';
import { generateBreadcrumbSchema } from '../lib/seo';
import { whatsappLink } from '../config/products';
import {
  getAdjacentCourses,
  getCourseBySlug,
  type CourseModule,
} from '../config/courseCatalog';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const TAB_SPRING = { type: 'spring' as const, duration: 0.26, bounce: 0.08 };

type CourseSectionTab = 'curriculum' | 'projects' | 'internship';

const MAIN_TABS: Array<{ id: CourseSectionTab; label: string }> = [
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'projects', label: 'Final project' },
  { id: 'internship', label: 'Internship' },
];

function WeekRow({
  week,
  open,
  onToggle,
}: {
  week: CourseModule['weeks'][number];
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="tap w-full py-2.5 sm:py-3 flex items-center justify-between gap-3 text-left cursor-pointer group min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ember"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`font-mono text-[11px] tabular-nums w-8 shrink-0 transition-colors duration-150 ${
              open ? 'text-ember font-semibold' : 'text-muted'
            }`}
          >
            {week.code}
          </span>
          <span className="text-[14px] sm:text-[14.5px] font-medium text-primary group-hover:text-link transition-colors duration-150 truncate">
            {week.title}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-muted shrink-0 transition-transform duration-200 ease-[var(--ease-out)] motion-reduce:transition-none ${
            open ? 'rotate-180 text-primary' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Interruptible CSS grid-rows accordion */}
      <div
        id={id}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-3 sm:pl-11 space-y-2">
            <ul className="space-y-1 text-[13px] leading-snug">
              {week.topics.map((t) => (
                <li key={t.code} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[10.5px] text-muted tabular-nums w-7 shrink-0">
                    {t.code}
                  </span>
                  <span className="text-secondary">{t.title}</span>
                </li>
              ))}
            </ul>

            {week.lab && (
              <p className="inline-flex items-start gap-2 rounded-lg bg-surface px-3 py-1.5 text-[12px] text-primary max-w-full border border-border-subtle">
                <FlaskConical
                  className="w-3.5 h-3.5 mt-0.5 shrink-0 text-ember"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium">Lab:</strong> {week.lab}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ModuleStackCardProps {
  mod: CourseModule;
  modIdx: number;
  total: number;
  isActive: boolean;
  iconUrl: string;
  stackProgress: MotionValue<number>;
  openWeeks: Record<string, boolean>;
  onToggleWeek: (code: string, current: boolean) => void;
}

function ModuleStackCard({
  mod,
  modIdx,
  total,
  isActive,
  iconUrl,
  stackProgress,
  openWeeks,
  onToggleWeek,
}: ModuleStackCardProps) {
  const [selectedProjIdx, setSelectedProjIdx] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  // Compute smooth stacking depth while keeping every card 100% opaque (zero text bleed-through!)
  const segmentStart = modIdx / total;
  const targetScale = 1 - (total - 1 - modIdx) * 0.016;
  const rawScale = useTransform(stackProgress, [segmentStart, 1], [1, targetScale]);
  const scale = useSpring(rawScale, { stiffness: 220, damping: 32, mass: 0.5 });

  const selectedProject =
    selectedProjIdx !== null ? mod.projects[selectedProjIdx] ?? null : null;

  // 24px progressive offset lets each stacked module's title row peek cleanly like index cards
  const stickyTopPx = 88 + modIdx * 24;

  return (
    <motion.article
      style={
        reduceMotion
          ? {
              zIndex: modIdx + 1,
              top: `${stickyTopPx}px`,
              transformOrigin: 'top center',
            }
          : {
              scale,
              zIndex: modIdx + 1,
              top: `${stickyTopPx}px`,
              transformOrigin: 'top center',
            }
      }
      className={`md:sticky rounded-[26px] bg-surface border p-5 sm:p-6 mb-6 md:mb-10 last:mb-0 transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)] ${
        isActive
          ? 'border-border shadow-[0_-14px_34px_-18px_rgba(0,0,0,0.22),0_22px_50px_-24px_rgba(0,0,0,0.25)]'
          : 'border-border-subtle shadow-[0_-8px_24px_-16px_rgba(0,0,0,0.16),0_12px_30px_-20px_rgba(0,0,0,0.18)]'
      }`}
    >
      {/* Simple Card Header (Always peeks cleanly when cards beneath stack) */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="h-11 w-11 rounded-2xl bg-background border border-border-subtle p-1.5 flex items-center justify-center shrink-0">
            <img
              src={iconUrl}
              alt=""
              aria-hidden="true"
              width={36}
              height={36}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                  isActive ? 'text-ember' : 'text-muted'
                }`}
              >
                Module 0{mod.number}
              </span>
              <span className="font-mono text-[11px] text-muted">· {mod.weeksRange}</span>
            </div>
            <h2 className="mt-0.5 text-[18px] sm:text-[21px] font-semibold tracking-[-0.02em] text-primary leading-tight">
              {mod.title}
            </h2>
          </div>
        </div>

        <span className="hidden sm:inline-flex rounded-full bg-background border border-border-subtle px-2.5 py-0.5 font-mono text-[10.5px] text-muted shrink-0">
          {modIdx + 1} / {total}
        </span>
      </div>

      {/* Single Clear Outcome Line */}
      <p className="mt-3 text-[13.5px] sm:text-[14px] text-secondary leading-relaxed">
        {mod.outcome}
      </p>

      {/* Clean Tinted Weeks Container */}
      <div className="mt-4 rounded-2xl bg-background/80 border border-border-subtle px-3.5 sm:px-4 divide-y divide-border-subtle">
        {mod.weeks.map((week) => {
          const isOpen = Boolean(openWeeks[week.code]);
          return (
            <div key={week.code}>
              <WeekRow
                week={week}
                open={isOpen}
                onToggle={() => onToggleWeek(week.code, isOpen)}
              />
            </div>
          );
        })}
      </div>

      {/* Simple Interactive Mini Projects Bar */}
      {mod.projects.length > 0 && (
        <div className="mt-4 pt-3.5 border-t border-border-subtle">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
              <FolderGit2 className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
              <span>Projects</span>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {mod.projects.map((proj, idx) => {
                const active = selectedProjIdx === idx;
                return (
                  <button
                    key={proj.code}
                    type="button"
                    aria-expanded={active}
                    onClick={() => setSelectedProjIdx(active ? null : idx)}
                    className={`tap inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] sm:text-[12.5px] font-medium border cursor-pointer ${
                      active
                        ? 'bg-primary text-background border-primary'
                        : 'bg-background text-primary border-border-subtle hover:border-border'
                    }`}
                  >
                    <span>{proj.title}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        active ? 'rotate-180' : 'opacity-60'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none ${
              selectedProject ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              {selectedProject && (
                <div className="rounded-2xl bg-background border border-border-subtle p-4 space-y-2 text-[13px]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-ember font-semibold">
                      {selectedProject.code}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {selectedProject.skills}
                    </span>
                  </div>
                  <p className="text-secondary leading-snug">{selectedProject.summary}</p>
                  <ul className="space-y-1">
                    {selectedProject.mustHave.map((req) => (
                      <li key={req} className="flex items-start gap-2 text-primary/90">
                        <Check
                          className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                  {selectedProject.stretchGoal && (
                    <p className="text-[12px] text-muted pt-1">
                      <strong className="font-medium text-primary">Stretch goal:</strong>{' '}
                      {selectedProject.stretchGoal}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.article>
  );
}

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const course = getCourseBySlug(slug);
  const [sectionTab, setSectionTab] = useState<CourseSectionTab>('curriculum');
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [openWeeks, setOpenWeeks] = useState<Record<string, boolean>>({});
  const [activeOptionIdx, setActiveOptionIdx] = useState(0);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const [activeRubricIdx, setActiveRubricIdx] = useState<number | null>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeRhythmIdx, setActiveRhythmIdx] = useState(0);
  const [checkedPrep, setCheckedPrep] = useState<Record<string, boolean>>({});
  const [edition, setEdition] = useState<BrochureEdition>('dark');
  const [coverSwapping, setCoverSwapping] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEdition, setModalEdition] = useState<BrochureEdition>('dark');
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const mainTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileBarRef = useRef<HTMLDivElement>(null);
  const mobilePillRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stackRef = useRef<HTMLDivElement>(null);
  const anchorRefs = useRef<Array<HTMLDivElement | null>>([]);
  const swapTimerRef = useRef<number | null>(null);

  // Drive both the left sticky progress rail AND the stacked cards' depth scale from the stack container
  const { scrollYProgress: stackProgress } = useScroll({
    target: stackRef,
    offset: ['start 120px', 'end end'],
  });
  const smoothTrackProgress = useSpring(stackProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setSectionTab('curriculum');
    setActiveModIdx(0);
    setOpenWeeks({});
    setActiveOptionIdx(0);
    setActiveMilestoneIdx(0);
    setActiveRubricIdx(null);
    setActiveStageIdx(0);
    setActiveRhythmIdx(0);
    setCheckedPrep({});
    setEdition('dark');
  }, [slug]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, []);

  // Accurate scroll-sync using static flow anchors (never breaks when cards are sticky-stacked!)
  useEffect(() => {
    if (sectionTab !== 'curriculum') return;

    let rafId = 0;
    const updateActiveFromScroll = () => {
      rafId = 0;
      const threshold = window.innerWidth >= 768 ? 340 : 200;
      let currentIdx = 0;
      for (let i = 0; i < anchorRefs.current.length; i += 1) {
        const el = anchorRefs.current[i];
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          currentIdx = i;
        }
      }
      setActiveModIdx((prevIdx) => (prevIdx === currentIdx ? prevIdx : currentIdx));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionTab, slug]);

  // Keep the mobile pill bar centered on the active module while scrolling
  useEffect(() => {
    const pill = mobilePillRefs.current[activeModIdx];
    const bar = mobileBarRef.current;
    if (!pill || !bar) return;
    const targetLeft = pill.offsetLeft - bar.clientWidth / 2 + pill.clientWidth / 2;
    bar.scrollTo({ left: Math.max(0, targetLeft), behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [activeModIdx, reduceMotion]);

  if (!course) {
    return <NotFound />;
  }

  const { prev, next } = getAdjacentCourses(course.slug);
  const currentStickyModule = course.modules[activeModIdx] ?? course.modules[0];
  const activeOption = course.finalProject.options[activeOptionIdx] ?? course.finalProject.options[0];
  const activeMilestone =
    course.milestones.milestones[activeMilestoneIdx] ?? course.milestones.milestones[0];
  const activeStage = course.workPlan.stages[activeStageIdx] ?? course.workPlan.stages[0];
  const activeRhythm =
    course.delivery.weeklyRhythm[activeRhythmIdx] ?? course.delivery.weeklyRhythm[0];

  const activeBrochureUrl = edition === 'dark' ? course.brochure.darkUrl : course.brochure.printUrl;
  const activeBrochureSize =
    edition === 'dark' ? course.brochure.darkSizeMb : course.brochure.printSizeMb;
  const activeCover = edition === 'dark' ? course.brochure.darkCover : course.brochure.printCover;

  const downloadName = (ed: BrochureEdition) =>
    `${course.title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')}-GRAVIT-${
      ed === 'dark' ? 'Dark' : 'Print'
    }.pdf`;

  const openModal = (ed: BrochureEdition) => {
    setModalEdition(ed);
    setModalOpen(true);
  };

  const handleEditionSwitch = (nextEd: BrochureEdition) => {
    if (nextEd === edition) return;
    if (!reduceMotion) {
      setCoverSwapping(true);
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = window.setTimeout(() => setCoverSwapping(false), 160);
    }
    setEdition(nextEd);
  };

  const handleMainTabKeyDown = (e: React.KeyboardEvent) => {
    const idx = MAIN_TABS.findIndex((t) => t.id === sectionTab);
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % MAIN_TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + MAIN_TABS.length) % MAIN_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = MAIN_TABS.length - 1;
    else return;

    e.preventDefault();
    setSectionTab(MAIN_TABS[nextIdx].id);
    mainTabRefs.current[nextIdx]?.focus();
  };

  const allWeeksOpenAllModules = course.modules.every((mod) =>
    mod.weeks.every((w) => Boolean(openWeeks[w.code]))
  );

  const toggleAllCurriculumWeeks = () => {
    const target = !allWeeksOpenAllModules;
    const nextMap: Record<string, boolean> = {};
    for (const mod of course.modules) {
      for (const w of mod.weeks) {
        nextMap[w.code] = target;
      }
    }
    setOpenWeeks(nextMap);
  };

  // Scroll to the STATIC anchor element so backward jumps un-stack sticky cards cleanly!
  const scrollToModule = (idx: number) => {
    setActiveModIdx(idx);
    const anchor = anchorRefs.current[idx];
    if (!anchor) return;
    const topOffset = window.innerWidth >= 768 ? 88 + idx * 24 : 84;
    const targetY = window.scrollY + anchor.getBoundingClientRect().top - topOffset;
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const nudgeMobileBar = (dir: -1 | 1) => {
    const bar = mobileBarRef.current;
    if (!bar) return;
    bar.scrollBy({ left: dir * 200, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const moduleIconUrl = (n: number) => `/assets/courses/${course.slug}/mod-${n}.webp`;
  const trackIconUrl = (i: number) =>
    `/assets/courses/${course.slug}/track-${['a', 'b', 'c'][i] || 'a'}.webp`;

  const keyTools = Array.from(
    new Set(
      course.delivery.toolkit
        .flatMap((row) => row.tools.split(/[,;]/))
        .map((item) => item.split('(')[0].replace(/\s+or\s+.*/i, '').trim())
        .filter((item) => item.length > 0 && item.length <= 22)
    )
  ).slice(0, 12);

  const rhythmWeights = [3, 2, 3, 1.5];
  const rhythmTotal = rhythmWeights.reduce((a, b) => a + b, 0);
  const checkedCount = course.gettingReady.checklist.filter((item) => checkedPrep[item]).length;

  const breadcrumbs = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Courses & Internships', item: '/internships' },
    { name: course.title, item: `/internships/courses/${course.slug}` },
  ]);

  return (
    <div className="w-full bg-background text-primary">
      <SEO
        title={`${course.title} | GRAVIT`}
        description={`${course.subtitle} 6-month (26-week) syllabus, 12 mini projects, final project, internship tracks, certificates, and downloadable 24-page brochure.`}
        path={`/internships/courses/${course.slug}`}
        jsonLd={breadcrumbs}
      />

      {/* 01 · Clean Hero */}
      <section className="pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1080px] mx-auto">
          <div className="mb-6 flex items-center justify-between gap-3 text-[13px] text-secondary">
            <Link
              to="/internships#tracks"
              className="tap inline-flex items-center gap-1.5 hover:text-primary min-h-[36px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Courses</span>
            </Link>
            <span className="font-mono text-[11px] text-muted">{course.code}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-8 min-w-0">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={course.icon}
                  alt=""
                  aria-hidden="true"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain shrink-0"
                />
                <span className="text-[13px] font-medium text-secondary">
                  {course.category}
                </span>
              </div>

              <h1 className="text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-primary">
                {course.title}
              </h1>

              <p className="mt-3.5 text-[16px] sm:text-[17.5px] leading-[1.5] text-secondary max-w-[46ch]">
                {course.subtitle}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  to={`/internships/apply/${course.slug}`}
                  className="btn-pill-primary text-[15px] px-6 py-2.5 w-full sm:w-auto"
                >
                  Apply for cohort
                </Link>
                <a
                  href={activeBrochureUrl}
                  download={downloadName(edition)}
                  className="btn-pill-secondary text-[15px] px-5 py-2.5 w-full sm:w-auto"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Brochure ({activeBrochureSize} MB)</span>
                </a>
                <button
                  type="button"
                  onClick={() => openModal(edition)}
                  className="tap inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 min-h-[44px] text-[14px] font-medium text-link hover:underline underline-offset-4 cursor-pointer"
                >
                  <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Preview PDF</span>
                </button>
              </div>
            </div>

            {/* Clean Brochure Cover */}
            <div className="md:col-span-4 flex flex-col items-center md:items-end">
              <div className="w-full max-w-[200px] sm:max-w-[220px] md:max-w-[235px]">
                <button
                  type="button"
                  onClick={() => openModal(edition)}
                  className="tap group block w-full rounded-[14px] overflow-hidden border border-border bg-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
                  aria-label={`Preview ${course.title} ${edition} edition brochure`}
                >
                  <img
                    src={activeCover}
                    alt={`${course.title} ${edition === 'dark' ? 'Dark' : 'Print'} brochure cover`}
                    width={640}
                    height={905}
                    className={`hover-zoom w-full h-auto block transition-[filter,opacity] duration-150 ${
                      coverSwapping ? 'blur-[2px] opacity-75' : 'blur-0 opacity-100'
                    }`}
                  />
                </button>

                <div className="mt-2.5 flex items-center justify-between text-[11.5px]">
                  <span className="text-muted">{course.brochure.pages} pages</span>
                  <div
                    role="tablist"
                    aria-label="Brochure theme"
                    className="inline-flex rounded-full bg-surface border border-border-subtle p-0.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={edition === 'dark'}
                      onClick={() => handleEditionSwitch('dark')}
                      className={`tap rounded-full px-2.5 py-0.5 text-[11px] font-medium cursor-pointer ${
                        edition === 'dark'
                          ? 'bg-primary text-background'
                          : 'text-secondary hover:text-primary'
                      }`}
                    >
                      Dark
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={edition === 'print'}
                      onClick={() => handleEditionSwitch('print')}
                      className={`tap rounded-full px-2.5 py-0.5 text-[11px] font-medium cursor-pointer ${
                        edition === 'print'
                          ? 'bg-primary text-background'
                          : 'text-secondary hover:text-primary'
                      }`}
                    >
                      Print
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact 4-Stat Strip */}
          <dl className="mt-10 pt-5 border-t border-border-subtle flex flex-wrap gap-x-8 gap-y-2.5 text-[13.5px]">
            {course.stats.slice(0, 4).map((st) => (
              <div key={st.label} className="flex items-baseline gap-1.5">
                <dd className="font-semibold text-primary tabular-nums">{st.value}</dd>
                <dt className="text-muted">{st.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 02 · Interactive Workspace (Sticky Stacking Cards · Final project · Internship) */}
      <section
        id="workspace"
        className="surface-canvas py-10 sm:py-14 px-4 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-[1080px] mx-auto">
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 border-b border-border-subtle mb-8 overflow-x-auto [scrollbar-width:none]">
            <div
              role="tablist"
              aria-label="Course sections"
              onKeyDown={handleMainTabKeyDown}
              className="inline-flex sm:flex gap-6 sm:gap-8 min-w-max"
            >
              {MAIN_TABS.map((tab, idx) => {
                const active = sectionTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      mainTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setSectionTab(tab.id)}
                    className={`tap relative pb-3.5 text-[14.5px] sm:text-[15px] font-medium cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember ${
                      active ? 'text-primary' : 'text-secondary hover:text-primary'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId={`course-section-underline-${uid}`}
                        transition={reduceMotion ? { duration: 0 } : TAB_SPRING}
                        className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-primary rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note: plain wrapper with NO CSS transform when curriculum is active so position:sticky works natively! */}
          {sectionTab === 'curriculum' && (
            <div>
              {/* Mobile Sticky Floating Pill Quick-Jump Bar */}
              <div className="md:hidden sticky top-3 z-30 mb-5 rounded-full bg-background/92 backdrop-blur-xl border border-border-subtle shadow-[0_10px_28px_-12px_rgba(0,0,0,0.22)] p-1.5 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => nudgeMobileBar(-1)}
                  aria-label="Scroll modules left"
                  className="tap grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface border border-border-subtle text-secondary hover:text-primary cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <div
                  ref={mobileBarRef}
                  className="flex-1 overflow-x-auto [scrollbar-width:none] px-0.5"
                >
                  <div className="inline-flex gap-1.5 min-w-max">
                    {course.modules.map((m, idx) => {
                      const active = activeModIdx === idx;
                      return (
                        <button
                          key={m.number}
                          ref={(el) => {
                            mobilePillRefs.current[idx] = el;
                          }}
                          type="button"
                          onClick={() => scrollToModule(idx)}
                          className={`tap inline-flex items-center gap-1.5 rounded-full pl-1.5 pr-3 py-1.5 min-h-[34px] text-[12px] font-medium border cursor-pointer shrink-0 ${
                            active
                              ? 'bg-primary text-background border-primary'
                              : 'bg-surface text-secondary border-border-subtle hover:text-primary'
                          }`}
                        >
                          <img
                            src={moduleIconUrl(m.number)}
                            alt=""
                            aria-hidden="true"
                            width={18}
                            height={18}
                            className="h-[18px] w-[18px] object-contain shrink-0"
                          />
                          <span className="font-mono text-[10px] opacity-70">0{m.number}</span>
                          <span>{m.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => nudgeMobileBar(1)}
                  aria-label="Scroll modules right"
                  className="tap grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface border border-border-subtle text-secondary hover:text-primary cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Side-Sticky Rail + Stacking Cards (Desktop & Tablet md+) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left Sticky Rail (self-start ensures sticky tracks full height of stackRef) */}
                <aside className="md:col-span-4 md:sticky md:top-24 md:self-start md:max-h-[calc(100vh-7rem)] md:overflow-y-auto space-y-5 pr-1">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5">
                      {course.duration} · {course.weeksCount} weeks
                    </p>
                    <p className="text-[13.5px] leading-[1.5] text-secondary">
                      {course.plan.lead.split('.').slice(0, 2).join('.')}.
                    </p>
                  </div>

                  {/* Vertical Sticky Module Index with Live Scroll Progress Track */}
                  <nav aria-label="Course modules" className="hidden md:block relative pl-4">
                    <div
                      aria-hidden="true"
                      className="absolute left-1 top-3 bottom-3 w-[2px] rounded-full bg-border-subtle overflow-hidden"
                    >
                      <motion.div
                        style={{
                          scaleY: reduceMotion
                            ? (activeModIdx + 1) / course.modules.length
                            : smoothTrackProgress,
                        }}
                        className="w-full h-full origin-top bg-ember rounded-full"
                      />
                    </div>

                    <div className="space-y-1">
                      {course.modules.map((m, idx) => {
                        const active = activeModIdx === idx;
                        return (
                          <button
                            key={m.number}
                            type="button"
                            onClick={() => scrollToModule(idx)}
                            aria-current={active ? 'location' : undefined}
                            className={`tap relative w-full flex items-center gap-3 rounded-2xl px-3 py-2 text-left cursor-pointer transition-[color] duration-150 ${
                              active ? 'text-primary' : 'text-secondary hover:text-primary'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId={`sticky-rail-pill-${uid}`}
                                transition={reduceMotion ? { duration: 0 } : TAB_SPRING}
                                className="absolute inset-0 rounded-2xl bg-surface border border-border shadow-[0_8px_24px_-16px_rgba(0,0,0,0.2)]"
                                aria-hidden="true"
                              />
                            )}

                            <span className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-background/80 border border-border-subtle">
                              <img
                                src={moduleIconUrl(m.number)}
                                alt=""
                                aria-hidden="true"
                                width={18}
                                height={18}
                                className="h-[18px] w-[18px] object-contain"
                              />
                            </span>

                            <div className="relative z-10 min-w-0 flex-1">
                              <span
                                className={`block font-mono text-[10px] ${
                                  active ? 'text-ember font-semibold' : 'text-muted'
                                }`}
                              >
                                0{m.number}
                              </span>
                              <span
                                className={`block text-[13.5px] truncate ${
                                  active ? 'font-semibold text-primary' : 'font-medium'
                                }`}
                              >
                                {m.title}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </nav>

                  {/* Counter + Expand/Collapse */}
                  <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-3 text-[12.5px]">
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      Module 0{currentStickyModule.number} / 0{course.modules.length}
                    </span>
                    <button
                      type="button"
                      onClick={toggleAllCurriculumWeeks}
                      className="tap font-medium text-link hover:underline cursor-pointer"
                    >
                      {allWeeksOpenAllModules ? 'Collapse weeks' : 'Expand all weeks'}
                    </button>
                  </div>
                </aside>

                {/* Right Sticky Stacking Card Deck */}
                <div ref={stackRef} className="md:col-span-8 relative pb-10">
                  {course.modules.map((mod, modIdx) => (
                    <React.Fragment key={mod.number}>
                      {/* Static anchor in flow so clicking any module always scrolls to its true stack position */}
                      <div
                        id={`module-${mod.number}`}
                        ref={(el) => {
                          anchorRefs.current[modIdx] = el;
                        }}
                        className="h-0 scroll-mt-32 md:scroll-mt-24"
                        aria-hidden="true"
                      />
                      <ModuleStackCard
                        mod={mod}
                        modIdx={modIdx}
                        total={course.modules.length}
                        isActive={activeModIdx === modIdx}
                        iconUrl={moduleIconUrl(mod.number)}
                        stackProgress={stackProgress}
                        openWeeks={openWeeks}
                        onToggleWeek={(code, current) =>
                          setOpenWeeks((prevMap) => ({ ...prevMap, [code]: !current }))
                        }
                      />
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2 · FINAL PROJECT (Clean Bento Grid) */}
          {sectionTab === 'projects' && (
            <motion.div
              key="tab-projects"
              initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(6px)' }}
              animate={{
                opacity: 1,
                transform: 'translateY(0px)',
                transition: { duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT },
              }}
              className="space-y-4 sm:space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
                {/* Tile 1 (5 cols): Capstone Selector */}
                <div className="md:col-span-5 rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle p-4 sm:p-5 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between px-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">
                      <Layers className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                      <span>Capstone options</span>
                    </span>
                    <span className="font-mono text-[10.5px] text-muted">Weeks 25–26</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2 flex-1">
                    {course.finalProject.options.map((opt, idx) => {
                      const active = activeOptionIdx === idx;
                      return (
                        <button
                          key={opt.option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveOptionIdx(idx)}
                          className={`tap group w-full text-left rounded-2xl px-4 py-3 border cursor-pointer transition-[background-color,border-color,color] duration-150 ${
                            active
                              ? 'bg-primary text-background border-primary'
                              : 'bg-background text-primary border-border-subtle hover:border-border'
                          }`}
                        >
                          <span
                            className={`block font-mono text-[10px] tracking-wider ${
                              active ? 'text-background/65' : 'text-muted'
                            }`}
                          >
                            {opt.option}
                          </span>
                          <span className="mt-0.5 block text-[14.5px] font-semibold leading-snug">
                            {opt.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tile 2 (7 cols · Dark Anchor): Active Option Spotlight */}
                <div className="md:col-span-7 surface-space lift-dark rounded-[24px] sm:rounded-[28px] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeOption.option}
                      initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(6px)' }}
                      animate={{
                        opacity: 1,
                        transform: 'translateY(0px)',
                        transition: { duration: reduceMotion ? 0 : 0.18, ease: EASE_OUT },
                      }}
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              transform: 'translateY(-4px)',
                              transition: { duration: 0.11, ease: EASE_OUT },
                            }
                      }
                      className="flex flex-col justify-between h-full"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-ember">
                          <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{activeOption.option}</span>
                        </span>

                        <h2 className="mt-2.5 text-[22px] sm:text-[26px] font-semibold tracking-[-0.024em] text-white leading-tight">
                          {activeOption.title}
                        </h2>
                        <p className="mt-2 text-[14.5px] text-white/75 leading-relaxed">
                          {activeOption.summary}
                        </p>

                        <ul className="mt-5 space-y-2">
                          {activeOption.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-start gap-2.5 text-[13.5px] text-white/90"
                            >
                              <Check
                                className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400"
                                aria-hidden="true"
                              />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ul
                        className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-1.5"
                        aria-label="Capstone stack"
                      >
                        {activeOption.stack
                          .split('·')
                          .map((s) => s.trim())
                          .filter(Boolean)
                          .map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full bg-white/[0.08] border border-white/12 px-2.5 py-0.5 font-mono text-[11px] text-white/85"
                            >
                              {tech}
                            </li>
                          ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Tile 3 (7 cols): Sprint Milestones */}
                <div className="md:col-span-7 rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">
                      <Target className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                      <span>Milestones</span>
                    </span>
                    <span className="font-mono text-[10.5px] text-muted">Weeks 24–26</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {course.milestones.milestones.map((ms, idx) => {
                      const active = activeMilestoneIdx === idx;
                      return (
                        <button
                          key={ms.timing}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveMilestoneIdx(idx)}
                          className={`tap text-left rounded-2xl p-2.5 border cursor-pointer transition-[background-color,border-color,color] duration-150 ${
                            active
                              ? 'bg-primary text-background border-primary'
                              : 'bg-background text-primary border-border-subtle hover:border-border'
                          }`}
                        >
                          <span
                            className={`block font-mono text-[9.5px] uppercase tracking-wider truncate ${
                              active ? 'text-background/70' : 'text-muted'
                            }`}
                          >
                            {ms.timing}
                          </span>
                          <span className="mt-1 block text-[12px] font-semibold leading-tight">
                            {ms.phase}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="rounded-xl bg-background border border-border-subtle px-4 py-3 text-[13.5px] text-primary leading-snug">
                    {activeMilestone.detail}
                  </p>
                </div>

                {/* Tile 4 (5 cols): Assessment Rubric */}
                <div className="md:col-span-5 rounded-[24px] sm:rounded-[28px] bg-surface border border-border-subtle p-5 sm:p-6 flex flex-col justify-between">
                  <h3 className="text-[15px] font-semibold text-primary mb-3.5">
                    Assessment rubric
                  </h3>

                  <ul className="space-y-2.5">
                    {course.milestones.rubric.map((r, idx) => {
                      const highlighted = activeRubricIdx === idx;
                      return (
                        <li key={r.label}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveRubricIdx(idx)}
                            onMouseLeave={() => setActiveRubricIdx(null)}
                            onFocus={() => setActiveRubricIdx(idx)}
                            onBlur={() => setActiveRubricIdx(null)}
                            onClick={() => setActiveRubricIdx(highlighted ? null : idx)}
                            className="w-full text-left cursor-pointer"
                          >
                            <div className="flex justify-between text-[13px] mb-1">
                              <span
                                className={
                                  highlighted ? 'text-primary font-medium' : 'text-secondary'
                                }
                              >
                                {r.label}
                              </span>
                              <span
                                className={`font-mono text-[11.5px] tabular-nums ${
                                  highlighted ? 'text-ember font-semibold' : 'text-primary'
                                }`}
                              >
                                {r.weight}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                              <motion.div
                                initial={reduceMotion ? false : { scaleX: 0 }}
                                animate={{ scaleX: r.weight / 100 }}
                                transition={{
                                  duration: reduceMotion ? 0 : 0.45,
                                  delay: reduceMotion ? 0 : idx * 0.04,
                                  ease: EASE_OUT,
                                }}
                                style={{ width: '100%' }}
                                className={`h-full origin-left rounded-full transition-colors duration-150 ${
                                  highlighted ? 'bg-ember' : 'bg-primary'
                                }`}
                              />
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <p className="text-[12.5px] text-muted px-1">{course.finalProject.note}</p>
            </motion.div>
          )}

          {/* TAB 3 · INTERNSHIP */}
          {sectionTab === 'internship' && (
            <motion.div
              key="tab-internship"
              initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(6px)' }}
              animate={{
                opacity: 1,
                transform: 'translateY(0px)',
                transition: { duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT },
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {course.internship.tracks.map((tr, idx) => (
                  <article
                    key={tr.code}
                    className="rounded-[22px] bg-surface border border-border-subtle p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <img
                        src={trackIconUrl(idx)}
                        alt=""
                        aria-hidden="true"
                        width={40}
                        height={40}
                        loading="lazy"
                        className="h-10 w-10 object-contain"
                      />
                      <span className="font-mono text-[10.5px] text-muted uppercase tracking-wider">
                        {tr.code}
                      </span>
                    </div>
                    <h3 className="text-[17px] font-semibold text-primary">{tr.title}</h3>
                    <p className="mt-1.5 text-[13.5px] text-secondary leading-snug">{tr.summary}</p>
                  </article>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
                <div className="lg:col-span-7 rounded-[22px] bg-surface border border-border-subtle p-5 sm:p-6">
                  <h3 className="text-[15px] font-semibold text-primary mb-3.5">Work plan</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
                    {course.workPlan.stages.map((st, idx) => {
                      const active = activeStageIdx === idx;
                      return (
                        <button
                          key={st.step}
                          type="button"
                          onClick={() => setActiveStageIdx(idx)}
                          className={`tap text-left rounded-xl p-3 border cursor-pointer ${
                            active
                              ? 'bg-primary text-background border-primary'
                              : 'bg-background text-primary border-border-subtle hover:border-border'
                          }`}
                        >
                          <span
                            className={`block font-mono text-[10px] ${
                              active ? 'text-background/65' : 'text-muted'
                            }`}
                          >
                            {st.step}
                          </span>
                          <span className="mt-0.5 block text-[13px] font-medium leading-tight">
                            {st.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-background border border-border-subtle p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <p className="text-[13.5px] text-secondary leading-snug">
                      {activeStage.detail}
                    </p>
                    <span className="font-mono text-[11px] text-muted shrink-0">
                      {activeStage.output}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-[22px] bg-surface border border-border-subtle p-5 sm:p-6">
                  <h3 className="text-[15px] font-semibold text-primary mb-3.5">Evaluation</h3>
                  <ul className="space-y-2.5">
                    {course.workPlan.evaluation.map((ev) => (
                      <li key={ev.label}>
                        <div className="flex justify-between text-[13px] mb-1">
                          <span className="text-secondary">{ev.label}</span>
                          <span className="font-mono text-[11.5px] text-primary tabular-nums">
                            {ev.weight}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${ev.weight}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-muted px-1">
                <span>
                  <strong className="font-medium text-primary">Practise:</strong>{' '}
                  {course.internship.practise.map((p) => p.skill).join(' · ')}
                </span>
                <span>{course.internship.howToJoin.join(' → ')}</span>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* 03 · Certificates & Info */}
      <section
        id="certificates-info"
        className="bg-background py-12 sm:py-16 px-4 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-[1080px] mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.024em] text-primary">
                Certificates &amp; info
              </h2>
              <p className="mt-1 text-[14px] text-secondary">
                Dual QR-verified certificates, PDF brochures, and weekly pace.
              </p>
            </div>
            <Link to="/verify" className="link-chevron text-[14px] shrink-0">
              Verify a certificate
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {[
              {
                key: 'course',
                title: 'Course Completion Certificate',
                preview: `/assets/certificates/previews/${course.slug}-course.webp`,
                reqs: course.certification.courseRequirements,
              },
              {
                key: 'internship',
                title: 'Internship Certificate',
                preview: `/assets/certificates/previews/${course.slug}-internship.webp`,
                reqs: course.certification.internshipRequirements,
              },
            ].map((cert) => (
              <article
                key={cert.key}
                className="rounded-[22px] bg-surface border border-border-subtle p-5 space-y-3.5"
              >
                <div className="relative overflow-hidden rounded-xl border border-border bg-white">
                  <img
                    src={cert.preview}
                    alt={`${course.title} ${cert.title} blurred preview`}
                    width={900}
                    height={532}
                    loading="lazy"
                    className="w-full h-auto block select-none"
                  />
                  <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-900/90 text-white px-3 py-1 text-[11.5px] font-medium">
                    Sample preview
                  </span>
                </div>

                <div>
                  <h3 className="text-[16px] font-semibold text-primary">{cert.title}</h3>
                  <p className="mt-1 text-[12.5px] text-secondary">
                    {cert.reqs.map((r) => r.label).join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-[22px] bg-surface border border-border-subtle p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-[13px] font-medium text-primary">
              {course.certification.issuanceFlow.join(' → ')}
            </p>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href={course.brochure.darkUrl}
                download={downloadName('dark')}
                className="tap inline-flex items-center gap-1.5 rounded-full bg-primary text-background px-4 py-2 text-[12.5px] font-medium hover:opacity-90"
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dark PDF ({course.brochure.darkSizeMb} MB)</span>
              </a>
              <a
                href={course.brochure.printUrl}
                download={downloadName('print')}
                className="tap inline-flex items-center gap-1.5 rounded-full bg-background border border-border px-4 py-2 text-[12.5px] font-medium text-primary hover:bg-surface-hover"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print PDF ({course.brochure.printSizeMb} MB)</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            <div className="lg:col-span-5 rounded-[22px] bg-surface border border-border-subtle p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-[15px] font-semibold text-primary">Weekly pace</h3>
                  <span className="font-mono text-[11px] text-muted">9–10 hrs / wk</span>
                </div>

                <div className="flex h-2 w-full rounded-full overflow-hidden gap-0.5 mb-3">
                  {course.delivery.weeklyRhythm.map((item, idx) => {
                    const selected = activeRhythmIdx === idx;
                    return (
                      <button
                        key={item.phase}
                        type="button"
                        aria-label={`${item.phase}: ${item.hours}`}
                        onClick={() => setActiveRhythmIdx(idx)}
                        className={`cursor-pointer transition-opacity duration-150 ${
                          idx === 2 ? 'bg-ember' : 'bg-primary'
                        } ${selected ? 'opacity-100' : 'opacity-30 hover:opacity-65'}`}
                        style={{ width: `${((rhythmWeights[idx] ?? 2) / rhythmTotal) * 100}%` }}
                      />
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-1.5 mb-3">
                  {course.delivery.weeklyRhythm.map((item, idx) => {
                    const selected = activeRhythmIdx === idx;
                    return (
                      <button
                        key={item.phase}
                        type="button"
                        onClick={() => setActiveRhythmIdx(idx)}
                        className={`tap flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left border cursor-pointer ${
                          selected
                            ? 'bg-primary text-background border-primary'
                            : 'bg-background text-primary border-border-subtle hover:border-border'
                        }`}
                      >
                        <span className="text-[12.5px] font-medium">{item.phase}</span>
                        <span
                          className={`font-mono text-[10.5px] ${
                            selected ? 'text-background/70' : 'text-muted'
                          }`}
                        >
                          {item.hours}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-[13px] text-secondary leading-snug">{activeRhythm.detail}</p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[22px] bg-surface border border-border-subtle p-5 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-[15px] font-semibold text-primary mb-3">Tools</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {keyTools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full bg-background border border-border-subtle px-3 py-1 text-[12.5px] text-primary"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="pt-3 border-t border-border-subtle text-[12px] text-muted">
                Build loop: {course.delivery.buildLoop.join(' → ')}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Expandable
              title={`Before Week 1 (${checkedCount}/${course.gettingReady.checklist.length} ready)`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-[13.5px]">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-muted mb-2">
                    Setup checklist (tap to check off)
                  </p>
                  <ul className="space-y-2">
                    {course.gettingReady.checklist.map((item) => {
                      const done = Boolean(checkedPrep[item]);
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() =>
                              setCheckedPrep((prevMap) => ({ ...prevMap, [item]: !done }))
                            }
                            className="tap flex items-start gap-2.5 text-left cursor-pointer"
                          >
                            <span
                              className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors ${
                                done
                                  ? 'bg-primary border-primary text-background'
                                  : 'bg-background border-border'
                              }`}
                            >
                              {done && <Check className="w-3 h-3" aria-hidden="true" />}
                            </span>
                            <span className={done ? 'line-through text-muted' : 'text-secondary'}>
                              {item}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-muted mb-2">
                    Habits that make the difference
                  </p>
                  <ul className="space-y-1.5 text-secondary">
                    {course.gettingReady.habits.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Expandable>

            <Expandable title="Career support & interview revision topics">
              <div className="space-y-4 text-[13.5px]">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.career.cards.map((c) => (
                    <li
                      key={c.eyebrow}
                      className="rounded-xl bg-background p-3.5 border border-border-subtle"
                    >
                      <span className="block font-medium text-primary">{c.title}</span>
                      <span className="block text-[12.5px] text-secondary mt-0.5">{c.detail}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-1.5 text-secondary">
                  {course.career.interviewTopics.map((tp) => (
                    <li key={tp.area}>
                      <strong className="font-medium text-primary">{tp.area}:</strong> {tp.items}
                    </li>
                  ))}
                </ul>
              </div>
            </Expandable>
          </div>
        </div>
      </section>

      {/* 04 · Quiet CTA & Prev / Next */}
      <section className="surface-canvas py-12 sm:py-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1080px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-10 border-b border-border-subtle">
            <div>
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.024em] text-primary">
                Ready for {course.title}?
              </h2>
              <p className="mt-1 text-[14.5px] text-secondary">
                Apply for the next cohort or ask about batch timings.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={`/internships/apply/${course.slug}`}
                className="btn-pill-primary text-[15px] px-6 py-2.5"
              >
                Apply now
              </Link>
              <a
                href={whatsappLink(
                  `Hi GRAVIT, I have a question about the ${course.title} (${course.code}) course.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="link-chevron text-[14.5px] min-h-[44px]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to={`/internships/courses/${prev.slug}`}
              className="tap group rounded-2xl bg-surface hover:bg-surface-hover border border-border-subtle p-4 flex items-center gap-3 min-w-0"
            >
              <ArrowLeft
                className="w-4 h-4 text-muted shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <img
                src={prev.icon}
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                loading="lazy"
                className="h-8 w-8 object-contain shrink-0"
              />
              <div className="min-w-0">
                <span className="block text-[11px] text-muted">Previous</span>
                <span className="block text-[14.5px] font-semibold text-primary truncate">
                  {prev.title}
                </span>
              </div>
            </Link>

            <Link
              to={`/internships/courses/${next.slug}`}
              className="tap group rounded-2xl bg-surface hover:bg-surface-hover border border-border-subtle p-4 flex items-center justify-end gap-3 text-right min-w-0"
            >
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] text-muted">Next</span>
                <span className="block text-[14.5px] font-semibold text-primary truncate">
                  {next.title}
                </span>
              </div>
              <img
                src={next.icon}
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                loading="lazy"
                className="h-8 w-8 object-contain shrink-0"
              />
              <ArrowRight
                className="w-4 h-4 text-muted shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <BrochureModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={course.title}
        code={course.code}
        brochure={course.brochure}
        initialEdition={modalEdition}
      />
    </div>
  );
}

import { Fragment, useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Moon,
  Printer,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { BrochureMeta } from '../../config/internships';
import { getPdfJs } from '../../lib/certificatePdf';

export type BrochureEdition = 'dark' | 'print';

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  code: string;
  brochure: BrochureMeta;
  initialEdition?: BrochureEdition;
}

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const ZOOM_STEPS = [0.75, 1, 1.25, 1.5] as const;

interface BrochurePageProps {
  pdfDoc: PDFDocumentProxy | null;
  pageNumber: number;
  targetWidth: number;
  pageAspect: number;
  edition: BrochureEdition;
  coverUrl?: string;
  scrollRootRef: RefObject<HTMLDivElement | null>;
  registerPageRef: (pageNumber: number, el: HTMLDivElement | null) => void;
}

function BrochurePage({
  pdfDoc,
  pageNumber,
  targetWidth,
  pageAspect,
  edition,
  coverUrl,
  scrollRootRef,
  registerPageRef,
}: BrochurePageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
  const [hasRendered, setHasRendered] = useState(false);

  const setRefs = useCallback(
    (el: HTMLDivElement | null) => {
      hostRef.current = el;
      registerPageRef(pageNumber, el);
    },
    [pageNumber, registerPageRef]
  );

  // Trigger lazy rendering before the page enters the scrollable viewport
  useEffect(() => {
    if (pageNumber <= 2) {
      setShouldRender(true);
      return;
    }
    const el = hostRef.current;
    const root = scrollRootRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShouldRender(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          io.disconnect();
        }
      },
      { root, rootMargin: '700px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pageNumber, scrollRootRef]);

  // Reset rendered state whenever the underlying PDF document swaps
  useEffect(() => {
    setHasRendered(false);
    if (pageNumber > 2) setShouldRender(false);
  }, [pdfDoc, pageNumber]);

  // Render this PDF page onto its HiDPI canvas
  useEffect(() => {
    if (!pdfDoc || !shouldRender) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    (async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssWidth = Math.max(260, targetWidth);
        const scale = (cssWidth * dpr) / baseViewport.width;
        const viewport = page.getViewport({ scale });

        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);

        const ctx = canvas.getContext('2d');
        if (!ctx || cancelled) return;

        renderTask = page.render({ canvasContext: ctx, viewport });
        await renderTask.promise;
        if (!cancelled) {
          setHasRendered(true);
        }
      } catch (err) {
        if (
          err &&
          typeof err === 'object' &&
          'name' in err &&
          (err as { name?: string }).name === 'RenderingCancelledException'
        ) {
          return;
        }
      }
    })();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, pageNumber, shouldRender, targetWidth]);

  const paperBg = edition === 'dark' ? 'bg-[#0C0D12]' : 'bg-white';

  return (
    <div
      ref={setRefs}
      data-page={pageNumber}
      style={{ width: `${targetWidth}px`, aspectRatio: String(pageAspect) }}
      className={`relative mx-auto shrink-0 rounded-xl overflow-hidden shadow-[0_18px_48px_-16px_rgba(0,0,0,0.55)] ring-1 ring-white/12 ${paperBg}`}
    >
      {/* Instant WebP cover fallback for Page 1 until canvas finishes painting */}
      {pageNumber === 1 && coverUrl && !hasRendered && (
        <img
          src={coverUrl}
          alt="Brochure cover preview"
          className="absolute inset-0 w-full h-full object-cover block"
        />
      )}

      {/* Subtle placeholder for unrendered pages */}
      {!hasRendered && (pageNumber > 1 || !coverUrl) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/45">
          <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Page {pageNumber}
          </span>
        </div>
      )}

      <canvas
        ref={canvasRef}
        aria-label={`Brochure page ${pageNumber}`}
        className={`relative z-10 block w-full h-full transition-opacity duration-200 ${
          hasRendered ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function BrochureModal({
  open,
  onClose,
  title,
  code,
  brochure,
  initialEdition = 'dark',
}: BrochureModalProps) {
  const [edition, setEdition] = useState<BrochureEdition>(initialEdition);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(brochure.pages);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoomIdx, setZoomIdx] = useState<number>(1);
  const [baseWidth, setBaseWidth] = useState<number>(740);
  const [pageAspect, setPageAspect] = useState<number>(640 / 905);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const reduceMotion = useReducedMotion();
  const scrollRootRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const manualJumpUntilRef = useRef<number>(0);

  const zoom = ZOOM_STEPS[zoomIdx] ?? 1;
  const activeUrl = edition === 'dark' ? brochure.darkUrl : brochure.printUrl;
  const activeCover = edition === 'dark' ? brochure.darkCover : brochure.printCover;
  const activeSize = edition === 'dark' ? brochure.darkSizeMb : brochure.printSizeMb;
  const fileName = `${title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')}-GRAVIT-${
    edition === 'dark' ? 'Dark' : 'Print'
  }-Brochure.pdf`;

  useEffect(() => {
    setEdition(initialEdition);
    setZoomIdx(1);
    setCurrentPage(1);
  }, [initialEdition, open]);

  // Measure the scrollable viewport to fit pages cleanly without horizontal overflow at 100% zoom
  useEffect(() => {
    if (!open) return;
    const root = scrollRootRef.current;
    if (!root) return;

    const updateWidth = () => {
      const inner = Math.max(260, root.clientWidth - (window.innerWidth < 640 ? 24 : 56));
      setBaseWidth(Math.min(760, inner));
    };

    updateWidth();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth, { passive: true });
      return () => window.removeEventListener('resize', updateWidth);
    }

    const ro = new ResizeObserver(updateWidth);
    ro.observe(root);
    return () => ro.disconnect();
  }, [open]);

  // Fetch and parse the PDF with pdfjs-dist (works across all browsers & webviews without iframe PDF plugins)
  useEffect(() => {
    if (!open) {
      setPdfDoc(null);
      setIsLoading(false);
      setLoadError(null);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    let loadedDoc: PDFDocumentProxy | null = null;

    setIsLoading(true);
    setLoadError(null);
    setPdfDoc(null);
    setNumPages(brochure.pages);
    setCurrentPage(1);
    if (scrollRootRef.current) {
      scrollRootRef.current.scrollTop = 0;
    }

    (async () => {
      try {
        const res = await fetch(activeUrl, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Unable to load brochure PDF (${res.status})`);
        }
        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        const pdfjsLib = await getPdfJs();
        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        const doc = await loadingTask.promise;
        if (cancelled) {
          doc.destroy().catch(() => {});
          return;
        }
        loadedDoc = doc;

        const firstPage = await doc.getPage(1);
        if (cancelled) return;
        const firstViewport = firstPage.getViewport({ scale: 1 });
        if (firstViewport.height > 0) {
          setPageAspect(firstViewport.width / firstViewport.height);
        }

        setNumPages(doc.numPages);
        setPdfDoc(doc);
        setIsLoading(false);
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setIsLoading(false);
        setLoadError(err instanceof Error ? err.message : 'Unable to preview brochure PDF.');
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
      loadedDoc?.destroy().catch(() => {});
    };
  }, [open, activeUrl, brochure.pages]);

  const registerPageRef = useCallback((pageNum: number, el: HTMLDivElement | null) => {
    if (el) pageRefs.current.set(pageNum, el);
    else pageRefs.current.delete(pageNum);
  }, []);

  // Track which page is currently centered in the reader viewport
  useEffect(() => {
    if (!open || !pdfDoc) return;
    const root = scrollRootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const ratios = new Map<number, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const pageNum = Number((entry.target as HTMLElement).dataset.page);
          if (!Number.isNaN(pageNum)) {
            ratios.set(pageNum, entry.intersectionRatio);
          }
        }
        let bestPage = 1;
        let bestRatio = -1;
        for (const [pageNum, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestPage = pageNum;
          }
        }
        if (bestRatio > 0 && Date.now() >= manualJumpUntilRef.current) {
          setCurrentPage(bestPage);
        }
      },
      { root, threshold: [0.1, 0.35, 0.65, 0.9] }
    );

    for (const el of pageRefs.current.values()) {
      io.observe(el);
    }
    return () => io.disconnect();
  }, [open, pdfDoc, numPages]);

  const jumpToPage = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(1, Math.min(numPages, targetPage));
      manualJumpUntilRef.current = Date.now() + 500;
      setCurrentPage(clamped);
      const root = scrollRootRef.current;
      const el = pageRefs.current.get(clamped);
      if (root && el) {
        const targetTop = Math.max(
          0,
          root.scrollTop + el.getBoundingClientRect().top - root.getBoundingClientRect().top - 20
        );
        root.scrollTo({
          top: targetTop,
          behavior: reduceMotion ? 'auto' : 'smooth',
        });
      }
    },
    [numPages, reduceMotion]
  );

  // Body scroll lock + keyboard shortcuts (Escape, Prev/Next page)
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        jumpToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        jumpToPage(currentPage - 1);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, currentPage, jumpToPage]);

  if (typeof document === 'undefined') return null;

  const targetPageWidth = Math.round(baseWidth * zoom);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} ${edition === 'dark' ? 'Dark' : 'Print'} Edition Brochure`}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT } }}
          exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.14, ease: EASE_OUT } }}
          className="fixed inset-0 z-[1100] flex items-center justify-center p-2 sm:p-5 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, transform: 'scale(0.96) translateY(8px)' }}
            animate={{
              opacity: 1,
              transform: 'scale(1) translateY(0px)',
              transition: { duration: reduceMotion ? 0 : 0.24, ease: EASE_OUT },
            }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    transform: 'scale(0.97) translateY(4px)',
                    transition: { duration: 0.15, ease: EASE_OUT },
                  }
            }
            onClick={(e) => e.stopPropagation()}
            style={{ transformOrigin: 'center' }}
            className="w-full max-w-[1160px] h-[92svh] rounded-[24px] sm:rounded-[28px] bg-background border border-border overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Header Bar */}
            <div className="shrink-0 px-4 sm:px-6 py-3 sm:py-3.5 bg-surface border-b border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <div className="flex items-center justify-between gap-3 min-w-0">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-background border border-border-subtle text-primary">
                    <FileText className="w-4 h-4 text-ember" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">
                        {code} · {numPages} Pages
                      </span>
                      <span className="hidden sm:inline font-mono text-[10.5px] text-muted">
                        · {activeSize.toFixed(1)} MB PDF
                      </span>
                    </div>
                    <h2 className="text-[15px] sm:text-[16px] font-semibold tracking-[-0.018em] text-primary truncate">
                      {title} Brochure
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close brochure preview"
                  className="sm:hidden tap grid h-9 w-9 shrink-0 place-items-center rounded-full bg-background border border-border-subtle text-secondary hover:text-primary hover:bg-surface-hover cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                {/* Edition Toggle */}
                <div
                  role="tablist"
                  aria-label="Brochure edition"
                  className="inline-flex items-center rounded-full bg-background border border-border-subtle p-0.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={edition === 'dark'}
                    onClick={() => setEdition('dark')}
                    className={`tap inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium cursor-pointer ${
                      edition === 'dark'
                        ? 'bg-primary text-background'
                        : 'text-secondary hover:text-primary'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dark</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={edition === 'print'}
                    onClick={() => setEdition('print')}
                    className={`tap inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium cursor-pointer ${
                      edition === 'print'
                        ? 'bg-primary text-background'
                        : 'text-secondary hover:text-primary'
                    }`}
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Print</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <a
                    href={activeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap inline-flex items-center gap-1.5 rounded-full bg-background border border-border px-3 sm:px-3.5 py-2 text-[12px] font-medium text-primary hover:bg-surface-hover"
                    aria-label="Open PDF in new tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Open tab</span>
                  </a>

                  <a
                    href={activeUrl}
                    download={fileName}
                    className="tap inline-flex items-center gap-1.5 rounded-full bg-primary text-background px-3.5 sm:px-4 py-2 text-[12px] font-medium hover:opacity-90"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close brochure preview"
                    className="hidden sm:grid tap h-9 w-9 place-items-center rounded-full bg-background border border-border-subtle text-secondary hover:text-primary hover:bg-surface-hover cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Reader Toolbar: Page Counter & Zoom */}
            <div className="shrink-0 px-4 sm:px-6 py-2 bg-surface/85 border-b border-border-subtle flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => jumpToPage(currentPage - 1)}
                  disabled={currentPage <= 1 || isLoading}
                  aria-label="Previous page"
                  className="tap grid h-7 w-7 place-items-center rounded-full bg-background border border-border-subtle text-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="px-2 font-mono text-[11.5px] text-primary tabular-nums">
                  Page {currentPage} / {numPages}
                </span>
                <button
                  type="button"
                  onClick={() => jumpToPage(currentPage + 1)}
                  disabled={currentPage >= numPages || isLoading}
                  aria-label="Next page"
                  className="tap grid h-7 w-7 place-items-center rounded-full bg-background border border-border-subtle text-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomIdx((i) => Math.max(0, i - 1))}
                  disabled={zoomIdx <= 0}
                  aria-label="Zoom out"
                  className="tap grid h-7 w-7 place-items-center rounded-full bg-background border border-border-subtle text-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomIdx(1)}
                  aria-label="Reset zoom to 100%"
                  className="tap px-2 py-1 rounded-full bg-background border border-border-subtle font-mono text-[11px] text-primary tabular-nums cursor-pointer hover:bg-surface-hover"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  onClick={() => setZoomIdx((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))}
                  disabled={zoomIdx >= ZOOM_STEPS.length - 1}
                  aria-label="Zoom in"
                  className="tap grid h-7 w-7 place-items-center rounded-full bg-background border border-border-subtle text-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Multi-Page PDF Canvas Viewport */}
            <div
              ref={scrollRootRef}
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overflow-x-auto bg-neutral-900/95 px-3 sm:px-6 py-5 sm:py-7"
            >
              {loadError ? (
                <div className="mx-auto max-w-md rounded-2xl bg-surface border border-border p-6 text-center space-y-4 my-6">
                  <img
                    src={activeCover}
                    alt={`${title} brochure cover`}
                    className="mx-auto w-44 rounded-lg border border-border shadow-md"
                  />
                  <div>
                    <p className="text-[15px] font-semibold text-primary">
                      Could not render inline preview
                    </p>
                    <p className="mt-1 text-[13px] text-secondary">{loadError}</p>
                  </div>
                  <div className="flex items-center justify-center gap-2.5">
                    <a
                      href={activeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap inline-flex items-center gap-1.5 rounded-full bg-background border border-border px-4 py-2 text-[12.5px] font-medium text-primary"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open tab</span>
                    </a>
                    <a
                      href={activeUrl}
                      download={fileName}
                      className="tap inline-flex items-center gap-1.5 rounded-full bg-primary text-background px-4 py-2 text-[12.5px] font-medium"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              ) : isLoading && !pdfDoc ? (
                <div className="space-y-5">
                  <div
                    style={{ width: `${targetPageWidth}px`, aspectRatio: String(pageAspect) }}
                    className="relative mx-auto max-w-full rounded-xl overflow-hidden shadow-[0_18px_48px_-16px_rgba(0,0,0,0.55)] ring-1 ring-white/12"
                  >
                    <img
                      src={activeCover}
                      alt={`${title} ${edition} brochure cover`}
                      className="w-full h-full object-cover block"
                    />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-black/80 text-white px-3.5 py-1.5 text-[12px] font-medium backdrop-blur-md border border-white/15">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-ember" aria-hidden="true" />
                      <span>Loading {brochure.pages}-page PDF…</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
                    <Fragment key={`${activeUrl}-${pageNum}`}>
                      <BrochurePage
                        pdfDoc={pdfDoc}
                        pageNumber={pageNum}
                        targetWidth={targetPageWidth}
                        pageAspect={pageAspect}
                        edition={edition}
                        coverUrl={pageNum === 1 ? activeCover : undefined}
                        scrollRootRef={scrollRootRef}
                        registerPageRef={registerPageRef}
                      />
                    </Fragment>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

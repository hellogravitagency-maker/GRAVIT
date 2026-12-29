import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../../config/work';

interface GalleryLightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export default function GalleryLightbox({
  items,
  index,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const current = items[index];
  const total = items.length;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % total);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + total) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, total, onClose, onNavigate]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0F]/92 p-4 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Top chrome */}
      <div
        className="mb-4 flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/90">
            {current.viewport}
          </span>
          <span className="font-mono text-xs text-white/60">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close screenshot viewer"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <X size={18} />
        </button>
      </div>

      {/* Image stage */}
      <div
        className="relative flex w-full max-w-6xl flex-1 items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((index - 1 + total) % total)}
            aria-label="Previous screenshot"
            className="hidden sm:flex absolute left-0 z-10 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0A0A0F]"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        <img
          src={current.src}
          alt={current.alt}
          className={`max-h-[72vh] w-auto rounded-2xl border border-white/10 bg-[#14141A] shadow-2xl object-contain ${
            current.viewport === 'mobile' ? 'max-w-[340px]' : 'max-w-full sm:max-w-[88%]'
          }`}
        />

        {total > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((index + 1) % total)}
            aria-label="Next screenshot"
            className="hidden sm:flex absolute right-0 z-10 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0A0A0F]"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {/* Caption & mobile nav */}
      <div
        className="mt-4 flex w-full max-w-4xl flex-col items-center gap-3 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm sm:text-base text-white/90">{current.caption}</p>
        {total > 1 && (
          <div className="flex sm:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate((index - 1 + total) % total)}
              aria-label="Previous screenshot"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((index + 1) % total)}
              aria-label="Next screenshot"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

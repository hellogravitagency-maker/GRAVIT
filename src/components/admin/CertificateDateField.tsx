import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const YEAR_OPTIONS = Array.from({ length: 16 }, (_, i) => 2020 + i);

export function formatCertificateDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  });
}

export function parseCertificateDate(raw?: string | null): Date | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim();

  // ISO YYYY-MM-DD
  const iso = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (iso) {
    const d = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]), 12, 0, 0);
    return Number.isNaN(d.getTime()) ? null : d;
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const dmy = trimmed.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dmy) {
    const d = new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]), 12, 0, 0);
    return Number.isNaN(d.getTime()) ? null : d;
  }

  const parsed = new Date(`${trimmed} 12:00:00`);
  if (!Number.isNaN(parsed.getTime())) {
    return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate(), 12, 0, 0);
  }

  const fallback = new Date(trimmed);
  if (!Number.isNaN(fallback.getTime())) {
    return new Date(fallback.getFullYear(), fallback.getMonth(), fallback.getDate(), 12, 0, 0);
  }
  return null;
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function addDays(base: Date, days: number): Date {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate(), 12, 0, 0);
  next.setDate(next.getDate() + days);
  return next;
}

export interface CertificateDateFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (nextValue: string) => void;
  mode: 'start' | 'end' | 'issue';
  referenceDate?: string;
  recommendedDuration?: string;
  align?: 'left' | 'right';
  required?: boolean;
}

export default function CertificateDateField({
  id,
  label,
  value,
  onChange,
  mode,
  referenceDate,
  recommendedDuration,
  align = 'left',
  required = false,
}: CertificateDateFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const selectedDate = useMemo(() => parseCertificateDate(value), [value]);
  const refDateObj = useMemo(() => parseCertificateDate(referenceDate), [referenceDate]);
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
  }, []);

  const [viewYear, setViewYear] = useState<number>(
    () => (selectedDate || refDateObj || today).getFullYear()
  );
  const [viewMonth, setViewMonth] = useState<number>(
    () => (selectedDate || refDateObj || today).getMonth()
  );

  // Sync calendar view when dropdown opens or value changes externally (e.g. reissue)
  useEffect(() => {
    if (open) {
      const target = selectedDate || refDateObj || today;
      setViewYear(target.getFullYear());
      setViewMonth(target.getMonth());
    }
  }, [open, selectedDate, refDateObj, today]);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number; date: Date } | null> = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, date: new Date(viewYear, viewMonth, d, 12, 0, 0) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const selectDate = (d: Date, closeAfter = true) => {
    onChange(formatCertificateDate(d));
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
    if (closeAfter) setOpen(false);
  };

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1, 12, 0, 0);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const quickPresets = useMemo(() => {
    const base = refDateObj || selectedDate || today;
    if (mode === 'start') {
      return [
        { label: 'Today', date: today, highlight: false },
        {
          label: '1st of Month',
          date: new Date(viewYear, viewMonth, 1, 12, 0, 0),
          highlight: false,
        },
        {
          label: '15th of Month',
          date: new Date(viewYear, viewMonth, 15, 12, 0, 0),
          highlight: false,
        },
      ];
    }
    if (mode === 'end') {
      const rec = (recommendedDuration || '').toLowerCase();
      return [
        { label: '+4 Weeks', date: addDays(base, 28), highlight: rec.includes('4') },
        { label: '+6 Weeks', date: addDays(base, 42), highlight: rec.includes('6') },
        { label: '+8 Weeks', date: addDays(base, 56), highlight: rec.includes('8') },
        { label: '+12 Weeks', date: addDays(base, 84), highlight: rec.includes('12') },
      ];
    }
    return [
      { label: 'Today', date: today, highlight: false },
      { label: 'Completion', date: base, highlight: true },
      { label: '+3 Days', date: addDays(base, 3), highlight: false },
      { label: '+5 Days', date: addDays(base, 5), highlight: false },
    ];
  }, [mode, refDateObj, selectedDate, today, viewYear, viewMonth, recommendedDuration]);

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={id} className="block text-[11px] font-medium text-secondary mb-1.5">
        {label} {required ? '*' : ''}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between gap-2 rounded-xl bg-background border px-3 py-2.5 text-xs text-primary text-left outline-none transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-ember ${
          open ? 'border-primary ring-2 ring-ember/25' : 'border-border hover:border-primary/45'
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          <Calendar className="w-3.5 h-3.5 text-muted shrink-0" aria-hidden="true" />
          <span className={`truncate font-medium ${value.trim() ? 'text-primary' : 'text-muted/60'}`}>
            {value.trim() || 'Select date'}
          </span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-muted shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-primary' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`${label} picker`}
          className={`absolute z-40 mt-1.5 w-[304px] max-w-[calc(100vw-2rem)] rounded-2xl bg-surface border border-border shadow-xl p-3.5 space-y-3 ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {/* Month / Year Dropdown Navigation */}
          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="h-7 w-7 rounded-lg bg-background border border-border-subtle hover:border-border flex items-center justify-center text-secondary hover:text-primary cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              <div className="relative flex-1 min-w-0">
                <select
                  aria-label="Month"
                  value={viewMonth}
                  onChange={(e) => setViewMonth(Number(e.target.value))}
                  className="w-full appearance-none rounded-lg bg-background border border-border-subtle hover:border-border pl-2.5 pr-6 py-1 text-[11px] font-medium text-primary outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-ember"
                >
                  {MONTHS.map((m, idx) => (
                    <option key={m} value={idx}>
                      {m}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3 h-3 text-muted absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="relative w-[72px] shrink-0">
                <select
                  aria-label="Year"
                  value={viewYear}
                  onChange={(e) => setViewYear(Number(e.target.value))}
                  className="w-full appearance-none rounded-lg bg-background border border-border-subtle hover:border-border pl-2 pr-5 py-1 font-mono text-[11px] font-medium text-primary outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-ember"
                >
                  {YEAR_OPTIONS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3 h-3 text-muted absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="h-7 w-7 rounded-lg bg-background border border-border-subtle hover:border-border flex items-center justify-center text-secondary hover:text-primary cursor-pointer shrink-0"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-nowrap items-center gap-1">
            {quickPresets.map((preset) => {
              const active = isSameDay(selectedDate, preset.date);
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => selectDate(preset.date)}
                  className={`flex-1 whitespace-nowrap rounded-full px-2 py-1 text-[10.5px] font-medium text-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-primary text-background'
                      : preset.highlight
                        ? 'bg-ember/15 text-primary border border-ember/35 hover:bg-ember/25'
                        : 'bg-background text-secondary border border-border-subtle hover:text-primary hover:border-border'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Calendar Grid */}
          <div>
            <div className="grid grid-cols-7 gap-0.5 mb-1">
              {WEEKDAYS.map((wd) => (
                <div
                  key={wd}
                  className="text-center font-mono text-[10px] uppercase text-muted py-0.5"
                >
                  {wd}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-0.5">
              {calendarCells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} className="h-7" />;
                }
                const isSel = isSameDay(selectedDate, cell.date);
                const isToday = isSameDay(today, cell.date);
                const isRef = mode !== 'start' && isSameDay(refDateObj, cell.date);
                return (
                  <button
                    key={cell.day}
                    type="button"
                    onClick={() => selectDate(cell.date)}
                    className={`h-7 w-full rounded-lg text-[11px] font-medium transition-colors cursor-pointer flex items-center justify-center ${
                      isSel
                        ? 'bg-primary text-background font-semibold'
                        : isRef
                          ? 'bg-ember/15 text-primary ring-1 ring-ember/40 hover:bg-ember/25'
                          : isToday
                            ? 'bg-background text-primary ring-1 ring-border hover:bg-surface-hover'
                            : 'text-primary hover:bg-background'
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Manual text fallback */}
          <div className="pt-2 border-t border-border-subtle flex items-center gap-1.5">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Month DD, YYYY"
              aria-label={`Custom ${label}`}
              className="flex-1 min-w-0 rounded-lg bg-background border border-border-subtle px-2.5 py-1.5 text-[11px] text-primary outline-none focus-visible:ring-2 focus-visible:ring-ember"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-primary text-background px-2.5 py-1.5 text-[11px] font-medium hover:opacity-90 cursor-pointer shrink-0"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import { supabase } from '../../lib/supabase';
import { whatsappLink } from '../../config/products';
import { INTERNSHIP_TRACKS, type InternshipTrack } from '../../config/internships';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const applicationSchema = z.object({
  trackSlug: z.string().min(1, 'Please choose an internship track'),
  fullName: z.string().min(2, 'Full name (as printed on certificate) is required'),
  rollNo: z.string().min(2, 'College roll number is required'),
  email: z.string().min(1, 'Email address is required').email('Enter a valid email address'),
  whatsapp: z.string().min(7, 'Phone / WhatsApp number is required'),
  college: z.string().min(2, 'College or university name is required'),
  mode: z.string().min(1, 'Select preferred mode'),
  portfolioUrl: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^https?:\/\/.+/i.test(val),
      'Include https:// in your GitHub or portfolio link'
    ),
  notes: z.string().max(600, 'Keep notes under 600 characters').optional(),
  agree: z.boolean().refine((val) => val === true, 'Please accept the Privacy Policy'),
  _hp: z.string().optional(),
});

type ApplicationFormData = z.infer<typeof applicationSchema>;

interface SubmittedSummary {
  name: string;
  rollNo: string;
  college: string;
  trackTitle: string;
  trackCode: string;
}

export interface ApplicationDraftPreview {
  fullName: string;
  rollNo: string;
  college: string;
  mode: string;
}

interface InternshipApplyFormProps {
  activeTrack: InternshipTrack;
  onTrackChange: (slug: string) => void;
  onPreviewChange?: (preview: ApplicationDraftPreview) => void;
}

export default function InternshipApplyForm({
  activeTrack,
  onTrackChange,
  onPreviewChange,
}: InternshipApplyFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<SubmittedSummary | null>(null);
  const reduceMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      trackSlug: activeTrack.slug,
      mode: 'Remote',
      portfolioUrl: '',
      notes: '',
      agree: false,
      _hp: '',
    },
  });

  const watchedFullName = watch('fullName') || '';
  const watchedRollNo = watch('rollNo') || '';
  const watchedEmail = watch('email') || '';
  const watchedWhatsapp = watch('whatsapp') || '';
  const watchedCollege = watch('college') || '';
  const watchedMode = watch('mode') || 'Remote';
  const watchedAgree = Boolean(watch('agree'));

  useEffect(() => {
    setValue('trackSlug', activeTrack.slug);
  }, [activeTrack.slug, setValue]);

  useEffect(() => {
    onPreviewChange?.({
      fullName: watchedFullName.trim(),
      rollNo: watchedRollNo.trim().toUpperCase(),
      college: watchedCollege.trim(),
      mode: watchedMode,
    });
  }, [watchedFullName, watchedRollNo, watchedCollege, watchedMode, onPreviewChange]);

  const readyCount = useMemo(() => {
    let count = 1; // trackSlug is always selected
    if (watchedFullName.trim().length >= 2) count += 1;
    if (watchedRollNo.trim().length >= 2) count += 1;
    if (watchedEmail.includes('@') && watchedEmail.trim().length >= 5) count += 1;
    if (watchedWhatsapp.trim().length >= 7) count += 1;
    if (watchedCollege.trim().length >= 2) count += 1;
    if (watchedAgree) count += 1;
    return count;
  }, [
    watchedFullName,
    watchedRollNo,
    watchedEmail,
    watchedWhatsapp,
    watchedCollege,
    watchedAgree,
  ]);

  const progressRatio = readyCount / 7;

  const trackOptions = INTERNSHIP_TRACKS.map((t) => ({
    value: t.slug,
    label: `${t.code} · ${t.title} (${t.duration})`,
  }));

  const modeOptions = [
    { value: 'Remote', label: 'Remote (India / Global)' },
    { value: 'Hybrid · Bengaluru', label: 'Hybrid · Bengaluru Studio' },
  ];

  const trackField = register('trackSlug', {
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => {
      onTrackChange(e.target.value);
    },
  });

  const onSubmit = async (data: ApplicationFormData) => {
    const matchedTrack =
      INTERNSHIP_TRACKS.find((t) => t.slug === data.trackSlug) ?? activeTrack;
    const cleanRollNo = data.rollNo.trim().toUpperCase();
    const cleanName = data.fullName.trim();
    const cleanCollege = data.college.trim();

    if (data._hp) {
      setSubmittedSummary({
        name: cleanName,
        rollNo: cleanRollNo,
        college: cleanCollege,
        trackTitle: matchedTrack.title,
        trackCode: matchedTrack.code,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      // 1. Optional Supabase persistence (non-blocking if table/env isn't configured)
      if (supabase) {
        try {
          await supabase.from('internship_applications').insert([
            {
              full_name: cleanName,
              roll_no: cleanRollNo,
              email: data.email.trim(),
              whatsapp: data.whatsapp.trim(),
              college: cleanCollege,
              track_slug: matchedTrack.slug,
              track_code: matchedTrack.code,
              track_title: matchedTrack.title,
              mode: data.mode,
              portfolio_url: data.portfolioUrl?.trim() || null,
              notes: data.notes?.trim() || null,
            },
          ]);
        } catch {
          // Non-blocking fallback
        }
      }

      // 2. Web3Forms dispatch if key is available
      const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      if (web3FormsKey) {
        try {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              access_key: web3FormsKey,
              subject: `GRAVIT Internship Application · ${matchedTrack.code} · ${cleanName}`,
              from_name: 'GRAVIT Internships Portal',
              full_name: cleanName,
              roll_no: cleanRollNo,
              email: data.email.trim(),
              whatsapp: data.whatsapp.trim(),
              college: cleanCollege,
              track: `${matchedTrack.code} — ${matchedTrack.title}`,
              mode: data.mode,
              portfolio_url: data.portfolioUrl?.trim() || 'Not provided',
              notes: data.notes?.trim() || 'None',
            }),
          });
        } catch {
          // Non-blocking fallback
        }
      } else {
        await new Promise((r) => setTimeout(r, 450));
      }

      setSubmittedSummary({
        name: cleanName,
        rollNo: cleanRollNo,
        college: cleanCollege,
        trackTitle: matchedTrack.title,
        trackCode: matchedTrack.code,
      });

      reset({
        trackSlug: matchedTrack.slug,
        mode: 'Remote',
        fullName: '',
        rollNo: '',
        email: '',
        whatsapp: '',
        college: '',
        portfolioUrl: '',
        notes: '',
        agree: false,
        _hp: '',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {submittedSummary ? (
        <motion.div
          key="submitted"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE }}
          className="py-4 sm:py-6"
        >
          <Badge variant="live" dot className="mb-4">
            APPLICATION RECEIVED
          </Badge>

          <div className="flex items-center gap-3">
            <motion.div
              initial={reduceMotion ? false : { scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', duration: 0.45, bounce: 0.2 }}
              className="h-11 w-11 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0"
            >
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </motion.div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.024em] text-primary">
              Application logged.
            </h2>
          </div>

          <p className="mt-3 text-[15px] text-secondary leading-[1.5]">
            We received your application for{' '}
            <span className="font-semibold text-primary">{submittedSummary.trackTitle}</span>{' '}
            ({submittedSummary.trackCode}). Our cohort team reviews applications and responds via
            WhatsApp and email.
          </p>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-surface border border-border-subtle p-4 sm:p-5">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Applicant</dt>
              <dd className="mt-1 text-sm font-medium text-primary">{submittedSummary.name}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Roll Number
              </dt>
              <dd className="mt-1 font-mono text-sm font-medium text-primary">
                {submittedSummary.rollNo}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Institution
              </dt>
              <dd className="mt-1 text-sm font-medium text-primary">{submittedSummary.college}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-col sm:flex-row items-center gap-3">
            <Button
              href={whatsappLink(
                `Hi GRAVIT, I just applied for the ${submittedSummary.trackTitle} (${submittedSummary.trackCode}) internship. Name: ${submittedSummary.name}, Roll No: ${submittedSummary.rollNo}.`
              )}
              external
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              Confirm via WhatsApp
            </Button>
            <Button
              to="/internships#tracks"
              variant="outline"
              size="md"
              className="w-full sm:w-auto"
            >
              Browse Other Tracks
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setSubmittedSummary(null)}
            className="mt-6 text-xs font-medium text-secondary hover:text-primary underline underline-offset-4 transition-colors cursor-pointer"
          >
            Submit another application →
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="form"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <div className="pb-5 mb-6 border-b border-border-subtle">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.022em] text-primary">
                Applicant Details
              </h2>
              <span className="font-mono text-[11px] tabular-nums text-muted">
                {readyCount} / 7 required ready
              </span>
            </div>
            <p className="mt-1.5 text-sm text-secondary">
              Your full name, roll number, and institution map directly to your issued certificate
              record.
            </p>
            {/* GPU-accelerated Progress Bar */}
            <div
              className="mt-4 h-1 w-full rounded-full bg-border-subtle overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="h-full w-full origin-left rounded-full bg-ember transition-transform duration-300 ease-[var(--ease-out-quint)]"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Honeypot */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="intern-hp">Leave empty</label>
              <input id="intern-hp" type="text" tabIndex={-1} {...register('_hp')} />
            </div>

            <Select
              label="Internship Track"
              required
              options={trackOptions}
              error={errors.trackSlug?.message}
              {...trackField}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                required
                placeholder="As printed on certificate"
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              <Input
                label="College Roll Number"
                required
                placeholder="e.g. 23RU1A0512"
                className="font-mono uppercase"
                error={errors.rollNo?.message}
                {...register('rollNo')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                type="email"
                required
                placeholder="you@college.edu"
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="WhatsApp / Phone"
                type="tel"
                required
                placeholder="+91 98765 43210"
                error={errors.whatsapp?.message}
                {...register('whatsapp')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="College / University"
                required
                placeholder="Institution Name"
                error={errors.college?.message}
                {...register('college')}
              />
              <Select
                label="Preferred Mode"
                required
                options={modeOptions}
                error={errors.mode?.message}
                {...register('mode')}
              />
            </div>

            <Input
              label="GitHub / Portfolio / LinkedIn URL"
              type="url"
              placeholder="https://github.com/username"
              error={errors.portfolioUrl?.message}
              {...register('portfolioUrl')}
            />

            <Textarea
              label="Project Highlight or Note (Optional)"
              rows={3}
              placeholder="Share a link or short note on something you've built..."
              error={errors.notes?.message}
              {...register('notes')}
            />

            <div className="pt-1">
              <label htmlFor="intern-agree" className="flex items-start gap-3 cursor-pointer">
                <input
                  id="intern-agree"
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 rounded border-border accent-ember cursor-pointer"
                  {...register('agree')}
                />
                <span className="text-xs text-secondary leading-snug">
                  I agree to the{' '}
                  <Link
                    to="/privacy"
                    className="text-primary underline underline-offset-2 hover:text-link"
                  >
                    Privacy Policy
                  </Link>{' '}
                  and consent to public verification of my completion credential if issued. *
                </span>
              </label>
              {errors.agree && (
                <p className="mt-1 text-xs font-medium text-red-500">{errors.agree.message}</p>
              )}
            </div>

            <div className="pt-3 flex flex-col-reverse sm:flex-row items-center justify-between gap-3 border-t border-border-subtle">
              <Button
                to="/internships#tracks"
                variant="ghost"
                size="md"
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={isSubmitting}
                className="w-full sm:w-auto px-7"
              >
                Submit Application
              </Button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

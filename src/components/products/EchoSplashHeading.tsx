import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// Exact proportions & breathing durations from ECHO's EchoAcousticLogoMark
const BAR_FRACTIONS = [0.34, 0.6, 0.88, 0.6, 0.34];
const BAR_BREATH_DURATIONS = [2.1, 1.65, 2.4, 1.75, 2.0];
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface EchoSplashHeadingProps {
  title?: string;
  as?: 'h1' | 'h2' | 'h3';
  layout?: 'stacked' | 'inline';
  align?: 'center' | 'left';
  className?: string;
}

/**
 * Continuous ECHO morph lockup:
 * - Acoustic 5-bar logo spreads outward and morphs directly into "ECHO"
 * - "ECHO" gathers inward and compresses smoothly back into the 5-bar logo
 * - Overlapping layers ensure a true physical transformation with zero layout shift
 */
export default function EchoSplashHeading({
  title = 'ECHO',
  as = 'h1',
  layout = 'stacked',
  align = 'center',
  className = '',
}: EchoSplashHeadingProps) {
  const reduceMotion = useReducedMotion();
  const isHero = as === 'h1';
  const displayTitle = title.toUpperCase();
  const letters = Array.from(displayTitle);
  const [mode, setMode] = useState<'logo' | 'word'>(reduceMotion ? 'word' : 'logo');
  const [manualTick, setManualTick] = useState(0);

  // Alternate cleanly between 5-bar logo and ECHO wordmark
  useEffect(() => {
    if (reduceMotion || layout === 'inline') {
      setMode('word');
      return;
    }

    const delay = mode === 'logo' ? 1900 : 2500;
    const timer = window.setTimeout(() => {
      setMode((prev) => (prev === 'logo' ? 'word' : 'logo'));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [mode, manualTick, reduceMotion, layout]);

  // Compact inline lockup for product cards (Products.tsx, EchoShowcase.tsx)
  if (layout === 'inline') {
    const HeadingTag = as;
    const maxPx = 40;
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        <div className="inline-flex h-11 w-11 items-center justify-center gap-[4px]" aria-hidden="true">
          {BAR_FRACTIONS.map((fraction, idx) => {
            const distFromCenter = Math.abs(idx - 2);
            const targetHeight = Math.round(maxPx * fraction);
            if (reduceMotion) {
              return (
                <span
                  key={idx}
                  className="w-[4.5px] rounded-full bg-primary"
                  style={{ height: `${targetHeight}px` }}
                />
              );
            }
            return (
              <motion.span
                key={idx}
                className="w-[4.5px] rounded-full bg-primary"
                initial={{ height: 5, opacity: 0, x: (2 - idx) * 7, scale: 0.7 }}
                whileInView={{
                  height: [5, 5, targetHeight * 1.14, targetHeight],
                  opacity: [idx === 2 ? 1 : 0, 1, 1, 1],
                  x: [(2 - idx) * 7, 0, 0, 0],
                  scale: [0.7, 1, 1, 1],
                }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.72,
                  times: [0, 0.25, 0.7, 1],
                  delay: distFromCenter * 0.055,
                  ease: EASE_OUT,
                }}
              >
                <motion.span
                  className="block h-full w-full rounded-full bg-primary"
                  animate={{ scaleY: [1, 0.86, 1.08, 0.94, 1] }}
                  transition={{
                    duration: BAR_BREATH_DURATIONS[idx],
                    delay: 0.75 + idx * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </motion.span>
            );
          })}
        </div>

        <HeadingTag
          aria-label={displayTitle}
          className="inline-flex overflow-hidden text-[36px] sm:text-[44px] font-bold uppercase leading-none tracking-[-0.03em] text-primary"
        >
          {reduceMotion ? (
            displayTitle
          ) : (
            letters.map((ch, idx) => (
              <motion.span
                key={`${ch}-${idx}`}
                aria-hidden="true"
                className="inline-block"
                initial={{ opacity: 0, y: '100%' }}
                whileInView={{ opacity: 1, y: '0%' }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.55,
                  delay: 0.18 + idx * 0.05,
                  ease: EASE_OUT,
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))
          )}
        </HeadingTag>
      </div>
    );
  }

  // Reduced-motion fallback: static [logo + ECHO] lockup
  const HeadingTag = as;
  const markMaxPx = isHero ? 88 : 68;
  const isLeft = align === 'left';
  if (reduceMotion) {
    return (
      <div className={`flex flex-col ${isLeft ? 'items-start' : 'items-center'} justify-center gap-3 ${className}`}>
        <div className={`flex ${isHero ? 'h-20 sm:h-24' : 'h-16 sm:h-20'} items-center justify-center gap-[8px] sm:gap-[9px]`} aria-hidden="true">
          {BAR_FRACTIONS.map((fraction, idx) => (
            <span
              key={idx}
              className="w-[8px] sm:w-[9px] rounded-full bg-primary"
              style={{ height: `${Math.round(markMaxPx * fraction)}px` }}
            />
          ))}
        </div>
        <HeadingTag
          className={`${
            isHero
              ? 'text-[clamp(2.85rem,13vw,5.25rem)]'
              : 'text-[clamp(2.4rem,9vw,4rem)]'
          } font-bold uppercase leading-none tracking-[-0.035em] text-primary`}
        >
          {displayTitle}
        </HeadingTag>
      </div>
    );
  }

  const isLogo = mode === 'logo';
  const barSpreadX = isHero ? [-68, -34, 0, 34, 68] : [-52, -26, 0, 26, 52];
  const letterGatherX = isHero ? [42, 14, -14, -42] : [32, 10, -10, -32];
  const wordSizeClass = isHero
    ? 'text-[clamp(2.85rem,13vw,5.25rem)]'
    : 'text-[clamp(2.4rem,8vw,4rem)]';

  return (
    <div className={`relative flex w-full ${isLeft ? 'justify-center lg:justify-start' : 'mx-auto max-w-[420px] justify-center'} items-center ${className}`}>
      {/* Accessible semantic heading always present */}
      <HeadingTag className="sr-only">{displayTitle}</HeadingTag>

      <button
        type="button"
        onClick={() => {
          setMode((prev) => (prev === 'logo' ? 'word' : 'logo'));
          setManualTick((t) => t + 1);
        }}
        aria-label={`ECHO acoustic mark — currently showing ${isLogo ? 'logo bars' : 'wordmark'}. Activate to toggle.`}
        title="Click to morph between logo and ECHO"
        className={`relative flex ${
          isHero
            ? 'h-[112px] min-[400px]:h-[128px] sm:h-[156px] w-full'
            : 'h-[88px] sm:h-[108px] w-[220px] sm:w-[260px]'
        } items-center justify-center rounded-2xl cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember`}
      >
        {/* Layer 1: 5-Bar Acoustic Logo (blooms from center; spreads outward as ECHO arrives) */}
        <motion.div
          aria-hidden="true"
          className={`absolute inset-0 flex items-center ${isLeft ? 'justify-center lg:justify-start lg:pl-1' : 'justify-center'} gap-[8px] sm:gap-[11px]`}
          animate={{
            opacity: isLogo ? 1 : 0,
            scale: isLogo ? 1 : 1.1,
          }}
          transition={{
            duration: 0.45,
            delay: isLogo ? 0.14 : 0.04,
            ease: EASE_OUT,
          }}
        >
          {/* Subtle acoustic pulse ring when morphing into logo */}
          <motion.span
            key={`ring-${isLogo ? 'in' : 'out'}`}
            initial={{ opacity: 0, scale: 0.55 }}
            animate={
              isLogo
                ? { opacity: [0, 0.28, 0], scale: [0.55, 1.45, 1.9] }
                : { opacity: 0, scale: 0.7 }
            }
            transition={{ duration: 0.9, ease: EASE_OUT }}
            className="pointer-events-none absolute h-20 w-20 sm:h-24 sm:w-24 rounded-full border border-primary/35"
          />

          {BAR_FRACTIONS.map((fraction, idx) => {
            const distFromCenter = Math.abs(idx - 2);
            const targetHeight = Math.round(markMaxPx * fraction);

            return (
              <motion.span
                key={idx}
                className={`${isHero ? 'w-[8px] sm:w-[11px]' : 'w-[7px] sm:w-[9px]'} rounded-full bg-primary origin-center`}
                initial={{ height: 12, x: (2 - idx) * 14, opacity: idx === 2 ? 1 : 0 }}
                animate={
                  isLogo
                    ? {
                        height: targetHeight,
                        x: 0,
                        scaleX: 1,
                        opacity: 1,
                        filter: 'blur(0px)',
                      }
                    : {
                        height: 16,
                        x: barSpreadX[idx],
                        scaleX: 1.75,
                        opacity: 0,
                        filter: 'blur(6px)',
                      }
                }
                transition={{
                  duration: 0.62,
                  delay: isLogo ? 0.12 + distFromCenter * 0.05 : idx * 0.025,
                  ease: EASE_OUT,
                }}
              >
                <motion.span
                  className="block h-full w-full rounded-full bg-primary"
                  animate={{
                    scaleY: isLogo ? [1, 0.82, 1.12, 0.92, 1] : 1,
                  }}
                  transition={{
                    duration: BAR_BREATH_DURATIONS[idx],
                    delay: 0.35 + idx * 0.12,
                    repeat: isLogo ? Infinity : 0,
                    ease: 'easeInOut',
                  }}
                />
              </motion.span>
            );
          })}
        </motion.div>

        {/* Layer 2: ECHO Wordmark (emerges from the spreading bars; gathers back into center bars) */}
        <motion.div
          aria-hidden="true"
          className={`absolute inset-0 flex items-center ${isLeft ? 'justify-center lg:justify-start' : 'justify-center'}`}
          animate={{
            opacity: isLogo ? 0 : 1,
            scale: isLogo ? 0.88 : 1,
          }}
          transition={{
            duration: 0.45,
            delay: isLogo ? 0 : 0.14,
            ease: EASE_OUT,
          }}
        >
          {/* Echo ghost wave on wordmark arrival */}
          <motion.span
            key={`ghost-${isLogo ? 'hide' : 'show'}`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={
              !isLogo
                ? { opacity: [0, 0.22, 0], scale: [0.94, 1.12, 1.2] }
                : { opacity: 0, scale: 0.94 }
            }
            transition={{ duration: 0.82, delay: 0.18, ease: EASE_OUT }}
            className={`pointer-events-none absolute ${wordSizeClass} font-bold uppercase leading-none tracking-[-0.03em] text-primary`}
          >
            {displayTitle}
          </motion.span>

          <div
            className={`inline-flex ${wordSizeClass} font-bold uppercase leading-none tracking-[-0.035em] text-primary`}
          >
            {letters.map((ch, idx) => (
              <motion.span
                key={`${ch}-${idx}`}
                className="inline-block origin-center"
                animate={
                  isLogo
                    ? {
                        x: letterGatherX[idx % letterGatherX.length] ?? 0,
                        scaleX: 0.35,
                        scaleY: 0.65,
                        opacity: 0,
                        filter: 'blur(8px)',
                      }
                    : {
                        x: 0,
                        scaleX: 1,
                        scaleY: 1,
                        opacity: 1,
                        filter: 'blur(0px)',
                      }
                }
                transition={{
                  duration: 0.62,
                  delay: isLogo
                    ? Math.abs(idx - (letters.length - 1) / 2) * 0.03
                    : 0.14 + idx * 0.045,
                  ease: EASE_OUT,
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </button>
    </div>
  );
}

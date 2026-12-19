import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import type { InsuranceCategory, ReelItem } from '../data/shivkavachData';
import { ActionButton } from './ui/ActionButton';

interface ReelsStoryModalProps {
  reel: ReelItem | null;
  onClose: () => void;
  onEnquireTopic: (category: InsuranceCategory) => void;
}

const SLIDE_DURATION_MS = 5000;

// Icon per mascot pose — used as slide visual instead of sprite
const slideIconMap: Record<string, string> = {
  curious:   'help',
  advising:  'record_voice_over',
  shield:    'verified_user',
  growth:    'trending_up',
  planning:  'calendar_month',
  digital:   'smartphone',
  namaste:   'waving_hand',
  smile:     'sentiment_very_satisfied',
  thinking:  'psychology',
  happy:     'sentiment_satisfied',
  trusting:  'handshake',
  excited:   'star',
  hero:      'shield',
};

export function ReelsStoryModal({ reel, onClose, onEnquireTopic }: ReelsStoryModalProps) {
  const { t } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSlideIndex(0);
    setIsPaused(false);
  }, [reel]);

  useEffect(() => {
    if (!reel) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setSlideIndex((prev) => Math.min(prev + 1, reel.slides.length - 1));
      } else if (event.key === 'ArrowLeft') {
        setSlideIndex((prev) => Math.max(prev - 1, 0));
      } else if (event.key === ' ') {
        event.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [reel, onClose]);

  // Focus trap: move focus into modal on open, trap Tab/Shift+Tab inside
  useEffect(() => {
    if (!reel) return;
    const modal = modalRef.current;
    if (!modal) return;

    // Move focus into the modal
    const firstFocusable = modal.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    firstFocusable?.focus();

    const handleTabTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(
        modal.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    modal.addEventListener('keydown', handleTabTrap);
    return () => modal.removeEventListener('keydown', handleTabTrap);
  }, [reel]);

  useEffect(() => {
    if (!reel || isPaused) return;
    const timer = window.setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % reel.slides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [reel, slideIndex, isPaused]);

  if (!reel) return null;

  const currentSlide = reel.slides[slideIndex] ?? reel.slides[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reel-story-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-purple/85 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
    >
      {/* Vertical 9:16 Interactive Story Card */}
      <div
        ref={modalRef}
        className="w-full max-w-[400px] max-h-[90vh] rounded-2xl bg-royal-purple border-2 border-accent-yellow shadow-[0_10px_0_#1E0060] overflow-hidden flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Story Progress Bars & Header */}
        <div className="p-4 pb-2 flex flex-col gap-3 bg-deep-purple/60">
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${reel.slides.length}, minmax(0, 1fr))` }}>
            {reel.slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`${t({ gu: 'સ્લાઇડ', en: 'Slide' })} ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className="relative flex items-center min-h-[44px] cursor-pointer -my-4 py-4"
              >
                <div className="w-full h-1.5 rounded-full bg-cloud-white/25 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      idx <= slideIndex ? 'w-full bg-accent-yellow' : 'w-0 bg-accent-yellow'
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col min-w-0">
              <span className="font-label text-xs text-accent-yellow">
                {reel.tag ? t(reel.tag) : t({ gu: 'શૈક્ષણિક રીલ', en: 'Educational Reel' })} · {t(reel.duration)}
              </span>
              <h2 id="reel-story-title" className="font-headline text-label-lg text-cloud-white truncate">
                {t(reel.title)}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? t({ gu: 'ચાલુ કરો', en: 'Play' }) : t({ gu: 'રોકો', en: 'Pause' })}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-royal-purple text-accent-yellow border border-accent-yellow/70 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {isPaused ? 'play_arrow' : 'pause'}
                </span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={t({ gu: 'રીલ બંધ કરો', en: 'Close story' })}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-deep-purple text-cloud-white border border-outline-purple cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Animated Mascot Slide Canvas */}
        <div className="relative flex-1 min-h-[320px] p-5 flex flex-col items-center justify-center gap-4 sk-sunburst">
          {/* Tap Left / Right Navigation Zones */}
          <button
            type="button"
            aria-label={t({ gu: 'પાછળની સ્લાઇડ', en: 'Previous slide' })}
            onClick={() => setSlideIndex((prev) => (prev - 1 + reel.slides.length) % reel.slides.length)}
            className="absolute inset-y-0 left-0 w-1/4 z-10 cursor-pointer focus:outline-none"
          />
          <button
            type="button"
            aria-label={t({ gu: 'આગળની સ્લાઇડ', en: 'Next slide' })}
            onClick={() => setSlideIndex((prev) => (prev + 1) % reel.slides.length)}
            className="absolute inset-y-0 right-0 w-1/4 z-10 cursor-pointer focus:outline-none"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={`${reel.id}-${slideIndex}`}
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.94 }}
              transition={{ duration: 0.24 }}
              className="relative z-0 flex flex-col items-center text-center gap-4 w-full"
            >
              <motion.div
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl border-2 border-accent-yellow bg-deep-purple shadow-[0_6px_0_#1E0060] flex items-center justify-center"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <span
                  className="material-symbols-outlined text-6xl sm:text-7xl text-accent-yellow"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {slideIconMap[currentSlide.pose] ?? 'verified_user'}
                </span>
              </motion.div>

              <div className="rounded-xl bg-warm-cream text-deep-purple border-2 border-deep-purple shadow-[0_4px_0_#351078] p-4 w-full flex flex-col gap-2">
                <span className="font-label text-xs text-deep-green">
                  {t(currentSlide.highlight)}
                </span>
                <h3 className="font-headline text-headline-sm text-deep-purple">
                  {t(currentSlide.headline)}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {t(currentSlide.body)}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Controls + Direct Topic Enquiry CTA */}
        <div className="p-4 pb-[max(16px,env(safe-area-inset-bottom))] bg-deep-purple border-t border-outline-purple flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev - 1 + reel.slides.length) % reel.slides.length)}
              className="inline-flex items-center gap-1 min-h-[44px] px-4 py-2 rounded-md bg-royal-purple/70 text-cloud-white font-label text-label-sm hover:bg-royal-purple cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                chevron_left
              </span>
              <span>{t({ gu: 'પાછળ', en: 'Prev' })}</span>
            </button>

            <span className="font-label text-xs text-warm-cream tabular-nums">
              {slideIndex + 1} / {reel.slides.length}
            </span>

            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev + 1) % reel.slides.length)}
              className="inline-flex items-center gap-1 min-h-[44px] px-4 py-2 rounded-md bg-royal-purple/70 text-cloud-white font-label text-label-sm hover:bg-royal-purple cursor-pointer"
            >
              <span>{t({ gu: 'આગળ', en: 'Next' })}</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

          <ActionButton
            as="a"
            href="#enquiry"
            onClick={() => {
              onEnquireTopic(reel.category);
              onClose();
            }}
            variant="primary"
            className="w-full min-h-[44px] px-4 py-2.5"
          >
            <span className="font-label text-label-md">
              {t({ gu: 'આ વિષય પર સલાહ લો', en: 'Ask About This Topic' })}
            </span>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_forward
            </span>
          </ActionButton>
        </div>
      </div>
    </div>
  );
}

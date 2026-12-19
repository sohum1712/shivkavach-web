import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  AWARENESS_REELS,
  EDUCATIONAL_REELS,
  HOTLINKED_IMAGES,
  type InsuranceCategory,
  type ReelItem,
} from '../data/shivkavachData';
import { ReelsStoryModal } from './ReelsStoryModal';
import { ResilientImage } from './ResilientImage';
import { SectionContainer } from './ui/SectionContainer';
import { ReelThumbnailGraphic } from './ui/SectionGraphics';

interface ReelsSectionProps {
  onSelectCategory: (category: InsuranceCategory) => void;
}

export function ReelsSection({ onSelectCategory }: ReelsSectionProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'educational' | 'awareness'>('educational');
  const [activeStoryReel, setActiveStoryReel] = useState<ReelItem | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const activeReels = activeTab === 'educational' ? EDUCATIONAL_REELS : AWARENESS_REELS;

  useEffect(() => {
    setActiveSlideIndex(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [activeTab]);

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 14;
    if (step <= 0) return;
    const index = Math.round(container.scrollLeft / step);
    setActiveSlideIndex(Math.max(0, Math.min(activeReels.length - 1, index)));
  };

  const scrollToSlide = (index: number) => {
    const container = carouselRef.current;
    if (!container) return;
    const targetCard = container.children[index] as HTMLElement | undefined;
    if (!targetCard) return;
    container.scrollTo({
      left: targetCard.offsetLeft - container.offsetLeft,
      behavior: 'smooth',
    });
    setActiveSlideIndex(index);
  };

  return (
    <>
      <SectionContainer
        id="reels"
        className="bg-royal-purple text-cloud-white border-y-4 border-deep-purple"
      >
        <div className="flex flex-col gap-5 xs:gap-6 sm:gap-8">

          {/* Section header */}
          <div className="flex flex-col gap-4">
            {/* Title row */}
            <div className="flex items-center gap-3 xs:gap-3.5 sm:gap-4">
              <ResilientImage
                src={HOTLINKED_IMAGES.reelsMegaphoneSticker}
                alt={t({ gu: 'વીમા વિશે વધુ જાણો', en: 'Learn More' })}
                className="w-12 h-12 xs:w-14 xs:h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl border-2 border-accent-yellow/40 bg-transparent object-contain shrink-0"
                fallbackTitle={t({ gu: 'ગુજરાતી રીલ્સ', en: 'Gujarati Reels' })}
                fallbackIcon="campaign"
              />
              <div className="flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-[11px] xs:text-xs sm:text-label-sm text-deep-purple bg-accent-yellow border border-deep-purple px-2.5 xs:px-3 py-1 rounded-full self-start">
                  {t({ gu: '૧ મિનિટમાં સરળ સમજણ', en: '1-Minute Visual Explainers' })}
                </span>
                <h2 className="font-headline sk-section-title md:text-headline-lg text-cloud-white text-balance">
                  {t({
                    gu: 'વીમા વિશે વધુ જાણો — ગુજરાતી રીલ્સ',
                    en: 'Learn Insurance — Interactive Story Reels',
                  })}
                </h2>
              </div>
            </div>

            {/* Tab switcher — full-width on mobile, inline on desktop */}
            <div
              role="tablist"
              aria-label={t({ gu: 'વીડિયો શ્રેણી', en: 'Reel category' })}
              className="w-full md:w-auto grid grid-cols-2 md:inline-flex rounded-xl md:rounded-md bg-deep-purple p-1 border border-outline-purple self-start"
            >
              <button
                id="tab-educational"
                type="button"
                role="tab"
                aria-selected={activeTab === 'educational'}
                aria-controls="tabpanel-reels"
                onClick={() => setActiveTab('educational')}
                className={`min-h-[46px] px-3 xs:px-4 sm:px-5 py-2 rounded-lg md:rounded-sm font-label text-[13px] xs:text-sm sm:text-label-md leading-tight text-center transition-colors duration-state-change cursor-pointer ${
                  activeTab === 'educational'
                    ? 'bg-accent-yellow text-deep-purple font-bold'
                    : 'text-cloud-white hover:text-accent-yellow'
                }`}
              >
                {t({ gu: 'શૈક્ષણિક રીલ્સ', en: 'Educational' })}
              </button>
              <button
                id="tab-awareness"
                type="button"
                role="tab"
                aria-selected={activeTab === 'awareness'}
                aria-controls="tabpanel-reels"
                onClick={() => setActiveTab('awareness')}
                className={`min-h-[46px] px-3 xs:px-4 sm:px-5 py-2 rounded-lg md:rounded-sm font-label text-[13px] xs:text-sm sm:text-label-md leading-tight text-center transition-colors duration-state-change cursor-pointer ${
                  activeTab === 'awareness'
                    ? 'bg-accent-yellow text-deep-purple font-bold'
                    : 'text-cloud-white hover:text-accent-yellow'
                }`}
              >
                {t({ gu: 'જાગૃતિ અને મનોરંજન', en: 'Awareness & Fun' })}
              </button>
            </div>
          </div>

          {/* ── Swipe carousel on mobile, grid on tablet/desktop ── */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            id="tabpanel-reels"
            role="tabpanel"
            aria-labelledby={activeTab === 'educational' ? 'tab-educational' : 'tab-awareness'}
            className={`flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-3.5 md:gap-5 pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 sk-no-scrollbar items-stretch md:grid-cols-2 ${
              activeTab === 'educational' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            }`}
          >
            {activeReels.map((reel) => (
              <article
                key={reel.id}
                className="sk-reel-card md:w-auto md:max-w-none md:shrink snap-start bg-deep-purple rounded-2xl md:rounded-xl border-2 border-accent-yellow p-3.5 xs:p-4 shadow-[0_4px_0_#1E0060] md:hover:-translate-y-1 transition-transform duration-state-change flex flex-col justify-between gap-3 sm:gap-4"
              >
                <div className="flex flex-col gap-2.5 xs:gap-3">
                  {/* Thumbnail button */}
                  <button
                    type="button"
                    onClick={() => setActiveStoryReel(reel)}
                    className="w-full text-left aspect-[16/10] rounded-xl bg-royal-purple border border-outline-purple p-3 xs:p-3.5 sm:p-4 flex flex-col justify-between relative overflow-hidden cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="px-2 xs:px-2.5 py-0.5 rounded-full bg-accent-yellow text-deep-purple font-label text-[11px] xs:text-xs sm:text-label-sm tabular-nums font-bold">
                        {reel.tag ? `${t(reel.tag)} • ${t(reel.duration)}` : t(reel.duration)}
                      </span>
                      <span
                        className="material-symbols-outlined text-accent-yellow text-2xl group-hover:scale-110 transition-transform"
                        aria-hidden="true"
                      >
                        play_circle
                      </span>
                    </div>
                    <div className="flex items-end justify-between gap-2 w-full">
                      <h3 className="font-headline text-[16px] xs:text-[17px] leading-[1.3] sm:text-headline-sm text-cloud-white">
                        {t(reel.title)}
                      </h3>
                      <div className="shrink-0">
                        <ReelThumbnailGraphic graphicId={reel.graphicId} />
                      </div>
                    </div>
                  </button>

                  {/* Description */}
                  <p className="font-body text-[13.5px] xs:text-[14px] leading-[1.55] sm:text-body-sm text-warm-cream">
                    {t(reel.description)}
                  </p>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  onClick={() => setActiveStoryReel(reel)}
                  className="w-full inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-xl bg-royal-purple/70 border border-accent-yellow/40 font-label text-[13.5px] xs:text-label-md text-accent-yellow hover:bg-royal-purple cursor-pointer"
                >
                  <span>{t({ gu: 'સ્ટોરી રીલ જુઓ', en: 'Watch Story Reel' })}</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">play_arrow</span>
                </button>
              </article>
            ))}
          </div>

          {/* Mobile carousel controls */}
          <div className="flex md:hidden items-center justify-between gap-3 pt-0.5">
            <span className="font-label text-xs text-warm-cream/85 inline-flex items-center gap-1 sk-swipe-hint">
              <span className="material-symbols-outlined text-sm text-accent-yellow" aria-hidden="true">swipe</span>
              <span>{t({ gu: 'આગળ જોવા સ્વાઇપ કરો', en: 'Swipe to explore' })}</span>
            </span>

            <div className="flex items-center gap-2">
              {activeReels.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`${t({ gu: 'રીલ', en: 'Reel' })} ${idx + 1}`}
                  className="p-1.5 -m-1.5 cursor-pointer"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      idx === activeSlideIndex ? 'w-6 bg-accent-yellow' : 'w-2 bg-cloud-white/40'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

        </div>
      </SectionContainer>

      {/* Story-style interactive 9:16 modal */}
      <ReelsStoryModal
        reel={activeStoryReel}
        onClose={() => setActiveStoryReel(null)}
        onEnquireTopic={onSelectCategory}
      />
    </>
  );
}

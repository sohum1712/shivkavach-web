import { useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HOTLINKED_IMAGES, TESTIMONIALS } from '../data/shivkavachData';
import { ResilientImage } from './ResilientImage';
import { SectionContainer } from './ui/SectionContainer';

const GUJARAT_CITIES_GU = 'અમદાવાદ · સુરત · વડોદરા · રાજકોટ · ભાવનગર · જામનગર · ગાંધીનગર · આણંદ';
const GUJARAT_CITIES_EN = 'Ahmedabad · Surat · Vadodara · Rajkot · Bhavnagar · Jamnagar · Gandhinagar · Anand';

export function TestimonialsSection() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const container = carouselRef.current;
    if (!container || container.clientWidth === 0) return;
    const index = Math.round(container.scrollLeft / container.clientWidth);
    setActiveIndex(Math.max(0, Math.min(TESTIMONIALS.length - 1, index)));
  };

  const goToSlide = (index: number) => {
    const clamped = (index + TESTIMONIALS.length) % TESTIMONIALS.length;
    const container = carouselRef.current;
    if (container) {
      const target = container.children[clamped] as HTMLElement | undefined;
      if (target) {
        container.scrollTo({
          left: target.offsetLeft - container.offsetLeft,
          behavior: 'smooth',
        });
      }
    }
    setActiveIndex(clamped);
  };

  return (
    <SectionContainer id="testimonials" className="bg-light-surface">
      <div className="flex flex-col gap-5 xs:gap-6 sm:gap-8">

        {/* ── Trust Banner + Statistics ── */}
        <div className="bg-warm-cream rounded-2xl border-2 border-deep-purple shadow-[0_6px_0_#351078] overflow-hidden">

          {/* Mobile: stacked layout. Desktop: 12-col grid with image */}
          <div className="p-4 xs:p-5 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center">

            {/* Illustration (hidden on smallest mobile, shown on xs+) */}
            <div className="lg:col-span-4 flex justify-center hidden xs:flex">
              <ResilientImage
                src={HOTLINKED_IMAGES.happyCustomersSticker}
                alt={t({
                  gu: 'સંતુષ્ટ ગુજરાતી પરિવારો',
                  en: 'Happy Gujarati Families',
                })}
                className="w-full max-w-[180px] xs:max-w-[200px] sm:max-w-xs rounded-xl border-2 border-deep-purple object-contain bg-[#FFF5D6]"
                fallbackTitle={t({ gu: 'વિશ્વાસ, સુરક્ષા અને સાથ', en: 'Trust, Safety & Support' })}
                fallbackIcon="groups"
              />
            </div>

            <div className="lg:col-span-8 flex flex-col gap-4 xs:gap-5">
              {/* Header */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs sm:text-label-sm text-deep-green bg-cloud-white border border-deep-purple px-3 py-1 rounded-full self-start">
                  {t({ gu: 'વિશ્વાસ, સુરક્ષા અને સાથ', en: 'Trust, Protection & Support' })}
                </span>
                <h2 className="font-headline sk-section-title md:text-headline-lg text-deep-purple text-balance">
                  {t({ gu: 'હજારો ગુજરાતી પરિવારોનો વિશ્વાસ', en: 'Trusted by Thousands of Families' })}
                </h2>
              </div>

              {/* Stats grid — 2-col on mobile, 3-col on sm+ */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 xs:gap-3 sm:gap-4">

                {/* Stat 1 */}
                <div className="bg-cloud-white rounded-xl border-2 border-deep-purple p-3 xs:p-3.5 sm:p-4 shadow-[0_3px_0_rgba(53,16,120,0.14)] flex flex-col items-start gap-1">
                  <span className="font-display sk-stat-value text-royal-purple tabular-nums">
                    {t({ gu: '૨,૫૦૦+', en: '2,500+' })}
                  </span>
                  <span className="font-label text-[12px] xs:text-[13px] leading-[1.35] sm:text-label-md text-deep-purple">
                    {t({ gu: 'સંતુષ્ટ ગુજ. પરિવારો', en: 'Happy Families Guided' })}
                  </span>
                </div>

                {/* Stat 2 */}
                <div className="bg-cloud-white rounded-xl border-2 border-deep-purple p-3 xs:p-3.5 sm:p-4 shadow-[0_3px_0_rgba(53,16,120,0.14)] flex flex-col items-start gap-1">
                  <span className="font-display sk-stat-value text-deep-green tabular-nums">
                    {t({ gu: '૯૮%', en: '98%' })}
                  </span>
                  <span className="font-label text-[12px] xs:text-[13px] leading-[1.35] sm:text-label-md text-deep-purple">
                    {t({ gu: 'ક્લેમ સહાય સંતોષ', en: 'Claim Help Satisfaction' })}
                  </span>
                </div>

                {/* Stat 3 — full-width on mobile, 3rd col on sm+ */}
                <div className="col-span-2 sm:col-span-1 bg-cloud-white rounded-xl border-2 border-deep-purple p-3 xs:p-3.5 sm:p-4 shadow-[0_3px_0_rgba(53,16,120,0.14)] flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-3 sm:gap-1">
                  <div className="flex flex-col items-start gap-0.5 sm:gap-1">
                    <span className="font-display sk-stat-value text-royal-purple tabular-nums">
                      {t({ gu: '૧૫+', en: '15+' })}
                    </span>
                    <span className="font-label text-[12px] xs:text-[13px] leading-[1.35] sm:text-label-md text-deep-purple">
                      {t({ gu: 'ગુજરાતના શહેરોમાં', en: 'Cities in Gujarat' })}
                    </span>
                  </div>
                  <span className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-warm-cream border border-deep-purple/30 text-royal-purple shrink-0" aria-hidden="true">
                    <span className="material-symbols-outlined text-xl">location_on</span>
                  </span>
                </div>
              </div>

              {/* City list */}
              <p className="font-label text-[12px] xs:text-[13px] leading-[1.55] sm:text-label-sm text-light-on-surface-variant bg-cloud-white/70 rounded-xl px-3 py-2 border border-deep-purple/15">
                {lang === 'gu' ? GUJARAT_CITIES_GU : GUJARAT_CITIES_EN}
              </p>
            </div>
          </div>
        </div>

        {/* ── Testimonials Carousel ──
            Mobile: one-at-a-time horizontal swipe
            Tablet/Desktop: 3-column grid
        ── */}
        <div className="flex flex-col gap-3.5 xs:gap-4">

          {/* Cards container */}
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-3.5 xs:gap-4 md:gap-5 lg:gap-6 pb-1 md:pb-0 sk-no-scrollbar md:grid-cols-3 items-stretch"
          >
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name.en}
                className="w-full shrink-0 snap-center md:w-auto md:shrink sk-testimonial-card bg-cloud-white rounded-2xl md:rounded-xl border-2 border-deep-purple p-4 xs:p-5 sm:p-6 shadow-[0_4px_0_#351078] flex flex-col justify-between gap-3.5 xs:gap-4"
              >
                <div className="flex flex-col gap-3 xs:gap-3.5">
                  {/* Stars + quote icon */}
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1 text-deep-green"
                      aria-label={t({ gu: '૫ માંથી ૫ સ્ટાર', en: '5 out of 5 stars' })}
                    >
                      {[0, 1, 2, 3, 4].map((starIndex) => (
                        <span
                          key={starIndex}
                          className="material-symbols-outlined text-[18px] xs:text-lg"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="material-symbols-outlined text-2xl text-primary-soft" aria-hidden="true">
                      format_quote
                    </span>
                  </div>

                  {/* Quote text */}
                  <p className="font-body text-[14.5px] xs:text-[15px] leading-[1.65] sm:text-body-md text-light-on-surface">
                    {t(item.quote)}
                  </p>
                </div>

                {/* Attribution */}
                <footer className="pt-3 border-t border-light-outline flex flex-wrap items-center justify-between gap-2">
                  <span className="font-headline text-[17px] xs:text-[18px] sm:text-headline-sm text-deep-purple">
                    {t(item.name)}
                  </span>
                  <span className="font-label text-xs sm:text-label-sm px-2.5 py-1 rounded-full bg-warm-cream border border-deep-purple/20 text-light-on-surface-variant">
                    {t(item.locationAndType)}
                  </span>
                </footer>
              </article>
            ))}
          </div>

          {/* Mobile carousel controls */}
          <div className="flex md:hidden items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label={t({ gu: 'પાછલો અનુભવ', en: 'Previous testimonial' })}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-warm-cream border-2 border-deep-purple text-deep-purple shadow-[0_2px_0_#351078] cursor-pointer active:translate-y-0.5"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">chevron_left</span>
            </button>

            <div className="flex items-center gap-2.5">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.name.en}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`${t({ gu: 'અનુભવ', en: 'Review' })} ${idx + 1}`}
                  className="p-1.5 -m-1.5 cursor-pointer"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all ${
                      idx === activeIndex ? 'w-7 bg-royal-purple' : 'w-2.5 bg-deep-purple/25'
                    }`}
                  />
                </button>
              ))}
              <span className="font-label text-xs text-light-on-surface-variant tabular-nums ml-1">
                {activeIndex + 1}/{TESTIMONIALS.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label={t({ gu: 'આગળનો અનુભવ', en: 'Next testimonial' })}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-warm-cream border-2 border-deep-purple text-deep-purple shadow-[0_2px_0_#351078] cursor-pointer active:translate-y-0.5"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Footer note */}
        <p className="font-body text-[13px] sm:text-body-sm text-light-on-surface-variant text-center">
          {t({
            gu: 'તમારા પ્રશ્નો અને જરૂરિયાત માટે અમારો સંપર્ક કરો — સરળ ગુજરાતીમાં માર્ગદર્શન.',
            en: 'Reach out to us for guidance in simple Gujarati — no jargon, no pressure.',
          })}
        </p>

      </div>
    </SectionContainer>
  );
}

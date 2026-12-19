import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  GUIDES,
  MASCOT_QA_ITEMS,
  PROCESS_STEPS,
  type GuideItem,
  type InsuranceCategory,
} from '../data/shivkavachData';
import { ActionButton } from './ui/ActionButton';
import { QaHeaderIcon, QaTopicIcon } from './SectionIcons';
import { SectionContainer } from './ui/SectionContainer';
import { ProcessConnectorGraphic } from './ui/SectionGraphics';

interface ProcessAndGuidesSectionProps {
  onSelectCategory: (category: InsuranceCategory) => void;
}

const STEP_ICONS = [
  'record_voice_over',
  'menu_book',
  'fact_check',
  'thumb_up',
  'support_agent',
];

export function ProcessAndGuidesSection({ onSelectCategory }: ProcessAndGuidesSectionProps) {
  const { t } = useLanguage();
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);
  const [activeQaIndex, setActiveQaIndex] = useState(0);

  const activeGuide: GuideItem | null = GUIDES.find((g) => g.id === activeGuideId) ?? null;
  const currentQa = MASCOT_QA_ITEMS[activeQaIndex] ?? MASCOT_QA_ITEMS[0];

  return (
    <>
      {/* ════════════════════════════════════════════════
          HOW IT WORKS — Vertical Timeline on Mobile
          5-Col Flow on Desktop
          ════════════════════════════════════════════════ */}
      <SectionContainer id="process" className="bg-primary-tint border-y-2 border-deep-purple">
        <div className="flex flex-col gap-5 xs:gap-6 sm:gap-8">

          {/* Section header */}
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline sk-section-title md:text-headline-lg text-deep-purple text-balance">
              {t({
                gu: 'અમારી માર્ગદર્શન પ્રક્રિયા કેવી રીતે કામ કરે છે?',
                en: 'How Our 5-Step Guidance Works',
              })}
            </h2>
            <p className="font-body text-[14px] xs:text-[14.5px] leading-[1.6] sm:text-body-md text-light-on-surface-variant">
              {t({
                gu: 'પારદર્શક અને સરળ ૫ પગલાંમાં તમારી જરૂરિયાત મુજબ યોગ્ય વીમા નિર્ણય લો.',
                en: 'Make a confident, informed insurance decision in 5 transparent steps.',
              })}
            </p>
          </div>

          {/* Desktop connector line */}
          <ProcessConnectorGraphic />

          {/* Steps — vertical on mobile, 5-col on desktop */}
          <div className="flex flex-col gap-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:items-stretch">
            {PROCESS_STEPS.map((step, index) => {
              const icon = STEP_ICONS[index] ?? 'circle';
              const isLast = index === PROCESS_STEPS.length - 1;

              return (
                <div key={step.numeral.en} className="relative flex items-stretch gap-3 xs:gap-3.5 lg:block mb-0">

                  {/* Mobile vertical timeline rail */}
                  <div className="lg:hidden flex flex-col items-center shrink-0 pt-1" aria-hidden="true">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent-yellow text-deep-purple border-2 border-deep-purple font-label text-label-md font-bold shadow-[0_2px_0_#351078] shrink-0 z-10">
                      {t(step.numeral)}
                    </span>
                    {!isLast && (
                      <div className="sk-step-rail" />
                    )}
                  </div>

                  {/* Step card */}
                  <article className="flex-1 h-auto lg:h-full bg-cloud-white rounded-2xl lg:rounded-xl border-2 border-deep-purple p-3.5 xs:p-4 shadow-[0_3px_0_#351078] flex flex-col gap-2.5 lg:gap-3 mb-3.5 lg:mb-0">

                    {/* Desktop header: number + icon */}
                    <div className="hidden lg:flex w-full items-center justify-between gap-2 shrink-0">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent-yellow text-deep-purple border-2 border-deep-purple font-label text-label-md shrink-0">
                        {t(step.numeral)}
                      </span>
                      <div className="flex w-12 h-12 rounded-[8px] bg-royal-purple border-2 border-deep-purple items-center justify-center shrink-0">
                        <span
                          className="material-symbols-outlined text-2xl text-accent-yellow"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          {icon}
                        </span>
                      </div>
                    </div>

                    {/* Mobile icon + title inline */}
                    <div className="flex items-center gap-2.5 lg:block">
                      <div className="lg:hidden flex w-10 h-10 rounded-xl bg-royal-purple border-2 border-deep-purple items-center justify-center shrink-0">
                        <span
                          className="material-symbols-outlined text-xl text-accent-yellow"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          {icon}
                        </span>
                      </div>
                      <h3 className="font-headline text-[16px] xs:text-[17px] leading-[1.35] sm:text-headline-sm text-deep-purple">
                        {t(step.title)}
                      </h3>
                    </div>

                    <p className="font-body text-[13.5px] xs:text-[14px] leading-[1.6] sm:text-body-sm text-light-on-surface-variant">
                      {t(step.description)}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </SectionContainer>

      {/* ════════════════════════════════════════════════
          GUIDES & INTERACTIVE Q&A SECTION
          ════════════════════════════════════════════════ */}
      <SectionContainer id="guides" className="bg-light-surface">
        <div className="flex flex-col gap-5 xs:gap-6 sm:gap-8">

          {/* Section header */}
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs sm:text-label-sm text-deep-green bg-warm-cream border border-deep-purple px-3 py-1 rounded-full self-start">
              {t({ gu: 'માર્ગદર્શન અને Q&A', en: 'Guides & Quick Q&A' })}
            </span>
            <h2 className="font-headline sk-section-title md:text-headline-lg text-deep-purple">
              {t({
                gu: 'ગુજરાતીમાં વીમા સમજણ અને માર્ગદર્શન',
                en: 'Essential Insurance Guides & Quick Q&A',
              })}
            </h2>
            <p className="font-body text-[14px] xs:text-[14.5px] leading-[1.6] sm:text-body-md text-light-on-surface-variant">
              {t({
                gu: 'પોલિસી ખરીદતા પહેલા દરેક પરિવારે જાણવા જેવી પાયાની વાતો.',
                en: 'Core concepts every family should check before choosing a policy.',
              })}
            </p>
          </div>

          {/* Guide cards
              Mobile (< md): full-width stacked, in-place accordion
              Tablet/Desktop (md+): 3-col grid + shared expanded panel
          */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 xs:gap-4 sm:gap-5 md:gap-6 items-stretch">
            {GUIDES.map((guide) => {
              const isExpanded = activeGuide?.id === guide.id;
              return (
                <div
                  key={guide.id}
                  className={`h-full rounded-2xl md:rounded-xl border-2 border-deep-purple transition-all duration-state-change flex flex-col justify-between ${
                    isExpanded
                      ? 'bg-primary-tint shadow-[0_5px_0_#351078]'
                      : 'bg-cloud-white text-light-on-surface hover:bg-primary-tint/50 shadow-[0_3px_0_rgba(53,16,120,0.12)] md:shadow-none'
                  }`}
                >
                  {/* Guide card header / toggle */}
                  <button
                    type="button"
                    onClick={() => setActiveGuideId(isExpanded ? null : guide.id)}
                    aria-expanded={isExpanded}
                    className="w-full h-full text-left group p-4 xs:p-5 sm:p-6 flex flex-col justify-between gap-3.5 xs:gap-4 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple rounded-2xl md:rounded-xl"
                  >
                    <div className="flex flex-col gap-2">
                      <span className="inline-flex items-center self-start px-2.5 py-0.5 rounded-full bg-warm-cream border border-deep-purple/25 font-label text-xs sm:text-label-sm text-deep-green">
                        {t(guide.kicker)}
                      </span>
                      <h3 className="font-headline text-[17px] xs:text-[18px] leading-[1.35] sm:text-headline-sm text-deep-purple group-hover:text-light-primary">
                        {t(guide.title)}
                      </h3>
                      <p className="font-body text-[14px] xs:text-[14.5px] leading-[1.6] sm:text-body-md text-light-on-surface-variant">
                        {t(guide.summary)}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-between gap-2 w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-warm-cream/80 border border-deep-purple/20 font-label text-[14px] sm:text-label-md text-light-primary">
                      <span>
                        {isExpanded
                          ? t({ gu: 'વિગત બંધ કરો', en: 'Close Details' })
                          : t({ gu: 'વધુ વાંચો', en: 'Read More' })}
                      </span>
                      <span className="material-symbols-outlined text-lg" aria-hidden="true">
                        {isExpanded ? 'expand_less' : 'arrow_forward'}
                      </span>
                    </span>
                  </button>

                  {/* Mobile in-place accordion body */}
                  {isExpanded && (
                    <div className="md:hidden px-4 xs:px-5 pb-5 pt-3 border-t border-deep-purple/20 flex flex-col gap-4">
                      <ul className="flex flex-col gap-3">
                        {guide.keyPoints.map((point) => (
                          <li key={point.en} className="flex items-start gap-2.5 font-body text-[14px] xs:text-[14.5px] leading-[1.6] text-light-on-surface">
                            <span className="material-symbols-outlined text-xl text-deep-green mt-0.5 shrink-0" aria-hidden="true">check_circle</span>
                            <span>{t(point)}</span>
                          </li>
                        ))}
                      </ul>
                      <ActionButton
                        as="a"
                        href="#enquiry"
                        onClick={() => onSelectCategory(guide.category)}
                        variant="primary"
                        className="w-full min-h-[50px] px-5 py-2.5 rounded-xl"
                      >
                        <span className="font-label text-label-md">
                          {t({ gu: 'આ વિષય પર સલાહ લો', en: 'Ask About This Topic' })}
                        </span>
                        <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                      </ActionButton>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop/Tablet shared expanded guide panel */}
          {activeGuide && (
            <div
              role="region"
              aria-label={t(activeGuide.title)}
              className="hidden md:flex rounded-xl bg-warm-cream border-2 border-deep-purple p-6 md:p-8 shadow-[0_6px_0_#351078] flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3 border-b border-light-outline pb-3">
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-label text-label-sm text-deep-green">{t(activeGuide.kicker)}</span>
                  <h3 className="font-headline text-headline-md text-deep-purple">{t(activeGuide.title)}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGuideId(null)}
                  aria-label={t({ gu: 'માર્ગદર્શન બંધ કરો', en: 'Close guide' })}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[8px] bg-cloud-white border border-deep-purple text-deep-purple hover:bg-primary-tint cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">close</span>
                </button>
              </div>
              <ul className="flex flex-col gap-3">
                {activeGuide.keyPoints.map((point) => (
                  <li key={point.en} className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface">
                    <span className="material-symbols-outlined text-xl text-deep-green mt-0.5 shrink-0" aria-hidden="true">check_circle</span>
                    <span>{t(point)}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <ActionButton
                  as="a"
                  href="#enquiry"
                  onClick={() => onSelectCategory(activeGuide.category)}
                  variant="primary"
                  className="w-auto min-h-[44px] px-6 py-2.5"
                >
                  <span className="font-label text-label-lg">
                    {t({ gu: 'આ વિષય પર સલાહ લો', en: 'Ask About This Topic' })}
                  </span>
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">arrow_forward</span>
                </ActionButton>
              </div>
            </div>
          )}

          {/* ── Interactive Q&A Card ── */}
          <div className="rounded-2xl bg-warm-cream border-2 border-deep-purple shadow-[0_6px_0_#351078] p-4 xs:p-5 sm:p-6 flex flex-col gap-4 xs:gap-5">

            {/* Top row: icon + answer */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-3.5 xs:gap-4 sm:gap-5">

              {/* Mobile: icon + kicker + question header inline */}
              <div className="flex items-center gap-3 xs:gap-3.5 sm:block shrink-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQa.id}
                    initial={{ opacity: 0, scale: 0.78, rotate: -6 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.78, rotate: 6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="w-14 h-14 xs:w-16 xs:h-16 sm:w-24 sm:h-24 rounded-2xl bg-royal-purple border-2 border-deep-purple shadow-[0_4px_0_#351078] flex items-center justify-center shrink-0"
                  >
                    <QaTopicIcon topicId={currentQa.id} />
                  </motion.div>
                </AnimatePresence>

                {/* Mobile question header (hidden on sm+) */}
                <div className="flex flex-col gap-0.5 sm:hidden min-w-0">
                  <div className="inline-flex items-center gap-1.5">
                    <QaHeaderIcon className="w-5 h-5 shrink-0" />
                    <span className="font-label text-xs text-light-primary font-semibold">
                      {t({ gu: 'ઝડપી Q&A', en: 'Quick Q&A' })}
                    </span>
                  </div>
                  <h3 className="font-headline text-[15px] xs:text-[16px] leading-[1.35] text-deep-purple">
                    {t(currentQa.question)}
                  </h3>
                </div>
              </div>

              {/* Answer area */}
              <div className="flex flex-col gap-1.5 flex-1 min-w-0 sm:pt-0.5">
                <div className="hidden sm:inline-flex items-center gap-2 mb-0.5">
                  <QaHeaderIcon className="w-6 h-6 shrink-0" />
                  <span className="font-label text-label-sm text-light-primary font-semibold">
                    {t({ gu: 'શિવકવચ પૂછો — ઝડપી Q&A', en: 'Ask Shivkavach — Quick Q&A' })}
                  </span>
                </div>
                {/* Answer card — bordered on mobile, plain on desktop */}
                <div className="rounded-xl sm:rounded-none bg-cloud-white sm:bg-transparent border border-deep-purple/20 sm:border-0 p-3.5 xs:p-4 sm:p-0">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currentQa.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="font-body text-[14.5px] xs:text-[15px] leading-[1.65] sm:text-body-lg text-light-on-surface sk-qa-answer"
                    >
                      {t(currentQa.answer)}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Question selector buttons — 1-col on xs, 2-col on sm+ */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 xs:gap-2.5">
              {MASCOT_QA_ITEMS.map((item, idx) => {
                const isActive = idx === activeQaIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveQaIndex(idx)}
                    className={`min-h-[52px] px-3.5 xs:px-4 py-3 rounded-xl border-2 text-left font-label text-[13.5px] xs:text-[14px] sm:text-label-md transition-all duration-state-change cursor-pointer flex items-center justify-between gap-2.5 ${
                      isActive
                        ? 'bg-accent-yellow text-deep-purple border-deep-purple shadow-[0_3px_0_#351078] font-bold'
                        : 'bg-cloud-white text-deep-purple border-deep-purple hover:bg-primary-tint'
                    }`}
                  >
                    <span className="leading-snug">{t(item.question)}</span>
                    {isActive && (
                      <span className="material-symbols-outlined text-lg shrink-0 text-deep-purple" aria-hidden="true">check_circle</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom action link */}
            <div className="flex justify-stretch sm:justify-end pt-1">
              <a
                href="#enquiry"
                onClick={() => onSelectCategory(currentQa.category)}
                className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[48px] px-4 py-2.5 sm:p-0 rounded-xl sm:rounded-none bg-cloud-white/90 sm:bg-transparent border border-deep-purple/20 sm:border-0 font-label text-label-md text-light-primary hover:underline"
              >
                <span>{t({ gu: 'આ વિષય પર વધુ પૂછો', en: 'Ask more about this topic' })}</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>

        </div>
      </SectionContainer>
    </>
  );
}

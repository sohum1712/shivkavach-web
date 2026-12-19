import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  FINDER_GOAL_OPTIONS,
  FINDER_MAP,
  FINDER_WHO_OPTIONS,
  HOTLINKED_IMAGES,
  type FinderGoal,
  type FinderWho,
  type InsuranceCategory,
} from '../data/shivkavachData';

import { ResilientImage } from './ResilientImage';
import { ActionButton } from './ui/ActionButton';
import { SectionContainer } from './ui/SectionContainer';

interface PlanFinderSectionProps {
  onSelectCategory: (category: InsuranceCategory) => void;
}

function getFinderIcon(who: FinderWho, goal: FinderGoal): string {
  if (goal === 'future') return 'savings';
  if (goal === 'medical') return 'local_hospital';
  if (who === 'family') return 'family_restroom';
  if (who === 'vehicle') return 'directions_car';
  if (who === 'home') return 'home';
  return 'storefront';
}

export function PlanFinderSection({ onSelectCategory }: PlanFinderSectionProps) {
  const { t } = useLanguage();
  const [selectedWho, setSelectedWho] = useState<FinderWho>('family');
  const [selectedGoal, setSelectedGoal] = useState<FinderGoal>('medical');

  const recommendation = FINDER_MAP[`${selectedWho}-${selectedGoal}`] ?? FINDER_MAP['family-medical'];
  const finderIcon = getFinderIcon(selectedWho, selectedGoal);

  return (
    <SectionContainer id="plan-finder" className="bg-warm-cream border-t-2 border-deep-purple">

      <div className="bg-cloud-white rounded-2xl border-2 border-deep-purple shadow-[0_6px_0_#351078] overflow-hidden">

        {/* ── Card Header ── */}
        <div className="p-4 xs:p-5 sm:p-6 md:p-8 border-b border-light-outline">
          <div className="flex items-center gap-3 xs:gap-4">
            <ResilientImage
              src={HOTLINKED_IMAGES.planFinderSticker}
              alt={t({ gu: 'સાચી વીમા યોજના પસંદગી', en: 'Plan Finder' })}
              className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 rounded-xl border-2 border-deep-purple object-cover shrink-0"
              fallbackTitle={t({ gu: 'યોજના શોધક', en: 'Plan Finder' })}
              fallbackIcon="search"
            />
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-label text-[11px] xs:text-xs text-deep-green bg-warm-cream border border-deep-purple px-2.5 py-1 rounded-full self-start">
                {t({ gu: '૩ પગલાંમાં યોજના શોધો', en: 'Find a Plan in 3 Steps' })}
              </span>
              <h2 className="font-headline text-[18px] xs:text-[20px] sm:text-[22px] leading-[1.3] font-bold text-deep-purple">
                {t({ gu: 'સાચી વીમા યોજના કઈ રીતે પસંદ કરશો?', en: 'How to Choose the Right Insurance Plan?' })}
              </h2>
            </div>
          </div>
        </div>

        {/* ── Interactive Steps ── */}
        <div className="p-4 xs:p-5 sm:p-6 md:p-8 flex flex-col gap-6">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

            {/* Steps 1 & 2 */}
            <div className="lg:col-span-7 flex flex-col gap-6">

              {/* ── Step 1: Who ──
                  Layout: 2×2 grid on ALL mobile sizes.
                  Each button: icon stacked above label, NO inline checkmark crowding.
              ── */}
              <div className="flex flex-col gap-3">
                {/* Step heading */}
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent-yellow text-deep-purple border-2 border-deep-purple font-label text-[13px] font-bold shrink-0">
                    {t({ gu: '૧', en: '1' })}
                  </span>
                  <h3 className="font-headline text-[15px] xs:text-[16px] sm:text-[18px] leading-[1.3] font-semibold text-deep-purple">
                    {t({ gu: 'કોના માટે સુરક્ષા શોધો છો?', en: 'Who are you protecting?' })}
                  </h3>
                </div>

                {/* Always 2×2 grid — avoids single-col overflow on tiny screens */}
                <div className="grid grid-cols-2 gap-2.5">
                  {FINDER_WHO_OPTIONS.map((option) => {
                    const isSelected = selectedWho === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedWho(option.id)}
                        className={`
                          relative min-h-[72px] p-3 rounded-xl border-2 border-deep-purple
                          flex flex-col items-start justify-between gap-1.5
                          font-label text-[13px] xs:text-[14px] text-left leading-snug
                          transition-all duration-150 cursor-pointer
                          ${isSelected
                            ? 'bg-accent-yellow text-deep-purple shadow-[0_3px_0_#351078] font-bold'
                            : 'bg-warm-cream text-deep-purple hover:bg-primary-tint/60'
                          }
                        `}
                      >
                        {/* Selected checkmark badge — top-right corner, doesn't crowd text */}
                        {isSelected && (
                          <span
                            className="absolute top-2 right-2 w-5 h-5 rounded-full bg-deep-purple text-accent-yellow flex items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                          </span>
                        )}

                        {/* Icon */}
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-deep-purple/15' : 'bg-deep-purple/8'
                          }`}
                          aria-hidden="true"
                        >
                          <span className="material-symbols-outlined text-[20px]">{option.icon}</span>
                        </span>

                        {/* Label — full width, wraps naturally */}
                        <span className="w-full pr-5">{t(option.label)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── Step 2: Goal ──
                  Layout: stacked 1-col on mobile (<xs), 3-col on xs+.
                  Each button: icon left, label right, NO checkmark fighting for space.
              ── */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent-yellow text-deep-purple border-2 border-deep-purple font-label text-[13px] font-bold shrink-0">
                    {t({ gu: '૨', en: '2' })}
                  </span>
                  <h3 className="font-headline text-[15px] xs:text-[16px] sm:text-[18px] leading-[1.3] font-semibold text-deep-purple">
                    {t({ gu: 'મુખ્ય પ્રાથમિકતા શું છે?', en: 'What is your priority?' })}
                  </h3>
                </div>

                {/* 1-col below 360px, 3-col from 360px up */}
                <div className="grid grid-cols-1 xs:grid-cols-3 gap-2.5">
                  {FINDER_GOAL_OPTIONS.map((option) => {
                    const isSelected = selectedGoal === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedGoal(option.id)}
                        className={`
                          relative min-h-[56px] xs:min-h-[80px] px-3 py-3 xs:py-4
                          rounded-xl border-2 border-deep-purple
                          flex xs:flex-col items-center xs:items-start gap-2.5 xs:gap-2
                          font-label text-[13px] xs:text-[12px] sm:text-[13px] text-left leading-snug
                          transition-all duration-150 cursor-pointer
                          ${isSelected
                            ? 'bg-accent-yellow text-deep-purple shadow-[0_3px_0_#351078] font-bold'
                            : 'bg-warm-cream text-deep-purple hover:bg-primary-tint/60'
                          }
                        `}
                      >
                        {/* Selected indicator — corner badge on xs+, inline on tiny */}
                        {isSelected && (
                          <span
                            className="hidden xs:flex absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-deep-purple text-accent-yellow items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            <span className="material-symbols-outlined text-[11px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                          </span>
                        )}

                        {/* Icon */}
                        <span
                          className={`w-7 h-7 xs:w-8 xs:h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-deep-purple/15' : 'bg-deep-purple/8'
                          }`}
                          aria-hidden="true"
                        >
                          <span className="material-symbols-outlined text-[18px] xs:text-[20px]">{option.icon}</span>
                        </span>

                        {/* Label */}
                        <span className="leading-snug">{t(option.label)}</span>

                        {/* Inline check on smallest screens only */}
                        {isSelected && (
                          <span className="xs:hidden ml-auto shrink-0 material-symbols-outlined text-[18px] text-deep-purple" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                            check_circle
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ── Down-arrow connector (mobile only) ── */}
            <div className="flex lg:hidden items-center justify-center" aria-hidden="true">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-tint border border-deep-purple/25 text-deep-purple">
                <span className="material-symbols-outlined text-base text-royal-purple">arrow_downward</span>
                <span className="font-label text-[12px]">{t({ gu: 'તમારું સૂચન', en: 'See your match' })}</span>
              </div>
            </div>

            {/* ── Step 3: Live Recommendation ── */}
            <div
              aria-live="polite"
              className="lg:col-span-5 bg-royal-purple text-cloud-white rounded-2xl border-2 border-deep-purple p-4 xs:p-5 sm:p-6 shadow-[0_5px_0_#351078] flex flex-col gap-4"
            >
              {/* Header: step badge + animated icon */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent-yellow text-deep-purple border-2 border-deep-purple font-label text-[13px] font-bold shrink-0">
                    {t({ gu: '૩', en: '3' })}
                  </span>
                  <span className="font-label text-[13px] sm:text-[14px] text-accent-yellow font-bold">
                    {t({ gu: 'તમારા માટે સૂચન', en: 'Recommended For You' })}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedWho}-${selectedGoal}`}
                    initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.75, rotate: 8 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="w-14 h-14 xs:w-16 xs:h-16 rounded-xl border-2 border-accent-yellow bg-deep-purple flex items-center justify-center shrink-0 shadow-[0_3px_0_#1E0060]"
                    aria-hidden="true"
                  >
                    <span
                      className="material-symbols-outlined text-3xl text-accent-yellow"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {finderIcon}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Recommendation text */}
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-[17px] xs:text-[18px] leading-[1.3] font-bold text-cloud-white">
                  {t(recommendation.title)}
                </h3>
                <p className="font-body text-[13.5px] xs:text-[14px] leading-[1.6] text-warm-cream">
                  {t(recommendation.desc)}
                </p>
              </div>

              {/* Checklist */}
              <ul className="flex flex-col gap-2 bg-deep-purple/45 rounded-xl p-3.5 border border-outline-purple/35 font-body text-[13px] xs:text-[13.5px] leading-[1.55] text-cloud-white">
                {recommendation.checks.map((check) => (
                  <li key={check.gu} className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-lg text-accent-yellow shrink-0 mt-0.5" aria-hidden="true">check_circle</span>
                    <span>{t(check)}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <ActionButton
                as="a"
                href="#enquiry"
                onClick={() => onSelectCategory(recommendation.cat)}
                variant="primary"
                className="w-full min-h-[52px] px-6 py-3 rounded-xl sm:rounded-[8px]"
              >
                <span className="font-label text-[15px] font-bold">
                  {t({ gu: 'આ યોજના માટે સલાહ લો', en: 'Get Advice on This Plan' })}
                </span>
                <span className="material-symbols-outlined text-xl" aria-hidden="true">arrow_forward</span>
              </ActionButton>
            </div>

          </div>
        </div>
      </div>
    </SectionContainer>
  );
}

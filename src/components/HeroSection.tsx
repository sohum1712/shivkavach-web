import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { HOTLINKED_IMAGES } from '../data/shivkavachData';
import { ResilientImage } from './ResilientImage';
import { OrnateCornerMotif } from './ServiceIcons';
import { ActionButton } from './ui/ActionButton';
import { SectionContainer } from './ui/SectionContainer';
import { HeroShieldAura } from './ui/SectionGraphics';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <>
      {/* ════════════════════════════════════════════════
          HERO SECTION — Mobile-First, Desktop Split
          ════════════════════════════════════════════════ */}
      <section className="sk-sunburst relative overflow-hidden border-b-4 border-deep-purple">
        <OrnateCornerMotif className="absolute bottom-0 left-0 scale-y-[-1]" />
        <OrnateCornerMotif className="absolute bottom-0 right-0 scale-[-1]" />

        {/* ── MOBILE LAYOUT (< lg): vertically stacked, single column ── */}
        <div className="max-w-[1200px] mx-auto px-4 xs:px-4 sm:px-6 pt-[70px] xs:pt-[76px] sm:pt-[88px] pb-6 xs:pb-8 sm:pb-10 lg:pt-32 lg:pb-16 relative z-10">

          {/* ─ Mobile: Badge ─ */}
          <div className="mb-3 xs:mb-4 flex items-start">
            <span className="inline-flex items-center gap-1.5 xs:gap-2 px-2.5 xs:px-3 py-1.5 rounded-full bg-deep-purple text-accent-yellow border border-accent-yellow shadow-sm">
              <span className="material-symbols-outlined text-sm xs:text-base" aria-hidden="true">verified_user</span>
              <span className="font-label text-[11px] xs:text-xs sm:text-label-sm">
                {t({ gu: 'તમારી સુરક્ષા, અમારી પ્રાથમિકતા', en: 'Your Protection, Our Priority' })}
              </span>
            </span>
          </div>

          {/* ─────────────────────────────────────────────────────────
              MOBILE layout: stacked in document order
                1. Heading
                2. Illustration (centered, capped width)
                3. Body + CTAs + Trust chips
              DESKTOP (lg+): 12-col grid, illustration in right column
              ───────────────────────────────────────────────────────── */}

          {/* ── 1. Main Heading (mobile top / desktop left) ── */}
          <div className="lg:hidden mb-3 xs:mb-4">
            <h1 className="font-display sk-hero-title text-cloud-white text-balance drop-shadow-[0_3px_0_#351078]">
              {t({
                gu: 'તમારા પરિવાર અને ભવિષ્યની સુરક્ષા માટે યોગ્ય વીમા માર્ગદર્શન.',
                en: 'Clear, Honest Insurance Guidance for Your Family & Future.',
              })}
            </h1>
          </div>

          {/* ── 2. Hero Illustration (mobile center / desktop right) ── */}
          <div className="lg:hidden flex justify-center mb-4 xs:mb-5">
            <div className="relative w-full max-w-[260px] xs:max-w-[300px] mlg:max-w-[320px] sm:max-w-sm mx-auto p-1">
              <HeroShieldAura />
              <div className="relative z-10 rounded-2xl border-2 border-deep-purple bg-royal-purple shadow-[0_6px_0_#351078] overflow-hidden">
                <ResilientImage
                  src={HOTLINKED_IMAGES.heroFamilyShield}
                  alt={t({
                    gu: 'છત્રી અને સુરક્ષા કવચ નીચે સુરક્ષિત ગુજરાતી પરિવાર',
                    en: 'Protected family under Shivkavach shield umbrella',
                  })}
                  className="w-full h-auto max-h-[200px] xs:max-h-[230px] mlg:max-h-[260px] object-cover"
                  fallbackTitle={t({ gu: 'પરિવાર સુરક્ષા કવચ', en: 'Family Protection Shield' })}
                  fallbackIcon="family_restroom"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, x: -16, scale: 0.88 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.15 }}
                className="z-20 absolute left-0 -bottom-2 w-12 h-12 xs:w-14 xs:h-14 rounded-xl xs:rounded-2xl border-2 border-accent-yellow bg-deep-purple shadow-[0_4px_0_#1E0060] flex items-center justify-center"
                aria-hidden="true"
              >
                <svg viewBox="0 0 48 54" className="w-7 h-7 xs:w-8 xs:h-8" fill="none" aria-hidden="true">
                  <path d="M24 2L44 10V26C44 37 35 46 24 50C13 46 4 37 4 26V10L24 2Z" fill="#6938F5" stroke="#FFE44D" strokeWidth="2.5" strokeLinejoin="round"/>
                  <path d="M15 26L21 32L33 19" stroke="#FFE44D" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="24" cy="12" r="3" fill="#FFE44D" opacity="0.6"/>
                </svg>
              </motion.div>
            </div>
          </div>

          {/* Desktop grid wrapper (lg+) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-x-10 lg:gap-y-5 items-center">

            {/* ─── Col A: Heading + Body + CTAs (lg+) ─── */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end flex flex-col items-start gap-3 sm:gap-4">

              {/* Badge (desktop only) */}
              <span className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-deep-purple text-accent-yellow border border-accent-yellow shadow-sm">
                <span className="material-symbols-outlined text-base" aria-hidden="true">verified_user</span>
                <span className="font-label text-label-sm">
                  {t({ gu: 'તમારી સુરક્ષા, અમારી પ્રાથમિકતા', en: 'Your Protection, Our Priority' })}
                </span>
              </span>

              {/* Desktop Heading (hidden on mobile — rendered above) */}
              <h1 className="hidden lg:block font-display sk-hero-title lg:text-display-lg text-cloud-white text-balance drop-shadow-[0_3px_0_#351078]">
                {t({
                  gu: 'તમારા પરિવાર અને ભવિષ્યની સુરક્ષા માટે યોગ્ય વીમા માર્ગદર્શન.',
                  en: 'Clear, Honest Insurance Guidance for Your Family & Future.',
                })}
              </h1>
            </div>

            {/* ─── Col B: Hero Illustration (desktop right column only) ─── */}
            <div className="hidden lg:flex lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex-col items-center">
              {/* On mobile: compact image, not oversized */}
              <div className="relative w-full max-w-[260px] xs:max-w-[300px] mlg:max-w-[320px] sm:max-w-sm lg:max-w-md mx-auto p-1">
                <HeroShieldAura />

                {/* Main Family Shield Card */}
                <div className="relative z-10 rounded-2xl border-2 border-deep-purple bg-royal-purple shadow-[0_6px_0_#351078] overflow-hidden">
                  <ResilientImage
                    src={HOTLINKED_IMAGES.heroFamilyShield}
                    alt={t({
                      gu: 'છત્રી અને સુરક્ષા કવચ નીચે સુરક્ષિત ગુજરાતી પરિવાર',
                      en: 'Protected family under Shivkavach shield umbrella',
                    })}
                    className="w-full h-auto max-h-[200px] xs:max-h-[230px] mlg:max-h-[260px] sm:max-h-none object-cover"
                    fallbackTitle={t({ gu: 'પરિવાર સુરક્ષા કવચ', en: 'Family Protection Shield' })}
                    fallbackIcon="family_restroom"
                  />
                </div>

                {/* Animated Shield Badge Accent */}
                <motion.div
                  initial={{ opacity: 0, x: -16, scale: 0.88 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.15 }}
                  className="z-20 absolute left-0 sm:-left-4 -bottom-2 sm:-bottom-3 w-12 h-12 xs:w-14 xs:h-14 sm:w-20 sm:h-20 rounded-xl xs:rounded-2xl border-2 border-accent-yellow bg-deep-purple shadow-[0_4px_0_#1E0060] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 48 54" className="w-7 h-7 xs:w-8 xs:h-8 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
                    <path d="M24 2L44 10V26C44 37 35 46 24 50C13 46 4 37 4 26V10L24 2Z" fill="#6938F5" stroke="#FFE44D" strokeWidth="2.5" strokeLinejoin="round"/>
                    <path d="M15 26L21 32L33 19" stroke="#FFE44D" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="24" cy="12" r="3" fill="#FFE44D" opacity="0.6"/>
                  </svg>
                </motion.div>
              </div>
            </div>

            {/* ─── Col A cont: Body copy + CTAs + Trust chips ─── */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start flex flex-col items-start gap-4 sm:gap-5">

              <p className="font-body text-[14.5px] leading-[1.65] xs:text-[15px] sm:text-body-lg text-warm-cream max-w-prose text-pretty">
                {t({
                  gu: 'આરોગ્ય, જીવન, વાહન, ઘર અને વ્યવસાય વીમા વિશે સરળ ગુજરાતી ભાષામાં માહિતી અને માર્ગદર્શન મેળવો.',
                  en: 'Understand health, life, motor, home, and business insurance in simple Gujarati and English without confusing jargon.',
                })}
              </p>

              {/* CTAs — full-width stacked on mobile, side-by-side on sm+ */}
              <div className="w-full flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 xs:gap-3 sm:gap-4">
                <ActionButton
                  as="a"
                  href="#enquiry"
                  variant="primary"
                  className="w-full xs:w-auto min-h-[52px] px-5 xs:px-6 sm:px-8 py-3 rounded-xl sm:rounded-[8px] text-base"
                >
                  <span className="font-label text-label-lg">
                    {t({ gu: 'માર્ગદર્શન મેળવો', en: 'Get Guidance' })}
                  </span>
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">arrow_forward</span>
                </ActionButton>

                <ActionButton
                  as="a"
                  href="#services"
                  variant="secondary"
                  className="w-full xs:w-auto min-h-[52px] px-5 xs:px-6 sm:px-8 py-3 rounded-xl sm:rounded-[8px]"
                >
                  <span className="font-label text-label-lg">
                    {t({ gu: 'અમારી સેવાઓ જુઓ', en: 'Explore Services' })}
                  </span>
                </ActionButton>
              </div>

              {/* Trust Pills */}
              <ul className="w-full flex flex-wrap items-center gap-2 xs:gap-2.5 sm:gap-x-5 sm:gap-y-2 pt-0.5">
                {[
                  { gu: 'સાચો વીમો', en: 'Right Cover' },
                  { gu: 'સાચી યોજના', en: 'Clear Plan' },
                  { gu: 'સુરક્ષિત ભવિષ્ય', en: 'Secure Future' },
                ].map((item) => (
                  <li
                    key={item.en}
                    className="inline-flex items-center gap-1.5 px-2.5 xs:px-3 py-1.5 sm:p-0 rounded-full bg-deep-purple/60 sm:bg-transparent border border-accent-yellow/35 sm:border-0 text-cloud-white"
                  >
                    <span className="material-symbols-outlined text-base sm:text-xl text-accent-yellow" aria-hidden="true">check_circle</span>
                    <span className="font-label text-[11px] xs:text-xs sm:text-label-md">{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Ornamental border strip */}
        <div className="h-3 bg-deep-purple sk-ornate-strip" aria-hidden="true" />
      </section>

      {/* ════════════════════════════════════════════════
          TRUST & PROMISE STRIP
          Mobile: stacked cards with borders
          Tablet/Desktop: 3-col horizontal strip
          ════════════════════════════════════════════════ */}
      <SectionContainer padded={false} className="bg-warm-cream border-b-2 border-deep-purple py-4 xs:py-5 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 xs:gap-3 sm:gap-4 md:gap-6">

          {[
            {
              icon: 'translate',
              title: { gu: 'સરળ ગુજરાતીમાં સમજણ', en: 'Easy-to-Understand Guidance' },
              body: {
                gu: 'પોલિસીના નિયમો, શરતો અને અપવાદો ગૂંચવણ વગર સરળ ભાષામાં સમજો.',
                en: 'Understand policy terms, coverage conditions, and exclusions without jargon.',
              },
            },
            {
              icon: 'handshake',
              title: { gu: 'જરૂરિયાત મુજબ માર્ગદર્શન', en: 'Need-Based Options' },
              body: {
                gu: 'વ્યક્તિગત, પરિવાર અને વ્યવસાયની જરૂરિયાત પ્રમાણે યોગ્ય વિકલ્પોની સમજ.',
                en: 'Tailored explanations matching individual, family, and business priorities.',
              },
            },
            {
              icon: 'support_agent',
              title: { gu: 'પોલિસી પછીની સહાય', en: 'Post-Policy Support' },
              body: {
                gu: 'રિન્યૂઅલ, દસ્તાવેજો અને ક્લેમ પ્રક્રિયામાં વીમા કંપનીના નિયમો મુજબ સહાય.',
                en: 'Dedicated help with renewals, documentation, and insurer claim procedures.',
              },
            },
          ].map((item) => (
            <div
              key={item.icon}
              className="flex items-start gap-3 xs:gap-3.5 sm:gap-4 bg-cloud-white sm:bg-transparent rounded-xl sm:rounded-none border-2 sm:border-0 border-deep-purple/20 p-3 xs:p-3.5 sm:p-0 shadow-[0_2px_0_rgba(53,16,120,0.1)] sm:shadow-none"
            >
              <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 rounded-[10px] bg-accent-yellow border-2 border-deep-purple flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl xs:text-2xl text-deep-purple" aria-hidden="true">{item.icon}</span>
              </div>
              <div className="flex flex-col gap-0.5 xs:gap-1 min-w-0">
                <h2 className="font-headline text-[15px] xs:text-[16px] leading-[1.35] sm:text-headline-sm text-deep-purple">
                  {t(item.title)}
                </h2>
                <p className="font-body text-[13px] xs:text-body-sm text-light-on-surface-variant leading-relaxed">
                  {t(item.body)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SectionContainer>
    </>
  );
}

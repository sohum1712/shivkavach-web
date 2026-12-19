import { useEffect, useRef, useState } from 'react';
import { useLanguage, type LocalizedText } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/shivkavachData';
import { useScrollState } from '../hooks/useScrollState';
import { ShivkavachLogo } from './ShivkavachLogo';

const NAV_LINKS: { id: string; href: string; icon: string; label: LocalizedText }[] = [
  { id: 'top',          href: '#top',          icon: 'home',        label: { gu: 'હોમ',               en: 'Home' } },
  { id: 'services',     href: '#services',     icon: 'shield',      label: { gu: 'સેવાઓ',             en: 'Services' } },
  { id: 'plan-finder',  href: '#plan-finder',  icon: 'tune',        label: { gu: 'યોજના શોધો',        en: 'Plan Finder' } },
  { id: 'guides',       href: '#guides',       icon: 'menu_book',   label: { gu: 'માર્ગદર્શન અને Q&A', en: 'Guides & Q&A' } },
  { id: 'reels',        href: '#reels',        icon: 'play_circle', label: { gu: 'રીલ્સ',             en: 'Reels' } },
  { id: 'testimonials', href: '#testimonials', icon: 'reviews',     label: { gu: 'અનુભવો',            en: 'Reviews' } },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isScrolled, activeSection } = useScrollState(SECTION_IDS);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={navContainerRef}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 pointer-events-none ${
        isScrolled || mobileMenuOpen
          ? 'bg-deep-purple/97 backdrop-blur-md border-b border-accent-yellow/30 shadow-[0_4px_16px_rgba(30,0,96,0.32)]'
          : 'bg-royal-purple/85 backdrop-blur-md border-b border-deep-purple/40'
      }`}
    >
      {/* ─── Main Header Bar ─── */}
      <div className="max-w-[1200px] mx-auto px-3.5 xs:px-4 md:px-6 h-[58px] xs:h-[62px] sm:h-16 lg:h-[76px] flex items-center justify-between gap-2 xs:gap-3">

        {/* Logo */}
        <a
          href="#top"
          onClick={() => setMobileMenuOpen(false)}
          className="pointer-events-auto flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-yellow rounded-md"
        >
          <ShivkavachLogo size="md" />
        </a>

        {/* Desktop Floating Pill Nav (lg+) */}
        <nav
          aria-label={t({ gu: 'મુખ્ય નેવિગેશન', en: 'Main navigation' })}
          className="pointer-events-auto hidden lg:flex items-center gap-0.5 rounded-full bg-cloud-white/95 backdrop-blur-md border border-deep-purple/15 shadow-[0_4px_18px_rgba(29,25,41,0.12)] p-1.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 xl:px-3.5 py-2 rounded-full font-label text-[13px] xl:text-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isActive
                    ? 'text-deep-purple font-bold bg-warm-cream'
                    : 'text-light-on-surface-variant hover:text-deep-purple hover:bg-primary-tint/50'
                }`}
              >
                {t(link.label)}
              </a>
            );
          })}
          <a
            href="#enquiry"
            className="ml-1 inline-flex items-center justify-center rounded-full bg-[#1D1929] hover:bg-deep-purple text-cloud-white px-5 py-2 font-label text-[13px] xl:text-sm whitespace-nowrap shrink-0 transition-colors duration-state-change shadow-sm"
          >
            {t({ gu: 'સલાહ લો', en: 'Get Guidance' })}
          </a>
        </nav>

        {/* Desktop spacer */}
        <div className="hidden lg:block lg:w-[152px] shrink-0" aria-hidden="true" />

        {/* Mobile / Tablet Compact Controls (< lg) */}
        <div className="pointer-events-auto flex lg:hidden items-center gap-1.5 xs:gap-2 shrink-0">

          {/* Phone call — hidden on smallest screens to save space */}
          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            aria-label={t({ gu: 'ફોન પર વાત કરો', en: 'Call Shivkavach' })}
            className="hidden xs:inline-flex items-center justify-center w-10 h-10 xs:w-11 xs:h-11 rounded-full bg-deep-purple/80 text-accent-yellow border border-accent-yellow/40 hover:bg-deep-purple transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">call</span>
          </a>

          {/* Primary CTA */}
          <a
            href="#enquiry"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center gap-1 min-h-[42px] px-3 xs:px-4 py-2 rounded-full bg-accent-yellow text-deep-purple border-2 border-deep-purple font-label text-[12px] xs:text-[13px] font-bold whitespace-nowrap shadow-[0_2px_0_#1E0060] active:translate-y-0.5 transition-transform"
          >
            <span>{t({ gu: 'સલાહ લો', en: 'Get Advice' })}</span>
          </a>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen
                ? t({ gu: 'નેવિગેશન મેનૂ બંધ કરો', en: 'Close navigation menu' })
                : t({ gu: 'નેવિગેશન મેનૂ ખોલો', en: 'Open navigation menu' })
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex items-center justify-center w-10 h-10 xs:w-11 xs:h-11 rounded-full bg-cloud-white text-deep-purple border-2 border-deep-purple shadow-[0_2px_0_#1E0060] cursor-pointer shrink-0 active:translate-y-0.5 transition-transform"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* ─── Mobile Navigation Drawer ─── */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="pointer-events-auto lg:hidden fixed inset-0 top-[58px] xs:top-[62px] sm:top-16 bg-deep-purple/60 backdrop-blur-[2px] -z-10"
          />

          {/* Drawer */}
          <div
            id="mobile-nav-drawer"
            className="pointer-events-auto lg:hidden mx-3 xs:mx-4 mt-1.5 rounded-2xl bg-cloud-white border-2 border-deep-purple shadow-[0_10px_32px_rgba(30,0,96,0.38)] p-3.5 xs:p-4 max-h-[calc(100dvh-80px)] overflow-y-auto overscroll-contain flex flex-col gap-3"
          >
            {/* Nav links */}
            <nav
              className="flex flex-col gap-1.5"
              aria-label={t({ gu: 'મોબાઇલ નેવિગેશન', en: 'Mobile navigation' })}
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[52px] px-3.5 py-3 rounded-xl flex items-center justify-between gap-3 font-label text-[15px] transition-colors border ${
                      isActive
                        ? 'bg-warm-cream text-deep-purple font-bold border-deep-purple/30'
                        : 'text-light-on-surface border-transparent hover:bg-primary-tint/60 hover:text-deep-purple'
                    }`}
                  >
                    <span className="inline-flex items-center gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-accent-yellow text-deep-purple border border-deep-purple'
                            : 'bg-primary-tint text-royal-purple'
                        }`}
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined text-[18px]">{link.icon}</span>
                      </span>
                      <span className="truncate">{t(link.label)}</span>
                    </span>
                    <span className="material-symbols-outlined text-lg text-deep-purple/50 shrink-0" aria-hidden="true">
                      chevron_right
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Language switch */}
            <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-primary-tint/70 border border-outline-purple/40">
              <span className="inline-flex items-center gap-2 font-label text-sm text-deep-purple">
                <span className="material-symbols-outlined text-lg text-royal-purple" aria-hidden="true">translate</span>
                <span>{t({ gu: 'ભાષા / Language', en: 'Language / ભાષા' })}</span>
              </span>
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-deep-purple">
                <button
                  type="button"
                  onClick={() => setLang('gu')}
                  aria-pressed={lang === 'gu'}
                  className={`min-h-[36px] px-3 py-1 rounded-md font-label text-sm cursor-pointer transition-colors ${
                    lang === 'gu' ? 'bg-accent-yellow text-deep-purple font-bold' : 'text-cloud-white'
                  }`}
                >
                  ગુજ
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`min-h-[36px] px-3 py-1 rounded-md font-label text-sm cursor-pointer transition-colors ${
                    lang === 'en' ? 'bg-accent-yellow text-deep-purple font-bold' : 'text-cloud-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            {/* Contact CTAs */}
            <div className="pt-1 border-t border-deep-purple/10 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${CONTACT_INFO.phoneTel}`}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[52px] px-3 py-2.5 rounded-xl bg-warm-cream text-deep-purple border-2 border-deep-purple shadow-[0_2px_0_#351078] flex items-center justify-center gap-2 font-label text-sm font-bold"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">call</span>
                <span>{t({ gu: 'કોલ કરો', en: 'Call Now' })}</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[52px] px-3 py-2.5 rounded-xl bg-light-tertiary text-cloud-white border-2 border-deep-purple shadow-[0_2px_0_#351078] flex items-center justify-center gap-2 font-label text-sm font-bold"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">chat</span>
                <span>{t({ gu: 'વોટ્સએપ', en: 'WhatsApp' })}</span>
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}

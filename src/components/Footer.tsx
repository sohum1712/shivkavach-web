import { useLanguage } from '../context/LanguageContext';
import {
  CONTACT_INFO,
  LEGAL_SECTIONS,
  type InsuranceCategory,
  type LegalSection,
} from '../data/shivkavachData';
import { ShivkavachLogo } from './ShivkavachLogo';
import { ModalDialog } from './ui/ModalDialog';

interface FooterProps {
  activeLegalModal: LegalSection['id'] | null;
  onOpenLegalModal: (id: LegalSection['id'] | null) => void;
  onSelectCategory: (category: InsuranceCategory) => void;
}

const SOCIAL_LINKS = [
  {
    id: 'instagram',
    href: CONTACT_INFO.instagramUrl,
    label: { gu: 'ઇન્સ્ટાગ્રામ પર શિવકવચ', en: 'Shivkavach on Instagram' },
    hoverClass: 'hover:bg-accent-yellow hover:text-deep-purple hover:border-accent-yellow',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    href: CONTACT_INFO.linkedinUrl,
    label: { gu: 'લિંક્ડઇન પર શિવકવચ', en: 'Shivkavach on LinkedIn' },
    hoverClass: 'hover:bg-accent-yellow hover:text-deep-purple hover:border-accent-yellow',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    href: CONTACT_INFO.facebookUrl,
    label: { gu: 'ફેસબુક પર શિવકવચ', en: 'Shivkavach on Facebook' },
    hoverClass: 'hover:bg-accent-yellow hover:text-deep-purple hover:border-accent-yellow',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    href: CONTACT_INFO.whatsappUrl,
    label: { gu: 'વોટ્સએપ પર સંપર્ક', en: 'Contact on WhatsApp' },
    hoverClass: 'hover:bg-[#25D366] hover:text-cloud-white hover:border-[#25D366]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

const QUICK_SERVICES: { cat: InsuranceCategory; gu: string; en: string }[] = [
  { cat: 'આરોગ્ય વીમો', gu: 'આરોગ્ય', en: 'Health' },
  { cat: 'વાહન વીમો',   gu: 'વાહન',   en: 'Motor' },
  { cat: 'જીવન વીમો',   gu: 'જીવન',   en: 'Life' },
  { cat: 'ઘર વીમો',     gu: 'ઘર અને વ્યવસાય', en: 'Home & Business' },
];

const LEGAL_ITEMS: { id: LegalSection['id']; gu: string; en: string }[] = [
  { id: 'privacy',     gu: 'ગોપનીયતા નીતિ', en: 'Privacy Policy' },
  { id: 'terms',       gu: 'શરતો',          en: 'Terms' },
  { id: 'disclosures', gu: 'ખુલાસા',        en: 'Disclosures' },
];

export function Footer({ activeLegalModal, onOpenLegalModal, onSelectCategory }: FooterProps) {
  const { t } = useLanguage();
  const legalContent = activeLegalModal ? LEGAL_SECTIONS[activeLegalModal] : null;

  return (
    <>
      {/*
        ═══════════════════════════════════════════════════════════
        FOOTER — Compact single card, identical on mobile & desktop.

        Mobile:  pb-20 to clear the sticky CTA bar (58px) + gap.
        Desktop: pb-8 standard padding.

        Layout inside the card is always the same 3-row structure:
          Row 1 — Brand wordmark + tagline + social icons
          Row 2 — Quick service links  |  Contact + Legal
          Row 3 — Copyright + Back-to-top
        ═══════════════════════════════════════════════════════════
      */}
      <footer className="bg-primary-tint/60 border-t border-light-outline px-4 pt-6 pb-20 sm:pb-8">
        <div className="max-w-[920px] mx-auto rounded-2xl bg-deep-purple text-cloud-white border-2 border-deep-purple shadow-[0_6px_0_#1E0060] px-4 py-5 xs:px-5 sm:px-7 sm:py-6 flex flex-col gap-5">

          {/* ── Row 1: Brand + Social ── */}
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-4 pb-4 border-b border-cloud-white/12">

            {/* Logo + tagline */}
            <div className="flex flex-col gap-1.5 min-w-0">
              <a href="#top" className="shrink-0 self-start">
                <ShivkavachLogo size="sm" />
              </a>
              <p className="font-body text-[12px] xs:text-[13px] text-warm-cream/80 leading-snug max-w-[240px] xs:max-w-xs">
                {t({
                  gu: 'ગુજરાતીમાં સરળ અને પારદર્શક વીમા માર્ગદર્શન.',
                  en: 'Simple, transparent insurance guidance in Gujarati.',
                })}
              </p>
            </div>

            {/* Social icons */}
            <div
              className="flex items-center gap-2 shrink-0"
              aria-label={t({ gu: 'સોશિયલ મીડિયા', en: 'Social media' })}
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(social.label)}
                  title={t(social.label)}
                  className={`inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-xl sm:rounded-lg bg-royal-purple/75 text-cloud-white border border-outline-purple/60 transition-all duration-150 hover:-translate-y-0.5 ${social.hoverClass}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Row 2: Quick links + Contact + Legal ── */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4">

            {/* Services quick-links */}
            <nav
              aria-label={t({ gu: 'ઝડપી વીમા સેવાઓ', en: 'Quick insurance links' })}
              className="flex flex-wrap items-center gap-x-1 gap-y-2"
            >
              <span className="font-label text-[11px] xs:text-xs text-accent-yellow mr-1">
                {t({ gu: 'સેવાઓ:', en: 'Services:' })}
              </span>
              {QUICK_SERVICES.map((item, idx) => (
                <span key={item.en} className="inline-flex items-center">
                  {idx > 0 && <span className="text-cloud-white/25 select-none px-1.5" aria-hidden="true">·</span>}
                  <a
                    href="#services"
                    onClick={() => onSelectCategory(item.cat)}
                    className="font-label text-[12px] xs:text-[13px] text-cloud-white/80 hover:text-accent-yellow transition-colors py-1"
                  >
                    {t({ gu: item.gu, en: item.en })}
                  </a>
                </span>
              ))}
            </nav>

            {/* Contact + Legal */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] xs:text-[13px] text-cloud-white/75">
              <a
                href={`tel:${CONTACT_INFO.phoneTel}`}
                className="inline-flex items-center gap-1.5 hover:text-accent-yellow transition-colors tabular-nums"
              >
                <span className="material-symbols-outlined text-[14px] text-accent-yellow" aria-hidden="true">call</span>
                <span>{CONTACT_INFO.phone}</span>
              </a>

              <span className="text-cloud-white/20 select-none" aria-hidden="true">|</span>

              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-accent-yellow transition-colors"
              >
                <span className="material-symbols-outlined text-[14px] text-accent-yellow" aria-hidden="true">mail</span>
                <span>{CONTACT_INFO.email}</span>
              </a>

              <span className="text-cloud-white/20 select-none" aria-hidden="true">|</span>

              <div className="inline-flex items-center gap-1">
                {LEGAL_ITEMS.map((item, i) => (
                  <span key={item.id} className="inline-flex items-center gap-1">
                    {i > 0 && <span className="text-cloud-white/25 select-none" aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => onOpenLegalModal(item.id)}
                      className="font-label text-[12px] xs:text-[13px] text-cloud-white/70 hover:text-accent-yellow hover:underline underline-offset-2 transition-colors cursor-pointer py-1"
                    >
                      {t({ gu: item.gu, en: item.en })}
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── Row 3: Copyright + Back-to-top ── */}
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 pt-3 border-t border-cloud-white/10 text-[11px] xs:text-[12px] text-warm-cream/55">
            <p className="leading-relaxed">
              <span className="text-cloud-white/80 font-label">
                © {new Date().getFullYear()} Shivkavach.
              </span>{' '}
              {t({
                gu: 'માહિતી અને માર્ગદર્શન પૂરતું; કવરેજ અને ક્લેમ વીમા કંપનીની શરતોને આધીન.',
                en: 'Guidance only; policy coverage & claims are governed by insurer terms.',
              })}
            </p>
            <a
              href="#top"
              className="inline-flex items-center gap-1 self-start xs:self-auto shrink-0 min-h-[36px] xs:min-h-0 px-3 py-1.5 xs:p-0 rounded-lg xs:rounded-none bg-royal-purple/40 xs:bg-transparent border border-accent-yellow/30 xs:border-0 font-label text-xs text-accent-yellow hover:underline"
            >
              <span>{t({ gu: 'ઉપર જાઓ', en: 'Top' })}</span>
              <span className="material-symbols-outlined text-sm" aria-hidden="true">arrow_upward</span>
            </a>
          </div>

        </div>
      </footer>

      {/* ═══════════════════════════════════════════════════════
          STICKY MOBILE CTA BAR — visible only on mobile (< md).
          Three tabs: Call | WhatsApp | Get Advice
          Hidden completely on tablet and desktop.
      ═══════════════════════════════════════════════════════ */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-40"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {/* Bar background */}
        <div className="bg-deep-purple border-t-2 border-accent-yellow/50 shadow-[0_-4px_16px_rgba(30,0,96,0.45)] flex items-stretch">

          {/* Call */}
          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            aria-label={t({ gu: 'ફોન પર કૉલ કરો', en: 'Call us' })}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 min-h-[56px] py-2 text-accent-yellow active:bg-cloud-white/8 transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">call</span>
            <span className="font-label text-[10px] xs:text-[11px] leading-none">
              {t({ gu: 'કૉલ', en: 'Call' })}
            </span>
          </a>

          {/* Divider */}
          <div className="w-px bg-cloud-white/10 self-stretch my-2.5" aria-hidden="true" />

          {/* WhatsApp */}
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex-1 flex flex-col items-center justify-center gap-0.5 min-h-[56px] py-2 text-[#5FD97E] active:bg-cloud-white/8 transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">chat</span>
            <span className="font-label text-[10px] xs:text-[11px] leading-none">WhatsApp</span>
          </a>

          {/* Divider */}
          <div className="w-px bg-cloud-white/10 self-stretch my-2.5" aria-hidden="true" />

          {/* Get Advice — primary action, yellow background */}
          <a
            href="#enquiry"
            className="flex-[1.8] flex items-center justify-center gap-2 min-h-[56px] py-2 bg-accent-yellow text-deep-purple font-label font-bold text-[13px] xs:text-[14px] active:brightness-90 transition-all"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">edit_note</span>
            <span>{t({ gu: 'સલાહ મેળવો', en: 'Get Advice' })}</span>
          </a>
        </div>
      </div>

      {/* Legal Modal */}
      <ModalDialog
        isOpen={Boolean(legalContent)}
        onClose={() => onOpenLegalModal(null)}
        title={legalContent ? t(legalContent.title) : ''}
        titleId="legal-modal-title"
        closeLabel={t({ gu: 'બંધ કરો', en: 'Close' })}
        confirmLabel={t({ gu: 'સમજાયું', en: 'Got It' })}
      >
        {legalContent?.paragraphs.map((paragraph) => (
          <p key={paragraph.en} className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant">
            {t(paragraph)}
          </p>
        ))}
      </ModalDialog>
    </>
  );
}

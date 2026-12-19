import { useLanguage } from '../context/LanguageContext';
import { SERVICES, type InsuranceCategory } from '../data/shivkavachData';
import { ServiceStickerIcon } from './ServiceIcons';
import { SectionContainer } from './ui/SectionContainer';

interface ServicesSectionProps {
  onSelectCategory: (category: InsuranceCategory) => void;
}

export function ServicesSection({ onSelectCategory }: ServicesSectionProps) {
  const { t } = useLanguage();

  return (
    <SectionContainer id="services" className="bg-light-surface">
      <div className="flex flex-col gap-5 xs:gap-6 sm:gap-8">

        {/* Section header */}
        <div className="flex flex-col gap-2 xs:gap-2.5">
          <h2 className="font-headline sk-section-title md:text-headline-lg text-deep-purple text-balance">
            {t({ gu: 'અમારી વીમા સેવાઓ', en: 'Our Insurance Services' })}
          </h2>
          <p className="font-body text-[14px] xs:text-[15px] leading-[1.6] sm:text-body-md text-light-on-surface-variant text-pretty max-w-2xl">
            {t({
              gu: 'તમારા પરિવાર, વાહન, ઘર અને વ્યવસાયની સુરક્ષા માટે ઉપલબ્ધ વીમા કેટેગરીઓ સરળ ગુજરાતીમાં સમજો.',
              en: 'Explore protection categories for your family, vehicle, home, and business in plain language.',
            })}
          </p>
          <span className="inline-flex items-center gap-1.5 font-label text-xs sm:text-label-sm text-deep-green bg-warm-cream border border-deep-purple px-3 py-1 rounded-full self-start mt-0.5">
            <span className="material-symbols-outlined text-sm" aria-hidden="true">info</span>
            <span>
              {t({
                gu: 'કવરેજ અને અપવાદો પોલિસી મુજબ',
                en: 'Coverage & exclusions per policy',
              })}
            </span>
          </span>
        </div>

        {/* ── Card grid ──
            Mobile (< 640px):  1 column, full-width cards
            Tablet (640–1023): 2 columns
            Desktop (1024px+): 3 columns
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 xs:gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="h-full bg-warm-cream text-light-on-surface rounded-2xl border-2 border-deep-purple p-4 xs:p-5 shadow-[0_4px_0_#176B25] active:translate-y-0.5 md:hover:-translate-y-1 transition-transform duration-state-change flex flex-col justify-between gap-4"
            >
              {/* Card body */}
              <div className="flex flex-col gap-3 xs:gap-3.5">

                {/* Icon + Title row */}
                <header className="flex items-center gap-3 xs:gap-3.5">
                  <div className="w-14 h-14 rounded-xl bg-cloud-white border-2 border-deep-purple flex items-center justify-center shrink-0 shadow-[0_2px_0_#351078]">
                    <ServiceStickerIcon id={service.id} />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="font-headline text-[18px] xs:text-[19px] leading-[1.3] sm:text-headline-sm text-deep-purple">
                      {t(service.title)}
                    </h3>
                    <p className="font-label text-[12px] xs:text-[13px] leading-[1.4] sm:text-label-sm text-deep-green">
                      {t(service.subtitle)}
                    </p>
                  </div>
                </header>

                {/* Description */}
                <p className="font-body text-[14px] xs:text-[14.5px] leading-[1.6] sm:text-body-md text-light-on-surface-variant">
                  {t(service.description)}
                </p>
              </div>

              {/* CTA footer — full-width button on mobile, link on desktop */}
              <footer className="pt-3 border-t border-deep-purple/15">
                <a
                  href="#enquiry"
                  onClick={() => onSelectCategory(service.category)}
                  className="w-full inline-flex items-center justify-between gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-cloud-white border-2 border-deep-purple/30 font-label text-[14px] xs:text-[15px] sm:text-label-lg text-light-primary hover:bg-primary-tint/60 transition-colors md:hover:bg-primary-tint"
                >
                  <span>{t({ gu: 'માહિતી મેળવો', en: 'Get Details' })}</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent-yellow text-deep-purple shrink-0">
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                  </span>
                </a>
              </footer>
            </article>
          ))}
        </div>

      </div>
    </SectionContainer>
  );
}

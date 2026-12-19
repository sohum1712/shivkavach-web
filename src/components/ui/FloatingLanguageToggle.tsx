import { useLanguage } from '../../context/LanguageContext';

export function FloatingLanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t({ gu: 'ભાષા પસંદ કરો', en: 'Select language' })}
      /*
        Mobile: lift 72px above bottom to clear the sticky CTA bar (58px) + 14px gap.
        sm+:    standard bottom-4 position.
      */
      className="fixed bottom-[72px] right-3 sm:bottom-5 sm:right-4 z-50 inline-flex items-center gap-0.5 p-1 rounded-xl bg-deep-purple/97 backdrop-blur-md border-2 border-accent-yellow shadow-[0_4px_12px_rgba(30,0,96,0.5)]"
    >
      <button
        type="button"
        onClick={() => setLang('gu')}
        aria-pressed={lang === 'gu'}
        className={`min-h-[36px] px-2.5 py-1 rounded-lg font-label text-[11px] xs:text-xs transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'gu'
            ? 'bg-accent-yellow text-deep-purple font-bold'
            : 'text-cloud-white hover:text-accent-yellow'
        }`}
      >
        ગુજ
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`min-h-[36px] px-2.5 py-1 rounded-lg font-label text-[11px] xs:text-xs transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'en'
            ? 'bg-accent-yellow text-deep-purple font-bold'
            : 'text-cloud-white hover:text-accent-yellow'
        }`}
      >
        EN
      </button>
    </div>
  );
}

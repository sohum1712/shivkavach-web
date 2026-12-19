import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'gu' | 'en';

export interface LocalizedText {
  gu: string;
  en: string;
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('gu');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'gu'
        ? 'શિવકવચ (Shivkavach) — ગુજરાતીમાં વીમા અને સુરક્ષા માર્ગદર્શન'
        : 'Shivkavach — Simple Insurance & Protection Guidance in Gujarati & English';
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'gu' ? 'en' : 'gu'));

  const t = (text: LocalizedText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

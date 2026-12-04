import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale, PortfolioContent } from '../types/portfolio';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  content: PortfolioContent;
}

const STORAGE_KEY = 'vlad_portfolio_lang';

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'ru';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<LanguageContextValue>(() => {
    const setLocale = (next: Locale) => setLocaleState(next);
    const toggleLocale = () => setLocaleState((prev) => (prev === 'ru' ? 'en' : 'ru'));
    return {
      locale,
      setLocale,
      toggleLocale,
      content: PORTFOLIO_DATA[locale],
    };
  }, [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}


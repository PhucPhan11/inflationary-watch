import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { createFormat, type Format, type Language } from '../lib/format';
import { en, type Messages } from './en';
import { vi } from './vi';

const MESSAGES: Record<Language, Messages> = { en, vi };
const STORAGE_KEY = 'language';

interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
  text: Messages;
  format: Format;
}

const LanguageContext = createContext<LanguageState | null>(null);

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'vi' || saved === 'en') return saved;
  } catch {
    // Storage can be blocked; fall back to the browser's language.
  }
  return navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = MESSAGES[language].title;
  }, [language]);

  const value = useMemo<LanguageState>(() => ({
    language,
    setLanguage(next) {
      setLanguageState(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // The choice just won't be remembered.
      }
    },
    text: MESSAGES[language],
    format: createFormat(language),
  }), [language]);

  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export function useLanguage() {
  const state = useContext(LanguageContext);
  if (!state) throw new Error('useLanguage must be used inside LanguageProvider');
  return state;
}

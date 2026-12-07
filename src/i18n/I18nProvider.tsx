import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { dictionaries, type Dictionary, type Language, LANGUAGES } from './index';

interface I18nContextValue {
  language: Language;
  transitionPhase: 'idle' | 'exit' | 'enter';
  changeLanguage: (language: Language) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18nContextValue | null>(null);
const STORAGE_KEY = 'erase.language';

function isLanguage(value: string | null): value is Language {
  return value !== null && LANGUAGES.some((language) => language === value);
}

function initialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(saved) ? saved : 'es';
  } catch {
    return 'es';
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>(initialLanguage);
  const [transitionPhase, setTransitionPhase] = useState<I18nContextValue['transitionPhase']>('idle');
  const timer = useRef<number | null>(null);

  const changeLanguage = useCallback((nextLanguage: Language) => {
    if (nextLanguage === language || transitionPhase !== 'idle') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      updateLanguage(nextLanguage);
      return;
    }

    setTransitionPhase('exit');
    timer.current = window.setTimeout(() => {
      updateLanguage(nextLanguage);
      setTransitionPhase('enter');
      timer.current = window.setTimeout(() => {
        setTransitionPhase('idle');
        timer.current = null;
      }, 560);
    }, 220);
  }, [language, transitionPhase]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // La selección continúa activa durante esta sesión aunque no haya almacenamiento.
    }
  }, [language]);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const value = useMemo(
    () => ({ language, transitionPhase, changeLanguage, t: dictionaries[language] }),
    [language, transitionPhase, changeLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n debe usarse dentro de I18nProvider');
  return context;
}

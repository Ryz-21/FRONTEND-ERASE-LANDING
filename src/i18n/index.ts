import es from './locales/es.json';
import en from './locales/en.json';
import ru from './locales/ru.json';

export const LANGUAGES = ['es', 'en', 'ru'] as const;
export type Language = (typeof LANGUAGES)[number];
export type Dictionary = typeof es;

export const dictionaries: Record<Language, Dictionary> = { es, en, ru };

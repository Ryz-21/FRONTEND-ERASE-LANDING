import type { Language } from '../i18n';

const LOCAL_ANGULAR_APP_URL = 'http://localhost:4200';

export function angularAppUrl(language: Language): string | null {
  const configuredUrl = import.meta.env.VITE_APP_URL?.trim();
  const baseUrl = configuredUrl || (import.meta.env.DEV ? LOCAL_ANGULAR_APP_URL : null);
  if (!baseUrl) return null;

  try {
    const destination = new URL('/estanteria', baseUrl);
    destination.searchParams.set('lang', language);
    return destination.toString();
  } catch {
    return null;
  }
}

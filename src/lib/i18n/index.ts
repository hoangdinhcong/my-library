import { en, type TranslationKey } from './en';
import { vi } from './vi';

const translations: Record<string, Record<TranslationKey, string>> = { en, vi };

export type Locale = 'en' | 'vi';

export function t(key: TranslationKey, locale: Locale = 'en'): string {
  return translations[locale]?.[key] ?? translations.en[key] ?? key;
}

export function getLocale(): Locale {
  if (typeof window !== 'undefined') {
    return (localStorage.getItem('language') as Locale) ?? 'en';
  }
  return 'en';
}

export type { TranslationKey };

import { ru } from './ru';
import { en } from './en';
import type { TranslationKeys } from './ru';

export type Lang = 'ru' | 'en';

const translations: Record<Lang, TranslationKeys> = { ru, en };

export function t(lang: Lang): TranslationKeys {
  return translations[lang];
}

export function getDayWord(lang: Lang, count: number): string {
  const keys = t(lang).dashboard;
  if (count === 1) return keys.day;
  if (lang === 'ru') {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return keys.daysGenitive;
    return keys.days;
  }
  return keys.days;
}

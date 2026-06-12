import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Lang } from '../locales';
import { t } from '../locales';
import type { TranslationKeys } from '../locales/ru';
import {
  getEntries,
  saveEntry,
  getEntry,
  clearAllData,
  getLang,
  setLang as storeLang,
  getTheme,
  setTheme as storeTheme,
  formatDate,
  calculateStreaks,
  type DayEntry,
  type DayStatus,
  type StreakInfo,
} from '../utils/storage';

function initDarkMode(): boolean {
  const stored = getTheme();
  const isDark = stored === 'dark';
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  return isDark;
}

export function useAppContext() {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = getLang();
    return (stored === 'ru' || stored === 'en') ? stored : 'ru';
  });
  const [isDark, setIsDark] = useState<boolean>(initDarkMode);
  const [entries, setEntries] = useState<DayEntry[]>(() => getEntries());
  const [page, setPage] = useState<string>('dashboard');

  const translations: TranslationKeys = useMemo(() => t(lang), [lang]);

  useEffect(() => {
    storeLang(lang);
  }, [lang]);

  useEffect(() => {
    storeTheme(isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const today = useMemo(() => formatDate(new Date()), []);
  const todayEntry = useMemo(() => getEntry(today), [entries, today]);
  const streaks: StreakInfo = useMemo(() => calculateStreaks(entries), [entries]);

  const checkIn = useCallback((status: DayStatus) => {
    saveEntry(today, status);
    setEntries(getEntries());
  }, [today]);

  const resetData = useCallback(() => {
    clearAllData();
    setEntries([]);
  }, []);

  const toggleLang = useCallback((newLang: Lang) => {
    setLangState(newLang);
  }, []);

  const toggleDark = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  return {
    lang,
    isDark,
    entries,
    page,
    translations,
    todayEntry,
    today,
    streaks,
    checkIn,
    resetData,
    toggleLang,
    toggleDark,
    setPage,
  };
}

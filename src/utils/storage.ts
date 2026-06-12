export type DayStatus = 'success' | 'struggle';

export interface DayEntry {
  date: string;
  status: DayStatus;
}

const STORAGE_KEY = 'calmhands_data';
const LANG_KEY = 'calmhands_lang';
const THEME_KEY = 'calmhands_theme';

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function getEntries(): DayEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveEntry(date: string, status: DayStatus): void {
  const entries = getEntries();
  const idx = entries.findIndex(e => e.date === date);
  if (idx >= 0) {
    entries[idx].status = status;
  } else {
    entries.push({ date, status });
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getEntry(date: string): DayEntry | undefined {
  return getEntries().find(e => e.date === date);
}

export function clearAllData(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getLang(): string | null {
  return localStorage.getItem(LANG_KEY);
}

export function setLang(lang: string): void {
  localStorage.setItem(LANG_KEY, lang);
}

export function getTheme(): string | null {
  return localStorage.getItem(THEME_KEY);
}

export function setTheme(theme: string): void {
  localStorage.setItem(THEME_KEY, theme);
}

export interface StreakInfo {
  current: number;
  best: number;
  totalSuccess: number;
}

export function calculateStreaks(entries: DayEntry[]): StreakInfo {
  if (entries.length === 0) return { current: 0, best: 0, totalSuccess: 0 };

  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const today = formatDate(new Date());

  let current = 0;
  let best = 0;
  let totalSuccess = 0;
  let streak = 0;

  for (const entry of sorted) {
    if (entry.status === 'success') {
      totalSuccess++;
      streak++;
      if (streak > best) best = streak;
    } else {
      streak = 0;
    }
  }

  // Calculate current streak going backwards from today
  let checkDate = new Date();
  current = 0;

  // If today has an entry and it's a struggle, current streak is 0
  const todayEntry = sorted.find(e => e.date === today);
  if (todayEntry && todayEntry.status === 'struggle') {
    current = 0;
  } else {
    while (true) {
      const dateStr = formatDate(checkDate);
      const entry = sorted.find(e => e.date === dateStr);
      if (entry && entry.status === 'success') {
        current++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (!entry && dateStr !== today) {
        // Gap in tracking — streak broken
        break;
      } else if (!entry && dateStr === today) {
        // Today not yet checked — look at yesterday
        checkDate.setDate(checkDate.getDate() - 1);
        const yesterdayStr = formatDate(checkDate);
        const yesterdayEntry = sorted.find(e => e.date === yesterdayStr);
        if (yesterdayEntry && yesterdayEntry.status === 'success') {
          current++;
          checkDate.setDate(checkDate.getDate() - 1);
          continue;
        }
        break;
      } else {
        break;
      }
    }
  }

  if (current > best) best = current;

  return { current, best, totalSuccess };
}

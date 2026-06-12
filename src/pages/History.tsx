import { useState } from 'react';
import { BarChart3, TrendingUp, Award } from 'lucide-react';
import type { TranslationKeys } from '../locales/ru';
import type { DayEntry } from '../utils/storage';

interface HistoryProps {
  translations: TranslationKeys;
  entries: DayEntry[];
}

export function History({ translations, entries }: HistoryProps) {
  const t = translations.history;
  const [viewDate, setViewDate] = useState(() => new Date());

  const totalDays = entries.length;
  const successDays = entries.filter(e => e.status === 'success').length;
  const successRate = totalDays > 0 ? Math.round((successDays / totalDays) * 100) : 0;

  // Calculate longest streak
  let longestStreak = 0;
  let currentStreak = 0;
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  for (const entry of sorted) {
    if (entry.status === 'success') {
      currentStreak++;
      if (currentStreak > longestStreak) longestStreak = currentStreak;
    } else {
      currentStreak = 0;
    }
  }

  // Calendar computation
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  // Monday-based start (0=Mon, 6=Sun)
  let startDow = firstDay.getDay() - 1;
  if (startDow < 0) startDow = 6;

  const entryMap = new Map<string, DayEntry>();
  entries.forEach(e => entryMap.set(e.date, e));

  const weeks: (number | null)[][] = [];
  let week: (number | null)[] = [];

  for (let i = 0; i < startDow; i++) week.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length > 0) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.title}</h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-3 shadow-soft">
          <BarChart3 className="w-4 h-4 text-sea-500 mb-1" />
          <div className="text-xl font-bold text-gray-900 dark:text-white">{totalDays}</div>
          <div className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">{t.totalTracked}</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-3 shadow-soft">
          <TrendingUp className="w-4 h-4 text-calm-500 mb-1" />
          <div className="text-xl font-bold text-gray-900 dark:text-white">{successRate}%</div>
          <div className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">{t.successRate}</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-3 shadow-soft">
          <Award className="w-4 h-4 text-sand-500 mb-1" />
          <div className="text-xl font-bold text-gray-900 dark:text-white">{longestStreak}</div>
          <div className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">{t.longestStreak}</div>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-soft-lg p-5">
        {/* Month navigation */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevMonth}
            className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors text-lg"
          >
            ‹
          </button>
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            {t.months[month]} {year}
          </h2>
          <button
            onClick={nextMonth}
            className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors text-lg"
          >
            ›
          </button>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 mb-2">
          {t.weekdays.map(d => (
            <div key={d} className="text-center text-[10px] font-medium text-gray-400 dark:text-gray-500 py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1">
          {weeks.map((week, wi) =>
            week.map((day, di) => {
              if (day === null) {
                return <div key={`${wi}-${di}`} className="aspect-square" />;
              }
              const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const entry = entryMap.get(dateStr);
              const isStruggle = entry?.status === 'struggle';
              const isSuccess = entry?.status === 'success';

              return (
                <div
                  key={`${wi}-${di}`}
                  className={`aspect-square rounded-xl flex items-center justify-center text-xs font-medium transition-colors ${
                    isSuccess
                      ? 'bg-calm-200 dark:bg-calm-700 text-calm-800 dark:text-calm-100'
                      : isStruggle
                      ? 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'
                      : 'text-gray-400 dark:text-gray-600'
                  }`}
                >
                  {day}
                </div>
              );
            })
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <LegendDot color="bg-calm-300 dark:bg-calm-600" label={t.legend.success} />
          <LegendDot color="bg-red-200 dark:bg-red-700" label={t.legend.struggle} />
          <LegendDot color="bg-gray-200 dark:bg-gray-700" label={t.legend.empty} />
        </div>
      </div>

      {entries.length === 0 && (
        <p className="text-center text-sm text-gray-400 dark:text-gray-500 py-8">{t.noData}</p>
      )}
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
      <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">{label}</span>
    </div>
  );
}

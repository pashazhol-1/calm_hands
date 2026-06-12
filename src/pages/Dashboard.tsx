import { CheckCircle2, XCircle, Flame, Trophy, CalendarCheck } from 'lucide-react';
import type { TranslationKeys } from '../locales/ru';
import type { Lang } from '../locales';
import { getDayWord } from '../locales';
import type { StreakInfo, DayEntry } from '../utils/storage';

interface DashboardProps {
  translations: TranslationKeys;
  lang: Lang;
  streaks: StreakInfo;
  todayEntry: DayEntry | undefined;
  onCheckIn: (status: 'success' | 'struggle') => void;
}

function getMotivational(streak: number, t: TranslationKeys): string {
  const m = t.dashboard.motivational;
  if (streak >= 90) return m[90];
  if (streak >= 30) return m[30];
  if (streak >= 7) return m[7];
  if (streak >= 1) return m[1];
  return m[0];
}

export function Dashboard({ translations, lang, streaks, todayEntry, onCheckIn }: DashboardProps) {
  const t = translations.dashboard;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.title}</h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          icon={<Flame className="w-5 h-5" />}
          value={streaks.current}
          label={t.streak}
          suffix={getDayWord(lang, streaks.current)}
          color="calm"
        />
        <StatCard
          icon={<Trophy className="w-5 h-5" />}
          value={streaks.best}
          label={t.bestStreak}
          suffix={getDayWord(lang, streaks.best)}
          color="sand"
        />
        <StatCard
          icon={<CalendarCheck className="w-5 h-5" />}
          value={streaks.totalSuccess}
          label={t.totalDays}
          suffix={getDayWord(lang, streaks.totalSuccess)}
          color="sea"
        />
      </div>

      {/* Motivational */}
      <div className="bg-calm-50 dark:bg-calm-900/30 rounded-2xl p-4 text-center">
        <p className="text-calm-800 dark:text-calm-200 text-sm font-medium leading-relaxed">
          {getMotivational(streaks.current, translations)}
        </p>
      </div>

      {/* Check-in */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-soft-lg p-6 space-y-4">
        {todayEntry ? (
          <div className="text-center space-y-3 py-4">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${
              todayEntry.status === 'success'
                ? 'bg-calm-100 dark:bg-calm-800'
                : 'bg-sand-100 dark:bg-sand-800'
            }`}>
              {todayEntry.status === 'success' ? (
                <CheckCircle2 className="w-8 h-8 text-calm-600 dark:text-calm-400" />
              ) : (
                <XCircle className="w-8 h-8 text-sand-600 dark:text-sand-400" />
              )}
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {t.alreadyChecked}
            </p>
            <p className={`text-lg font-semibold ${
              todayEntry.status === 'success'
                ? 'text-calm-600 dark:text-calm-400'
                : 'text-sand-600 dark:text-sand-400'
            }`}>
              {todayEntry.status === 'success' ? t.success : t.struggle}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <CheckInButton
              variant="success"
              label={t.success}
              onClick={() => onCheckIn('success')}
            />
            <CheckInButton
              variant="struggle"
              label={t.struggle}
              onClick={() => onCheckIn('struggle')}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, value, label, suffix, color }: {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix: string;
  color: 'calm' | 'sand' | 'sea';
}) {
  const colorMap = {
    calm: 'bg-calm-50 dark:bg-calm-900/20 text-calm-600 dark:text-calm-400',
    sand: 'bg-sand-50 dark:bg-sand-900/20 text-sand-600 dark:text-sand-400',
    sea: 'bg-sea-50 dark:bg-sea-900/20 text-sea-600 dark:text-sea-400',
  };

  const iconColorMap = {
    calm: 'text-calm-500 dark:text-calm-400',
    sand: 'text-sand-500 dark:text-sand-400',
    sea: 'text-sea-500 dark:text-sea-400',
  };

  return (
    <div className={`rounded-2xl p-3 ${colorMap[color]} transition-colors`}>
      <div className={`mb-1 ${iconColorMap[color]}`}>{icon}</div>
      <div className="text-2xl font-bold text-gray-900 dark:text-white">
        {value}
        <span className="text-xs font-normal text-gray-400 dark:text-gray-500 ml-1">{suffix}</span>
      </div>
      <div className="text-[10px] text-gray-500 dark:text-gray-400 font-medium leading-tight mt-0.5">{label}</div>
    </div>
  );
}

function CheckInButton({ variant, label, onClick }: {
  variant: 'success' | 'struggle';
  label: string;
  onClick: () => void;
}) {
  const isStruggle = variant === 'struggle';

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-2xl p-4 flex items-center gap-3 transition-all active:scale-[0.98] ${
        isStruggle
          ? 'bg-sand-50 dark:bg-sand-900/20 hover:bg-sand-100 dark:hover:bg-sand-900/30 border border-sand-200 dark:border-sand-800'
          : 'bg-calm-50 dark:bg-calm-900/20 hover:bg-calm-100 dark:hover:bg-calm-900/30 border border-calm-200 dark:border-calm-800'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
        isStruggle
          ? 'bg-sand-200 dark:bg-sand-800'
          : 'bg-calm-200 dark:bg-calm-800'
      }`}>
        {isStruggle ? (
          <XCircle className="w-5 h-5 text-sand-600 dark:text-sand-400" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-calm-600 dark:text-calm-400" />
        )}
      </div>
      <span className={`text-sm font-semibold ${
        isStruggle
          ? 'text-sand-700 dark:text-sand-300'
          : 'text-calm-700 dark:text-calm-300'
      }`}>
        {label}
      </span>
    </button>
  );
}

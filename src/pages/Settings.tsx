import { useState } from 'react';
import { Globe, Moon, Trash2 } from 'lucide-react';
import type { TranslationKeys } from '../locales/ru';
import type { Lang } from '../locales';

interface SettingsProps {
  translations: TranslationKeys;
  lang: Lang;
  isDark: boolean;
  onToggleLang: (lang: Lang) => void;
  onToggleDark: () => void;
  onResetData: () => void;
}

export function Settings({ translations, lang, isDark, onToggleLang, onToggleDark, onResetData }: SettingsProps) {
  const t = translations.settings;
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleReset = () => {
    onResetData();
    setShowConfirm(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.title}</h1>

      <div className="space-y-3">
        {/* Language */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-soft p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sea-100 dark:bg-sea-800 flex items-center justify-center text-sea-600 dark:text-sea-400">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">{t.language}</span>
          </div>
          <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            {(['ru', 'en'] as const).map(l => (
              <button
                key={l}
                onClick={() => onToggleLang(l)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  lang === l
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {l === 'ru' ? 'Русский' : 'English'}
              </button>
            ))}
          </div>
        </div>

        {/* Dark Mode */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-soft p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400">
              <Moon className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">{t.darkMode}</span>
          </div>
          <button
            onClick={onToggleDark}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
              isDark ? 'bg-calm-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}
            role="switch"
            aria-checked={isDark}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                isDark ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Reset */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-soft p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/40 flex items-center justify-center text-red-500">
                <Trash2 className="w-5 h-5" />
              </div>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">{t.resetData}</span>
            </div>
            {!showConfirm && (
              <button
                onClick={() => setShowConfirm(true)}
                className="text-xs font-semibold text-red-500 hover:text-red-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                {t.resetData}
              </button>
            )}
          </div>

          {showConfirm && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
              <p className="text-xs text-gray-500 dark:text-gray-400">{t.resetConfirm}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 text-xs font-semibold px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  {t.resetCancel}
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 text-xs font-semibold px-4 py-2.5 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-colors"
                >
                  {t.resetConfirmButton}
                </button>
              </div>
            </div>
          )}

          {showSuccess && (
            <div className="mt-3 py-2 px-3 rounded-xl bg-calm-50 dark:bg-calm-900/20 text-calm-600 dark:text-calm-400 text-xs font-medium text-center">
              {t.resetSuccess}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

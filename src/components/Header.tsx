import { Hand, Globe } from 'lucide-react';
import type { Lang } from '../locales';
import type { TranslationKeys } from '../locales/ru';

interface HeaderProps {
  translations: TranslationKeys;
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
}

export function Header({ translations, lang, onToggleLang }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Hand className="w-6 h-6 text-calm-600 dark:text-calm-400" />
          <span className="font-semibold text-gray-900 dark:text-white tracking-tight">
            {translations.app.name}
          </span>
        </div>
        <button
          onClick={() => onToggleLang(lang === 'ru' ? 'en' : 'ru')}
          className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-calm-600 dark:hover:text-calm-400 transition-colors rounded-full px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Globe className="w-4 h-4" />
          {lang === 'ru' ? 'Русский' : 'English'}
        </button>
      </div>
    </header>
  );
}

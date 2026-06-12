import { LayoutDashboard, Calendar, BookOpen, Library, Settings } from 'lucide-react';
import type { TranslationKeys } from '../locales/ru';

interface NavigationProps {
  translations: TranslationKeys;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'history', icon: Calendar },
  { id: 'about', icon: BookOpen },
  { id: 'resources', icon: Library },
  { id: 'settings', icon: Settings },
] as const;

export function Navigation({ translations, currentPage, onNavigate }: NavigationProps) {
  const labels: Record<string, string> = {
    dashboard: translations.nav.dashboard,
    history: translations.nav.history,
    about: translations.nav.about,
    resources: translations.nav.resources,
    settings: translations.nav.settings,
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-t border-gray-100 dark:border-gray-800 safe-bottom">
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-1">
        {navItems.map(({ id, icon: Icon }) => {
          const isActive = currentPage === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl transition-all ${
                isActive
                  ? 'text-calm-600 dark:text-calm-400'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] leading-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {labels[id]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

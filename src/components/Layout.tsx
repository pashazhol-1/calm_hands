import type { ReactNode } from 'react';
import { Header } from './Header';
import { Navigation } from './Navigation';
import type { Lang } from '../locales';
import type { TranslationKeys } from '../locales/ru';

interface LayoutProps {
  children: ReactNode;
  translations: TranslationKeys;
  lang: Lang;
  currentPage: string;
  onToggleLang: (lang: Lang) => void;
  onNavigate: (page: string) => void;
}

export function Layout({ children, translations, lang, currentPage, onToggleLang, onNavigate }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Header translations={translations} lang={lang} onToggleLang={onToggleLang} />
      <main className="max-w-lg mx-auto px-4 pt-6 pb-24">
        {children}
      </main>
      <Navigation translations={translations} currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  );
}

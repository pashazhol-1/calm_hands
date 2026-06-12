import { Hand, Scissors, HelpCircle, Brain, CloudRain, Heart } from 'lucide-react';
import type { TranslationKeys } from '../locales/ru';

interface AboutProps {
  translations: TranslationKeys;
}

const sectionIcons: Record<string, React.ReactNode> = {
  nailBiting: <Hand className="w-5 h-5" />,
  skinPicking: <Scissors className="w-5 h-5" />,
  why: <HelpCircle className="w-5 h-5" />,
  anxiety: <Brain className="w-5 h-5" />,
  stress: <CloudRain className="w-5 h-5" />,
  recovery: <Heart className="w-5 h-5" />,
};

const sectionColors: Record<string, string> = {
  nailBiting: 'bg-calm-100 dark:bg-calm-800 text-calm-600 dark:text-calm-400',
  skinPicking: 'bg-sand-100 dark:bg-sand-800 text-sand-600 dark:text-sand-400',
  why: 'bg-sea-100 dark:bg-sea-800 text-sea-600 dark:text-sea-400',
  anxiety: 'bg-purple-100 dark:bg-purple-800 text-purple-600 dark:text-purple-400',
  stress: 'bg-orange-100 dark:bg-orange-800 text-orange-600 dark:text-orange-400',
  recovery: 'bg-rose-100 dark:bg-rose-800 text-rose-600 dark:text-rose-400',
};

export function About({ translations }: AboutProps) {
  const t = translations.about;
  const sections = t.sections;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t.title}</h1>

      {Object.entries(sections).map(([key, section]) => (
        <div
          key={key}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-soft p-5 space-y-3"
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${sectionColors[key]}`}>
              {sectionIcons[key]}
            </div>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">
              {section.title}
            </h2>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            {section.text}
          </p>
        </div>
      ))}
    </div>
  );
}

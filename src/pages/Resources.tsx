import { FileText, BookOpen, Video, Heart } from 'lucide-react';
import type { TranslationKeys } from '../locales/ru';

interface ResourcesProps {
  translations: TranslationKeys;
}

const categoryMeta: Record<string, { icon: React.ReactNode; color: string }> = {
  articles: {
    icon: <FileText className="w-5 h-5" />,
    color: 'bg-sea-100 dark:bg-sea-800 text-sea-600 dark:text-sea-400',
  },
  books: {
    icon: <BookOpen className="w-5 h-5" />,
    color: 'bg-calm-100 dark:bg-calm-800 text-calm-600 dark:text-calm-400',
  },
  videos: {
    icon: <Video className="w-5 h-5" />,
    color: 'bg-sand-100 dark:bg-sand-800 text-sand-600 dark:text-sand-400',
  },
  support: {
    icon: <Heart className="w-5 h-5" />,
    color: 'bg-rose-100 dark:bg-rose-800 text-rose-600 dark:text-rose-400',
  },
};

export function Resources({ translations }: ResourcesProps) {
  const t = translations.resources;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.title}</h1>

      {(['articles', 'books', 'videos', 'support'] as const).map(category => {
        const meta = categoryMeta[category];
        const data = t[category];

        return (
          <div key={category} className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${meta.color}`}>
                {meta.icon}
              </div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">{data.title}</h2>
            </div>

            <div className="space-y-2">
              {data.items.map((item, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-gray-900 rounded-2xl shadow-soft p-4 hover:shadow-soft-lg transition-shadow cursor-pointer"
                >
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

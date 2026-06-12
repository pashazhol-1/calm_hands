interface ResourceItem { name: string; desc: string }
interface ResourceCategory { title: string; items: ResourceItem[] }
interface Section { title: string; text: string }
interface Motivational { [key: number]: string }

export interface TranslationKeys {
  app: { name: string };
  nav: { dashboard: string; history: string; about: string; resources: string; settings: string };
  dashboard: {
    title: string; streak: string; bestStreak: string; totalDays: string;
    success: string; struggle: string; alreadyChecked: string;
    day: string; days: string; daysGenitive: string;
    motivational: Motivational;
  };
  history: {
    title: string; totalTracked: string; successRate: string; longestStreak: string;
    noData: string; legend: { success: string; struggle: string; empty: string };
    months: string[]; weekdays: string[];
  };
  about: {
    title: string; sections: Record<string, Section>;
  };
  resources: {
    title: string;
    articles: ResourceCategory; books: ResourceCategory;
    videos: ResourceCategory; support: ResourceCategory;
  };
  settings: {
    title: string; language: string; darkMode: string;
    resetData: string; resetConfirm: string; resetCancel: string;
    resetConfirmButton: string; resetSuccess: string;
  };
  common: { percent: string };
}

export const ru: TranslationKeys = {
  app: {
    name: 'CalmHands',
  },
  nav: {
    dashboard: 'Главная',
    history: 'История',
    about: 'О привычке',
    resources: 'Ресурсы',
    settings: 'Настройки',
  },
  dashboard: {
    title: 'Сегодняшняя отметка',
    streak: 'Текущая серия',
    bestStreak: 'Лучшая серия',
    totalDays: 'Успешных дней',
    success: 'Сегодня без привычки',
    struggle: 'Сегодня было сложно',
    alreadyChecked: 'Вы уже отметили сегодняшний день',
    day: 'день',
    days: 'дней',
    daysGenitive: 'дня',
    motivational: {
      0: 'Начни свой путь сегодня.',
      1: 'Каждый день имеет значение.',
      7: 'Отличное начало. Продолжай.',
      30: 'Ты создаешь новую привычку.',
      90: 'Впечатляющий результат.',
    },
  },
  history: {
    title: 'История',
    totalTracked: 'Всего отслежено',
    successRate: 'Успешность',
    longestStreak: 'Самая длинная серия',
    noData: 'Пока нет данных. Начните с главной страницы.',
    legend: {
      success: 'Без привычки',
      struggle: 'Было сложно',
      empty: 'Не отмечено',
    },
    months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
  },
  about: {
    title: 'О привычке',
    sections: {
      nailBiting: {
        title: 'Обгрызание ногтей',
        text: 'Обгрызание ногтей (онихофагия) — одна из самых распространённых привычек. Это не проявление слабости — это автоматическая реакция, которую можно изменить с терпением и осознанностью.',
      },
      skinPicking: {
        title: 'Ковыряние кожи',
        text: 'Ковыряние кожи вокруг ногтей и кутикулы — частое поведение, связанное с напряжением. Это не вредная привычка от скуки — это способ справиться с внутренним дискомфортом.',
      },
      why: {
        title: 'Почему мы это делаем?',
        text: 'Эти привычки часто возникают как способ саморегуляции. Они помогают временно снизить напряжение, справиться со скукой или почувствовать контроль. Это естественная реакция нервной системы.',
      },
      anxiety: {
        title: 'Связь с тревогой',
        text: 'Тревога часто стоит за этими привычками. Когда тревога растёт, тело ищет способ её выразить. Осознание этого — первый шаг к тому, чтобы найти более здоровые стратегии.',
      },
      stress: {
        title: 'Связь со стрессом',
        text: 'Стресс активирует привычные паттерны поведения. Когда мы перегружены, мозг возвращается к знакомым действиям. Снижение стресса и забота о себе помогают менять эти паттерны.',
      },
      recovery: {
        title: 'Процесс восстановления',
        text: 'Восстановление — это не прямая линия. Бывают хорошие дни и сложные дни. Каждый день без привычки — это победа. Каждый сложный день — это возможность учиться. Будьте добры к себе.',
      },
    },
  },
  resources: {
    title: 'Ресурсы',
    articles: {
      title: 'Статьи',
      items: [
        { name: 'Понимание BFRB', desc: 'Обзор повторяющихся поведений, направленных на тело' },
        { name: 'Как работает привычка', desc: 'Наука о формировании и изменении привычек' },
        { name: 'Осознанность и тело', desc: 'Практики осознанности для саморегуляции' },
      ],
    },
    books: {
      title: 'Книги',
      items: [
        { name: 'Хорошие привычки, плохие привычки', desc: 'Уэнди Вуд — наука о привычках' },
        { name: 'Атомные привычки', desc: 'Джеймс Клир — маленькие изменения, большие результаты' },
        { name: 'Тело держит счёт', desc: 'Бессел ван дер Колк — мозг, разум и тело' },
      ],
    },
    videos: {
      title: 'Видео',
      items: [
        { name: 'TED: Сила привычек', desc: 'Почему мы делаем то, что делаем' },
        { name: 'Осознанность для начинающих', desc: 'Простые техники для повседневной жизни' },
        { name: 'Самосострадание', desc: 'Кристин Нефф — доброта к себе' },
      ],
    },
    support: {
      title: 'Поддержка',
      items: [
        { name: 'TLC Foundation', desc: 'Фонд исследований BFRB' },
        { name: 'Сообщество HabitReversal', desc: 'Онлайн-группа поддержки' },
        { name: 'Кризисная линия', desc: 'Бесплатная психологическая помощь' },
      ],
    },
  },
  settings: {
    title: 'Настройки',
    language: 'Язык',
    darkMode: 'Тёмная тема',
    resetData: 'Сбросить все данные',
    resetConfirm: 'Вы уверены? Все данные будут удалены безвозвратно.',
    resetCancel: 'Отмена',
    resetConfirmButton: 'Сбросить',
    resetSuccess: 'Данные успешно сброшены',
  },
  common: {
    percent: '%',
  },
};

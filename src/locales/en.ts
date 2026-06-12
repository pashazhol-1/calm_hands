import type { TranslationKeys } from './ru';

export const en: TranslationKeys = {
  app: {
    name: 'CalmHands',
  },
  nav: {
    dashboard: 'Dashboard',
    history: 'History',
    about: 'About',
    resources: 'Resources',
    settings: 'Settings',
  },
  dashboard: {
    title: "Today's Check-in",
    streak: 'Current Streak',
    bestStreak: 'Best Streak',
    totalDays: 'Successful Days',
    success: 'Today without the habit',
    struggle: 'Today was difficult',
    alreadyChecked: "You've already checked in today",
    day: 'day',
    days: 'days',
    daysGenitive: 'days',
    motivational: {
      0: 'Start your journey today.',
      1: 'Every day matters.',
      7: 'Great start. Keep going.',
      30: 'You are building a new habit.',
      90: 'Impressive achievement.',
    },
  },
  history: {
    title: 'History',
    totalTracked: 'Total Tracked',
    successRate: 'Success Rate',
    longestStreak: 'Longest Streak',
    noData: 'No data yet. Start from the dashboard.',
    legend: {
      success: 'No habit',
      struggle: 'Difficult day',
      empty: 'Not checked',
    },
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  about: {
    title: 'About the Habit',
    sections: {
      nailBiting: {
        title: 'Nail Biting',
        text: 'Nail biting (onychophagia) is one of the most common habits. It is not a sign of weakness — it is an automatic response that can be changed with patience and awareness.',
      },
      skinPicking: {
        title: 'Skin Picking',
        text: 'Picking skin around nails and cuticles is a frequent behavior linked to tension. It is not a harmful habit from boredom — it is a way to cope with inner discomfort.',
      },
      why: {
        title: 'Why Do We Do It?',
        text: 'These habits often arise as a form of self-regulation. They help temporarily reduce tension, cope with boredom, or feel a sense of control. It is a natural response of the nervous system.',
      },
      anxiety: {
        title: 'Anxiety Connection',
        text: 'Anxiety often underlies these habits. When anxiety rises, the body seeks a way to express it. Recognizing this is the first step toward finding healthier strategies.',
      },
      stress: {
        title: 'Stress Connection',
        text: 'Stress activates habitual behavior patterns. When we are overwhelmed, the brain returns to familiar actions. Reducing stress and self-care help change these patterns.',
      },
      recovery: {
        title: 'Recovery Process',
        text: 'Recovery is not a straight line. There are good days and difficult days. Every day without the habit is a victory. Every difficult day is an opportunity to learn. Be kind to yourself.',
      },
    },
  },
  resources: {
    title: 'Resources',
    articles: {
      title: 'Articles',
      items: [
        { name: 'Understanding BFRB', desc: 'Overview of body-focused repetitive behaviors' },
        { name: 'How Habits Work', desc: 'The science of habit formation and change' },
        { name: 'Mindfulness & Body', desc: 'Mindfulness practices for self-regulation' },
      ],
    },
    books: {
      title: 'Books',
      items: [
        { name: 'Good Habits, Bad Habits', desc: 'Wendy Wood — the science of habits' },
        { name: 'Atomic Habits', desc: 'James Clear — small changes, big results' },
        { name: 'The Body Keeps the Score', desc: 'Bessel van der Kolk — brain, mind, and body' },
      ],
    },
    videos: {
      title: 'Videos',
      items: [
        { name: 'TED: The Power of Habits', desc: 'Why we do what we do' },
        { name: 'Mindfulness for Beginners', desc: 'Simple techniques for daily life' },
        { name: 'Self-Compassion', desc: 'Kristin Neff — kindness to yourself' },
      ],
    },
    support: {
      title: 'Support',
      items: [
        { name: 'TLC Foundation', desc: 'BFRB research foundation' },
        { name: 'HabitReversal Community', desc: 'Online support group' },
        { name: 'Crisis Hotline', desc: 'Free psychological help' },
      ],
    },
  },
  settings: {
    title: 'Settings',
    language: 'Language',
    darkMode: 'Dark Mode',
    resetData: 'Reset All Data',
    resetConfirm: 'Are you sure? All data will be permanently deleted.',
    resetCancel: 'Cancel',
    resetConfirmButton: 'Reset',
    resetSuccess: 'Data has been reset successfully',
  },
  common: {
    percent: '%',
  },
};

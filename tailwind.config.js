/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        calm: {
          50: '#f0f9f4',
          100: '#d9f0e2',
          200: '#b5e1c7',
          300: '#85cba5',
          400: '#54b080',
          500: '#339564',
          600: '#257a51',
          700: '#1f6242',
          800: '#1b4f37',
          900: '#17412f',
        },
        sand: {
          50: '#fdf8f0',
          100: '#faecd5',
          200: '#f4d6a9',
          300: '#edbc79',
          400: '#e6a252',
          500: '#df8a35',
          600: '#cd742b',
          700: '#a95925',
          800: '#884724',
          900: '#6e3b21',
        },
        sea: {
          50: '#eff8ff',
          100: '#dbeefe',
          200: '#bfddfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 16px -2px rgba(0, 0, 0, 0.06), 0 4px 8px -2px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 8px 32px -4px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.04)',
        'soft-xl': '0 16px 48px -8px rgba(0, 0, 0, 0.1), 0 8px 24px -4px rgba(0, 0, 0, 0.06)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
};

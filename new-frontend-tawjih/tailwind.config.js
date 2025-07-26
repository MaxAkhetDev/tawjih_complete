/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a',
          DEFAULT: '#002b7f'
        },
        accent: {
          50: '#fefce8',
          100: '#fef3c7',
          400: '#fbbf24',
          500: '#f59e0b',
          DEFAULT: '#f4c100'
        }
      },
      fontFamily: {
        'arabic': ['Noto Sans Arabic', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brass: {
          DEFAULT: '#8A6218',
          hover: '#724F12',
          light: '#D6B265',
        },
        navy: {
          900: '#111C2D',
          950: '#0B1220',
        },
        gold: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#D6B265',
          400: '#C59C43',
          500: '#A37622',
          600: '#8A6218',
          700: '#8A6218',
          800: '#724F12',
          900: '#5A3E0E',
          950: '#3D2908',
        },
        obsidian: {
          950: '#0F172A',
          900: '#111C2D',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['IBM Plex Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

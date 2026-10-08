/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1F2E25',
          50: '#F2F5F3',
          100: '#DCE4DF',
          200: '#B9C7BE',
          300: '#8CA394',
          400: '#5F7E6B',
          500: '#3E5A4A',
          600: '#2E4436',
          700: '#1F2E25',
          800: '#16211B',
          900: '#0E1512',
        },
        stone: {
          DEFAULT: '#E8E2D6',
          50: '#FAF8F3',
          100: '#F4F0E7',
          200: '#E8E2D6',
          300: '#D8CFBD',
          400: '#C0B49E',
          500: '#A3947C',
        },
        moss: {
          DEFAULT: '#7A8B5C',
          light: '#97A67C',
          dark: '#5C6B42',
        },
        terracotta: {
          DEFAULT: '#B8613D',
          light: '#D07E5B',
          dark: '#964C2E',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '400px',
      },
      colors: {
        ivory: {
          50: '#FFFEFA',
          100: '#FFFDF9',
          DEFAULT: '#FFF9EF', // Primary background
          200: '#FBF3E2',
          300: '#F5EBD9', // Soft cream
          400: '#EBDDC3',
        },
        gold: {
          light: '#F3E5AB',
          shimmer: '#E8D39B',
          DEFAULT: '#C5A253', // Primary gold
          antique: '#A77B35', // Antique gold
          deep: '#8C6424',
          dark: '#684813',
        },
        maroon: {
          light: '#9E2A43',
          DEFAULT: '#781F32', // Deep maroon
          dark: '#581323',
          deep: '#3E0A16',
        },
        royalText: {
          DEFAULT: '#46352C', // Primary text
          muted: '#6E5D53',
          light: '#8F7D74',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cinzel Decorative"', '"Cinzel"', 'serif'],
        royal: ['"Cinzel"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'royal': '0 10px 30px -5px rgba(120, 31, 50, 0.08), 0 4px 12px -2px rgba(197, 162, 83, 0.12)',
        'royal-lg': '0 20px 45px -10px rgba(120, 31, 50, 0.15), 0 8px 24px -4px rgba(197, 162, 83, 0.2)',
        'gold-glow': '0 0 25px rgba(197, 162, 83, 0.4)',
        'gold-inner': 'inset 0 0 15px rgba(197, 162, 83, 0.25)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'sway': 'sway 4s ease-in-out infinite',
        'diya-flicker': 'diyaFlicker 2.5s ease-in-out infinite alternate',
        'diya-glow': 'diyaGlow 3s ease-in-out infinite alternate',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        diyaFlicker: {
          '0%, 100%': { opacity: '0.9', transform: 'scale(1)' },
          '25%': { opacity: '1', transform: 'scale(1.08) translateY(-1px)' },
          '50%': { opacity: '0.82', transform: 'scale(0.95)' },
          '75%': { opacity: '0.95', transform: 'scale(1.04)' },
        },
        diyaGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 8px rgba(234, 153, 31, 0.7)) drop-shadow(0 0 16px rgba(197, 162, 83, 0.4))' },
          '50%': { filter: 'drop-shadow(0 0 14px rgba(234, 153, 31, 0.9)) drop-shadow(0 0 25px rgba(197, 162, 83, 0.6))' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(0.98)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

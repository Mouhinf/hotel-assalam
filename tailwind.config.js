/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'cream': {
          50: '#fefdf9',
          100: '#fdf9f0',
          200: '#f9f1e0',
          300: '#f5e7c8',
        },
        'sand': {
          200: '#e8dcc6',
          300: '#ddd0b4',
          500: '#c4a778',
          600: '#b8956b',
          700: '#9d7f56',
        },
        'gold': {
          400: '#d4af37',
          500: '#c19b26',
          600: '#b8941f',
          700: '#9e7f1a',
        },
        'navy': {
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
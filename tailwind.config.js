/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        wood: {
          50: '#f5f0e6',
          100: '#e8dfd0',
          200: '#d4c4a8',
          300: '#c9a86c',
          400: '#a68b5b',
          500: '#8b6914',
          600: '#6b4423',
          700: '#4a2c17',
          800: '#3d2817',
          900: '#2a1a0f',
        },
        gold: {
          50: '#fef9e7',
          100: '#fdf0c3',
          200: '#fae189',
          300: '#f6cc4f',
          400: '#e6b422',
          500: '#c9a86c',
          600: '#a68b5b',
          700: '#8b6914',
        },
        paper: {
          50: '#faf8f3',
          100: '#f5f0e6',
          200: '#ebe3d0',
          300: '#d9ccad',
        },
        brick: {
          500: '#8b2500',
          600: '#6b1c00',
        },
        tile: {
          500: '#7d8478',
          600: '#5e645a',
        },
      },
      fontFamily: {
        song: ['Noto Serif SC', 'SimSun', 'serif'],
        hei: ['Noto Sans SC', 'SimHei', 'sans-serif'],
      },
      boxShadow: {
        'wood': '0 4px 6px -1px rgba(61, 40, 23, 0.3), 0 2px 4px -1px rgba(61, 40, 23, 0.2)',
        'wood-lg': '0 10px 15px -3px rgba(61, 40, 23, 0.3), 0 4px 6px -2px rgba(61, 40, 23, 0.2)',
        'gold': '0 0 10px rgba(201, 168, 108, 0.5)',
      },
      animation: {
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

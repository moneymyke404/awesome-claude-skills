import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#c8a84b',
          light: '#e5c97a',
          dark: '#9e7c2f',
          faint: '#c8a84b1a',
        },
        navy: {
          950: '#060b17',
          900: '#0a1020',
          800: '#0f1929',
          700: '#141e32',
          600: '#1a2540',
          500: '#1e293b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(200,168,75,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(59,130,246,0.08) 0%, transparent 50%)',
        'card-gradient': 'linear-gradient(135deg, rgba(200,168,75,0.05) 0%, transparent 100%)',
        'gold-gradient': 'linear-gradient(135deg, #c8a84b 0%, #e5c97a 50%, #9e7c2f 100%)',
        'dark-gradient': 'linear-gradient(180deg, #060b17 0%, #0a1020 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out both',
        'slide-up': 'slideUp 0.7s ease-out both',
        'slide-right': 'slideRight 0.7s ease-out both',
        'float': 'float 8s ease-in-out infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(200,168,75,0)' },
          '50%': { boxShadow: '0 0 30px 8px rgba(200,168,75,0.15)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      boxShadow: {
        'gold': '0 4px 32px rgba(200,168,75,0.15)',
        'gold-lg': '0 8px 48px rgba(200,168,75,0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
} satisfies Config

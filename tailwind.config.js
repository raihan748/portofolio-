/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#050508',
          dark: '#000000',
          card: '#0c0b16',
          elevated: '#121024',
        },
        violet: {
          electric: '#9810FA',
          glow: '#A855F7',
          deep: '#6B21A8',
        },
        indigo: {
          deep: '#1E1A4D',
          dark: '#141133',
          border: '#2E2868',
        },
        accent: {
          beige: '#E5DBB2',
          cyan: '#38BDF8',
          emerald: '#34D399',
          amber: '#FBBF24',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'violet-glow': '0 0 30px -5px rgba(152, 16, 250, 0.5)',
        'violet-glow-lg': '0 0 50px -5px rgba(152, 16, 250, 0.65)',
        'indigo-deep': '0 10px 30px -10px rgba(30, 26, 77, 0.8)',
        'card-stacked': '0 -10px 25px -5px rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marquee-reverse 25s linear infinite',
        'pulse-glow': 'pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.03)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      }
    },
  },
  plugins: [],
}

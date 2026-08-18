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
          elevated: '#141226',
        },
        violet: {
          electric: '#9810FA',
          glow: '#B04BFF',
          deep: '#6B21A8',
        },
        indigo: {
          deep: '#1E1A4D',
          dark: '#141133',
          border: '#3B3663',
        },
        accent: {
          beige: '#E5DBB2',
          cyan: '#38BDF8',
          emerald: '#34D399',
          amber: '#FBBF24',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Space Grotesk', 'sans-serif'],
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'Space Mono', 'monospace'],
      },
      boxShadow: {
        'neo-purple': '4px 4px 0px 0px #9810FA',
        'neo-purple-lg': '6px 6px 0px 0px #9810FA',
        'neo-white': '4px 4px 0px 0px #FFFFFF',
        'neo-beige': '4px 4px 0px 0px #E5DBB2',
        'neo-indigo': '4px 4px 0px 0px #1E1A4D',
        'neo-emerald': '4px 4px 0px 0px #34D399',
        'neo-cyan': '4px 4px 0px 0px #38BDF8',
        'neo-card': '6px 6px 0px 0px #1E1A4D',
        'neo-card-purple': '6px 6px 0px 0px #9810FA',
        'violet-glow': '0 0 25px rgba(152, 16, 250, 0.45)',
      },
      borderWidth: {
        '2.5': '2.5px',
        '3': '3px',
      },
      animation: {
        'marquee': 'marquee 22s linear infinite',
        'marquee-reverse': 'marquee-reverse 22s linear infinite',
        'pulse-glow': 'pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 5s ease-in-out infinite',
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
          '50%': { transform: 'translateY(-8px)' },
        },
      }
    },
  },
  plugins: [],
}

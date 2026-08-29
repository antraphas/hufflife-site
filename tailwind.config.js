/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FAF7EE',
          100: '#F4EDD7',
          200: '#E8D9AE',
          300: '#DCB86E',
          400: '#CE9E38',
          500: '#B8861E',
          600: '#946714',
          700: '#704B0E',
          800: '#4D3208',
          900: '#2A1B04',
        },
        champagne: {
          100: '#F9F5EC',
          200: '#F3EADB',
          300: '#EAD7BD',
          400: '#DEC29C',
          500: '#CEAA7B',
          600: '#A98658',
          700: '#84643E',
        },
        roseGold: {
          100: '#FDF4F5',
          200: '#FBE4E7',
          300: '#F7CCD3',
          400: '#EE9EAE',
          500: '#E06B84',
          600: '#BA445D',
        },
        obsidian: {
          950: '#06080E',
          900: '#0B0F19',
          850: '#101624',
          800: '#161D2E',
          750: '#1C253B',
          700: '#24304D',
          600: '#324168',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'marquee': 'marquee 35s linear infinite',
        'marquee-reverse': 'marqueeReverse 35s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.08)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}

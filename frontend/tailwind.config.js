/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          gold: '#B76E79',
          light: '#E8B4B8',
          pale: '#FAF0F0',
        },
        burgundy: {
          DEFAULT: '#722F37',
          deep: '#4A1520',
          light: '#9C4A55',
        },
        cream: {
          DEFAULT: '#FDF8F0',
          warm: '#F5EDD8',
          deep: '#EAD9BB',
        },
        salon: {
          gold: '#C9A84C',
          'gold-light': '#E8D5A3',
          charcoal: '#2C2C2C',
          mist: '#F7F3EE',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'rose-gradient': 'linear-gradient(135deg, #FAF0F0 0%, #F5EDD8 50%, #E8B4B8 100%)',
        'luxury-gradient': 'linear-gradient(160deg, #4A1520 0%, #722F37 40%, #B76E79 100%)',
        'gold-shimmer': 'linear-gradient(90deg, #C9A84C, #E8D5A3, #C9A84C)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'shimmer': 'shimmer 2.5s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(30px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'luxury': '0 4px 40px rgba(114, 47, 55, 0.12)',
        'gold': '0 4px 20px rgba(201, 168, 76, 0.25)',
        'soft': '0 2px 20px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
};

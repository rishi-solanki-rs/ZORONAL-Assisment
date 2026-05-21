/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7B2FBE',
          50: '#f5eeff',
          100: '#ede0ff',
          200: '#d8c0ff',
          300: '#be95ff',
          400: '#a060f5',
          500: '#7B2FBE',
          600: '#6a1fad',
          700: '#591490',
          800: '#480f73',
          900: '#370a57',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};

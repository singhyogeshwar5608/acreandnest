/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1900px',
    },
    extend: {
      colors: {
        sage: {
          50: '#f5f6f4',
          100: '#e8eae5',
          200: '#d1d5cb',
          300: '#b0b8a8',
          400: '#8d9680',
          500: '#6f7a62',
          600: '#5a624e',
          700: '#484f40',
          800: '#3c4136',
          900: '#33372e',
        },
        cream: {
          50: '#fdfcfb',
          100: '#f9f7f4',
          200: '#f3efe8',
          300: '#ebe5dc',
          400: '#e0d7ca',
          500: '#d4c8b7',
          600: '#c4b5a0',
          700: '#a89679',
          800: '#8a7a5f',
          900: '#6f634c',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero': ['3.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
    },
  },
  plugins: [],
}

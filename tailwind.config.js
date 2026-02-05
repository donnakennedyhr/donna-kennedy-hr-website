/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#fff5f3',
          100: '#ffe8e3',
          200: '#ffd5cc',
          300: '#ffb8a8',
          400: '#ff8f74',
          500: '#fb7655',
          600: '#e85634',
          700: '#c24128',
          800: '#a03826',
          900: '#843426',
        },
      },
    },
  },
  plugins: [],
};

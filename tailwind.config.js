/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f7ff',
          100: '#e0efff',
          200: '#b9d9ff',
          300: '#7bbcff',
          400: '#3b9bff',
          500: '#0d7cf2',
          600: '#005fcf',
          700: '#004ba8',
          800: '#003f8a',
          900: '#003272',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      screens: {
        print: { raw: 'print' },
      },
    },
  },
  plugins: [],
}

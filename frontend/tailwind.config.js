/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f2ff',
          100: '#baddff',
          200: '#8ec8ff',
          300: '#62b3ff',
          400: '#369eff',
          500: '#0078d4',
          600: '#005a9e',
          700: '#004578',
          800: '#003152',
          900: '#001d2c',
        },
      },
    },
  },
  plugins: [],
}


/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gengar: {
          light: '#a855f7',
          DEFAULT: '#705898',
          dark: '#483248',
        }
      }
    },
  },
  plugins: [],
}
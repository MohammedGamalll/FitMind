/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#FF6B00', // orange-500
          dark: '#3B82F6'   // blue-500
        }
      }
    },
  },
  plugins: [],
}
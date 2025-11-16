/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'jotabe-blue': '#1e3a8a',
        'jotabe-light': '#3b82f6',
      }
    },
  },
  plugins: [],
}

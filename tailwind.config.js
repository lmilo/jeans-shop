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
          dark: "#121212",
          cream: "#F9F9F9",
          accent: "#1e3a8a",
          muted: "#6B7280",
        }
      },
      fontFamily: {
        serif: ['Prata', 'serif'], 
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.25em',
      }
    },
  },
  plugins: [],
}
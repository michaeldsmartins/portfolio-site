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
          DEFAULT: '#0f172a', // Dark blue/slate
          light: '#334155',
        },
        accent: {
          DEFAULT: '#0284c7', // Brighter blue for links/buttons
        },
        background: {
          light: '#f8fafc', // Very light gray/white
          white: '#ffffff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

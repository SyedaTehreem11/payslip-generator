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
          DEFAULT: '#B8860B', // Dark Goldenrod
          hover: '#996515',
          light: '#FDFBF7',
          gold: '#C5A059',
          dark: '#855E06',
        },
        charcoal: {
          DEFAULT: '#2D2D2D',
          light: '#4A4A4A',
          dark: '#1A1A1A',
        },
        beige: {
          50: '#FDFCF7',
          100: '#FAF9F6', // Soft beige for cards
          200: '#F4F1EA',
          300: '#EBE6DC',
        },
        gold: {
          50: '#FDFBF7',
          100: '#FAF4E6',
          200: '#F4E7C5',
          500: '#C5A059',
          600: '#B8860B',
          700: '#996515',
          800: '#7B5210',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(184, 134, 11, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 10px 25px -3px rgba(184, 134, 11, 0.12), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}

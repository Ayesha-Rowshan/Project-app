/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spice: {
          red: '#8B0000',
          saffron: '#FF9933',
          turmeric: '#FFCC33',
          gold: '#D4AF37',
          brown: '#5D4037',
          dark: '#1A1A1A',
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}

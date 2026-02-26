/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,tsx}"],
  theme: {
   ts,jsx, extend: {
      colors: {
        primary: { 50: '#f0f9ff', 100: '#e0f2fe', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1' },
        secondary: { 100: '#f1f5f9', 200: '#e2e8f0', 500: '#64748b', 800: '#1e293b' },
      },
      fontFamily: {
        arabic: ['Tajawal', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

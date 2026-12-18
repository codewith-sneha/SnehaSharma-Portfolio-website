/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07080F',
        panel: '#0E1020',
        deep: '#0A0C18',
        edge: '#23274A',
        edge2: '#161A33',
        soft: '#B8BEE0',
        faint: '#9AA1CC',
        cyan: { DEFAULT: '#6EE7F9', ink: '#04121A' },
        violet: '#A78BFA',
        amber: '#FFB454',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { vazir: ['Vazirmatn', 'ui-sans-serif', 'system-ui'] },
      colors: {
        luxe: {
          50:'#f6f3fb',100:'#ebe4fa',200:'#d7c9f5',300:'#b89aee',400:'#9667e5',500:'#7c43da',600:'#6a33c1',700:'#582aa0',800:'#3c1e6b',900:'#26133f'
        }
      },
      boxShadow: { 'luxe': '0 10px 30px rgba(124,67,218,0.25)' }
    }
  },
  plugins: []
}

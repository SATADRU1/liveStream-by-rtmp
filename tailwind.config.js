/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './plugins/**/*.{js,ts}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#e11d48',
          dark: '#be123c'
        }
      },
      boxShadow: {
        card: '0 10px 30px rgba(0,0,0,0.06)'
      }
    }
  },
  plugins: []
}




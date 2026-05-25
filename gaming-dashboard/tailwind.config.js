/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'g-bg':      '#0B0C10',
        'g-surface': '#0f0f1a',
        'g-card':    '#12121e',
        'g-red':     '#E50914',
        'g-red-d':   '#b01010',
        'g-purple':  '#a855f7',
        'g-cyan':    '#06b6d4',
        'g-gold':    '#f59e0b',
        'g-green':   '#22c55e',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      screens: {
        'xs': '420px',
      },
    },
  },
  plugins: [],
}

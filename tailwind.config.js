/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: '#000000',
          green: '#00ff41',
          amber: '#ffb000',
          text: '#e0e0e0',
          muted: '#505050',
        },
      },
      fontFamily: {
        mono: ['VT323', 'Share Tech Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}

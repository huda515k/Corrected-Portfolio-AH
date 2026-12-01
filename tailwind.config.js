/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        stone: 'rgb(var(--stone) / <alpha-value>)',
        sand: 'rgb(var(--sand) / <alpha-value>)',
        clay: 'rgb(var(--clay) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        mute: 'rgb(var(--mute) / <alpha-value>)',
        moss: 'rgb(var(--moss) / <alpha-value>)',
        mint: 'rgb(var(--mint) / <alpha-value>)',
        coal: 'rgb(var(--coal) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        body: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}

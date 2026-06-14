/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#0B0E14',
        'bg-secondary': '#0F1320',
        surface: '#161B28',
        'surface-light': '#1D2335',
        border: '#262C3E',
        muted: '#8B92A8',
        ice: '#5CE1E6',
        lilac: '#B98EFF',
        honey: '#FFC75C',
        mint: '#7EE8A0',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(98, 108, 138, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(98, 108, 138, 0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}

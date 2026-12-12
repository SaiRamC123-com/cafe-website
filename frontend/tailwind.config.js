/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6F0',
        ivory: '#F4EDE2',
        surface: '#FFFFFF',
        ink: '#2C1E16',
        espresso: '#3E2723',
        muted: '#7A685A',
        gold: {
          DEFAULT: '#C89B54',
          light: '#F5EBD8',
          dark: '#A67C37',
        },
        beige: '#E8DFD1',
        sage: {
          DEFAULT: '#7C8B6F',
          light: '#EEF1EA',
          dark: '#5F6C55',
        },
        clay: {
          DEFAULT: '#B08968',
          light: '#F3E9DF',
        },
        line: '#E6DDD0',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

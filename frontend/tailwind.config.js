/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAFAF7',
        surface: '#FFFFFF',
        ink: '#262220',
        muted: '#6B645C',
        sage: {
          DEFAULT: '#7C8B6F',
          light: '#EEF1EA',
          dark: '#5F6C55',
        },
        clay: {
          DEFAULT: '#B08968',
          light: '#F3E9DF',
        },
        line: '#E4E0D8',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'perforation': 'radial-gradient(circle, #FAFAF7 3px, transparent 3px)',
      },
    },
  },
  plugins: [],
}

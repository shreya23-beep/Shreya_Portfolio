/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        warm: {
          bg: '#FAF8EE',
          surface: '#FFFFFF',
          surfaceMuted: '#F5F0E6',
          beige: '#D3BBA3',
          beigeLight: '#E8DFD5',
          textBrown: '#5C4132',
          textCharcoal: '#413E3D',
          textMuted: '#7D6F65',
          accent: '#B85D19', // Warm terracotta / burnt sienna accent
          accentLight: '#F3E5D8',
          accentOrange: '#EA580C',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'warm-sm': '0 1px 3px rgba(92, 65, 50, 0.05)',
        'warm-md': '0 4px 16px -2px rgba(92, 65, 50, 0.08)',
        'warm-lg': '0 10px 30px -4px rgba(92, 65, 50, 0.12)',
      }
    },
  },
  plugins: [],
}

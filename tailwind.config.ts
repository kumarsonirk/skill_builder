import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:    '#0f2f5e',
        forest:  '#1a4a2e',
        gold:    '#c8922a',
        coral:   '#f05a28',
        iceblue: '#e8f0fc',
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config

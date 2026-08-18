/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bgprimary: '#0a0a0a',
        bgcard: '#111111',
        bgcardhover: '#1a1a1a',
        accent: '#F97316',
        accentdim: '#7c3d12',
        positive: '#22c55e',
        negative: '#ef4444',
      },
    },
  },
  plugins: [],
}

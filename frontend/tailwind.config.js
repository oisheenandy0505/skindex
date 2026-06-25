/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream:  '#FDF6F0',
        ink:    '#1C1410',
        terra:  '#C4785A',
        blush:  '#F5E8E0',
        sage:   '#2A6326',
        muted:  '#9A8880',
        border: '#E8DDD6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans:  ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
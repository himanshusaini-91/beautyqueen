/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: '#482338',
        berry: '#84455e',
        ink: '#34262e',
        muted: '#64515b',
        paper: '#fffdfa',
        cream: '#faf4ed',
        wash: '#f7edef',
        edge: '#e6d8da',
        disabled: '#715967',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      spacing: {
        '0.75': '0.1875rem',
        '2.5': '0.625rem',
        '4.5': '1.125rem',
        '7.5': '1.875rem',
        '8.5': '2.125rem',
        '13': '3.25rem',
      },
    },
  },
  plugins: [],
}

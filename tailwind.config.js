/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1f2a5c',
        grid: '#cfe0f5',
        sun: '#ffc93c',
        pencil: '#d62839',
        leaf: '#1d7a48',
        sky: '#bfe3ff',
      },
      fontFamily: {
        sans: ['"Fredoka Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

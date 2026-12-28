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
      keyframes: {
        shake: {
          '25%': { transform: 'translateX(-8px) rotate(-4deg)' },
          '75%': { transform: 'translateX(8px) rotate(4deg)' },
        },
      },
      animation: {
        shake: 'shake 0.15s ease-in-out 3',
      },
      fontFamily: {
        sans: ['"Fredoka Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

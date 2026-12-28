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
        jump: {
          '0%, 100%': { transform: 'translateY(0) scale(1.08, 0.92)' },
          '50%': { transform: 'translateY(-22%) scale(0.95, 1.05)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-14deg)' },
          '50%': { transform: 'rotate(14deg)' },
        },
        twirl: {
          '0%': { transform: 'scaleX(1)' },
          '50%': { transform: 'scaleX(-1)' },
          '100%': { transform: 'scaleX(1)' },
        },
        robot: {
          '0%, 100%': { transform: 'translateX(-12%) rotate(-10deg)' },
          '25%': { transform: 'translateX(0) rotate(0)' },
          '50%': { transform: 'translateX(12%) rotate(10deg)' },
          '75%': { transform: 'translateY(-10%)' },
        },
        moonwalk: {
          '0%, 100%': { transform: 'translateX(35%) rotate(6deg)' },
          '48%': { transform: 'translateX(-35%) rotate(6deg)' },
          '50%': { transform: 'translateX(-35%) scaleX(-1) rotate(6deg)' },
          '98%': { transform: 'translateX(35%) scaleX(-1) rotate(6deg)' },
        },
        backflip: {
          '0%, 25%': { transform: 'translateY(0) rotate(0)' },
          '35%': { transform: 'translateY(4%) scale(1.08, 0.9)' },
          '60%': { transform: 'translateY(-25%) rotate(-180deg)' },
          '85%, 100%': { transform: 'translateY(0) rotate(-360deg)' },
        },
      },
      animation: {
        shake: 'shake 0.15s ease-in-out 3',
        jump: 'jump 0.6s ease-in-out infinite',
        wiggle: 'wiggle 0.5s ease-in-out infinite',
        twirl: 'twirl 0.8s linear infinite',
        robot: 'robot 1.2s steps(1) infinite',
        moonwalk: 'moonwalk 3s linear infinite',
        backflip: 'backflip 1.4s ease-in-out infinite',
      },
      fontFamily: {
        sans: ['"Fredoka Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

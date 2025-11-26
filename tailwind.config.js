/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0A0A0A",
        gold: {
          DEFAULT: "#F2C94C",
          500: "#FBBD23",
        },
        grayx: {
          1000: "#27272A",
        }
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        ag: ["'Inter'", "sans-serif"]
      },
      boxShadow: {
        nav: "0 6px 20px rgba(0,0,0,0.45)",
      }
    },
  },
  plugins: [],
}

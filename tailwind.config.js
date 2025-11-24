/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Core background
        dark: "#0A0A0A",

        // Primary gold (your palette)
        gold: {
          DEFAULT: "#FBBD23",
          50: "#FFF9E9",
          100: "#FFF9E9",
          200: "#FEF2D3",
          300: "#FEECBD",
          400: "#FCDD90",
          500: "#FBBD23",
          600: "#E9A23B",
          700: "#C8811A",
          800: "#A35C00",
          900: "#8B4400",
        },

        // Gray scale (your palette)
        grayx: {
          50: "#F4F4F4",
          100: "#EAEAEA",
          200: "#D4D4D4",
          300: "#BFBFC0",
          400: "#A9A9AA",
          500: "#929294",
          600: "#7D7D7F",
          700: "#68686A",
          800: "#525255",
          900: "#3D3D40",
          1000: "#27272A"
        },

        // Secondary (blue)
        secondary: {
          DEFAULT: "#1E3A8A"
        },

        // Semantic colors
        success: "#6AD09D",
        warning: "#FBBC55",
        error: "#F34141",
      },

      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        ag: ["'AG'", "Inter", "sans-serif"]
      },

      boxShadow: {
        nav: "0 6px 20px rgba(0,0,0,0.45)",
      }
    },
  },
  plugins: [],
}

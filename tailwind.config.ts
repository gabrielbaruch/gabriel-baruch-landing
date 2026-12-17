import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 950: "#08201a", 900: "#0c2c23", 800: "#123a2f", 700: "#1a4a3c", 600: "#24604e" },
        gold: { 300: "#e6cf9c", 400: "#d4b87a", 500: "#c2a160", 600: "#a5864a" },
        ivory: { 50: "#fbfaf6", 100: "#f5f2ea", 200: "#ebe5d8" },
        stone: { 400: "#9a9a92", 500: "#76766f", 600: "#5a5a54" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "none" } },
      },
      animation: { "fade-up": "fade-up .8s cubic-bezier(.2,.7,.2,1) both" },
    },
  },
  plugins: [],
} satisfies Config;

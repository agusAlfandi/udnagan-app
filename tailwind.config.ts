import type { Config } from "tailwindcss";

// Dimuat oleh Tailwind 4 lewat `@config` di app/globals.css.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F5",
        sage: {
          DEFAULT: "#3A5243",
          light: "#4E6B59",
          dark: "#2A3C31",
          soft: "#EAEFE9",
        },
        gold: {
          DEFAULT: "#C5A059",
          light: "#DEC082",
          dark: "#A3813F",
        },
      },
      // Variabel --font-* dibuat oleh next/font di app/layout.tsx
      fontFamily: {
        serif: ["var(--font-cormorant)", "var(--font-playfair)", "serif"],
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
      },
    },
  },
};

export default config;

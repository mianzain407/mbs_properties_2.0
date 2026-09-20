import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1F33",
          50: "#E9EDF2",
          100: "#C8D3E0",
          200: "#9FB3C8",
          300: "#7492B0",
          400: "#4D7398",
          500: "#2B537E",
          600: "#1E3E61",
          700: "#142D47",
          800: "#0E2135",
          900: "#0B1F33",
          950: "#07131F",
        },
        gold: {
          DEFAULT: "#C8A45D",
          50: "#FAF7EF",
          100: "#F3ECD7",
          200: "#E7D7AC",
          300: "#DBC181",
          400: "#D1B26A",
          500: "#C8A45D",
          600: "#B08A41",
          700: "#8B6B2E",
          800: "#674E1E",
          900: "#443312",
        },
        ivory: {
          DEFAULT: "#F7F5EF",
          50: "#FCFBF8",
          100: "#F7F5EF",
          200: "#EFECE0",
          300: "#E4DFCD",
          400: "#D5CEB6",
          500: "#C3B99B",
        },
        charcoal: {
          DEFAULT: "#20252B",
          50: "#F2F3F4",
          100: "#DFE2E5",
          200: "#BEC3C9",
          300: "#9CA4AC",
          400: "#757F89",
          500: "#545D67",
          600: "#3D444C",
          700: "#2E333A",
          800: "#20252B",
          900: "#14171B",
        },
      },
      fontFamily: {
        manrope: ["var(--font-manrope)", "sans-serif"],
        dmsans: ["var(--font-dm-sans)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        mist: "rgb(var(--mist) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        paddy: "rgb(var(--paddy) / <alpha-value>)",
        cobalt: "rgb(var(--cobalt) / <alpha-value>)",
        lantern: "rgb(var(--lantern) / <alpha-value>)",
        muted: "rgb(var(--ink) / 0.68)",
        stroke: "rgb(var(--ink) / 0.14)",
      },
      fontFamily: {
        sans: ['"Helvetica Neue"', "Helvetica", "Arial", "sans-serif"],
        heading: ["var(--font-heading)", '"Helvetica Neue"', "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        text: "rgb(var(--color-text) / <alpha-value>)",
        inverse: "rgb(var(--color-inverse-bg) / <alpha-value>)",
        inverseText: "rgb(var(--color-inverse-text) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        accentSoft: "rgb(var(--color-accent-soft) / <alpha-value>)",
        sand: "rgb(var(--color-sand) / <alpha-value>)",
        sage: "rgb(var(--color-sage) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        ink: "rgb(var(--color-text) / <alpha-value>)",
        pearl: "rgb(var(--color-bg) / <alpha-value>)",
        mist: "rgb(var(--color-surface) / <alpha-value>)",
        violet: "rgb(var(--color-accent) / <alpha-value>)",
        lavender: "rgb(var(--color-accent-soft) / <alpha-value>)",
        graphite: "rgb(var(--color-graphite) / <alpha-value>)"
      },
      boxShadow: {
        soft: "0 24px 80px rgb(var(--shadow-soft) / 0.14)",
        glass: "0 20px 70px rgb(var(--shadow-soft) / 0.2)"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

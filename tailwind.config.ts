import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Semantic tokens: every surface/text/border maps through CSS vars in globals.css,
        // so light and dark themes swap together. Do not use raw palette classes in components.
        canvas: "rgb(var(--c-canvas) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        raised: "rgb(var(--c-raised) / <alpha-value>)",
        night: "#0B1120",
        "night-2": "#111A2E",
        "night-line": "#1E293B",
        accent: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          dark: "#312E81",
          soft: "rgb(var(--c-accent-soft) / <alpha-value>)",
          light: "#A5B4FC",
        },
        success: "rgb(var(--c-success) / <alpha-value>)",
        warning: "rgb(var(--c-warning) / <alpha-value>)",
        danger: "rgb(var(--c-danger) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display": ["clamp(2.5rem, 5.2vw + 0.5rem, 4.5rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        "h2": ["clamp(1.875rem, 2.4vw + 1rem, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },
      maxWidth: { page: "76rem" },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease both",
      },
    },
  },
  plugins: [],
};

export default config;

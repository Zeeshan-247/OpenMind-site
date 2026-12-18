import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F8FAFC",
        ink: "#0F172A",
        muted: "#475569",
        line: "#E2E8F0",
        night: "#0B1120",
        "night-2": "#111A2E",
        "night-line": "#1E293B",
        accent: {
          DEFAULT: "#4338CA",
          dark: "#3730A3",
          soft: "#EEF2FF",
          light: "#A5B4FC",
        },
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
    },
  },
  plugins: [],
};

export default config;

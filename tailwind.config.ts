import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Near-black editorial canvas
        ink: {
          DEFAULT: "#070d0a",
          soft: "#121311",
          card: "#16181500",
        },
        paper: "#0e100d",
        // Ivy green accent — used sparingly
        // Brand mint — shared with the landing page (--accent: #69e6ab)
        ivy: {
          DEFAULT: "#69e6ab",
          soft: "#9af0c6",
          dim: "#3fae7c",
        },
        // Leak / waste framing
        leak: {
          DEFAULT: "#d98a6a",
          warn: "#d9b36a",
        },
      },
      fontFamily: {
        // Same display face as the landing page, self-hosted via @fontsource
        // (its CSS includes the latin-ext range, so ₹ renders in-font).
        display: ['"Space Grotesk Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontVariantNumeric: {
        tabular: "tabular-nums",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

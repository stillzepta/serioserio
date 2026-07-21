import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        panel: "#131013",
        signal: "#ff6a4d", // primary brand/CTA accent — coral, from the logo mark
        teal: "#2fd6c4", // secondary accent — status indicators, system/console details
        blush: "#f5aab3", // headline emphasis color
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};

export default config;

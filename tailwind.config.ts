import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F7F7F7",
        surface: "#FFFFFF",
        ink: "#1C1C1C",
        "ink-soft": "#5B5B5B",
        line: "#DDDAD9",
        accent: "#F56713",
        "accent-dark": "#D9550A",
        "accent-tint": "#FDECE1",
      },
      fontFamily: {
        display: ["var(--font-tactic)", "sans-serif"],
        body: ["var(--font-gotham)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

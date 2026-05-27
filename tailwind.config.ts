import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#faf8f4",
        taupe: "#6b5d52",
        gold: "#b8965a",
        ink: "#1e1713",
        anthracite: "#2c2420",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        lato: ["var(--font-lato)", "Helvetica Neue", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

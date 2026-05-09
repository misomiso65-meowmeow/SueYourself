import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        coal: "#07070A",
        ink: "#111118",
        steel: "#181820",
        line: "#2A2A35",
        brass: "#E5B45A",
        oath: "#F8F5EF",
        muted: "#B8B3A7",
        prosecutor: "#E85D5D",
        defence: "#5DADE2",
        judge: "#E5B45A",
        garnet: "#8C2F39"
      },
      boxShadow: {
        amber: "0 0 36px rgba(229, 180, 90, 0.18)",
        noir: "0 24px 70px rgba(0, 0, 0, 0.42)",
        insetGold: "inset 0 1px 0 rgba(244, 213, 141, 0.14)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

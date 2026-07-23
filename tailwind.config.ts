import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          forest: "#14532d",
          forestDark: "#052e16",
          moss: "#365314",
          leaf: "#84cc16",
          navy: "#052e16",
          teal: "#14532d",
          aqua: "#84cc16",
          blue: "#14532d",
          blueDark: "#365314",
          charcoal: "#1f2937",
          graphite: "#111827",
          cream: "#fefce8",
          shell: "#fefce8",
          mist: "#f7fee7",
          tan: "#d6c2a1",
          soil: "#7c2d12",
          gold: "#a16207",
          bronze: "#a16207",
          silver: "#d9e2cc",
          line: "#d9e2cc",
          white: "#fffef5"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(20, 83, 45, 0.12)",
        rugged: "0 22px 55px rgba(5, 46, 22, 0.2)"
      }
    }
  },
  plugins: []
};

export default config;

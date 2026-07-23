import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          forest: "#156a1d",
          forestDark: "#06140a",
          moss: "#244f13",
          leaf: "#79c619",
          red: "#d71920",
          redDark: "#9f1117",
          ink: "#050505",
          navy: "#06140a",
          teal: "#156a1d",
          aqua: "#79c619",
          blue: "#156a1d",
          blueDark: "#244f13",
          charcoal: "#151515",
          graphite: "#050505",
          cream: "#fefce8",
          shell: "#fefce8",
          mist: "#f6fee7",
          tan: "#d6c2a1",
          soil: "#7c2d12",
          gold: "#a16207",
          bronze: "#a16207",
          silver: "#d8e5cc",
          line: "#d8e5cc",
          white: "#fffdf7"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(6, 20, 10, 0.12)",
        rugged: "0 24px 60px rgba(5, 5, 5, 0.26)"
      }
    }
  },
  plugins: []
};

export default config;

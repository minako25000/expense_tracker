/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ledger: {
          cover: "#101A2C",
          paper: "#8b773d",
          paperDark: "#5e553b",
          border: "#D9CFB4",
          ink: "#1C2A42",
          muted: "#8B7A5A",
          gold: "#B8863B",
          income: "#2F6B4F",
          expense: "#8B3A3A",
        },
      },
      fontFamily: {
        display: ["'Source Serif 4'", "Georgia", "serif"],
        mono: ["'IBM Plex Mono'", "'Courier New'", "monospace"],
        sans: ["Inter", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

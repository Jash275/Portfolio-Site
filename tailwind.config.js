const token = (name) => `var(--${name})`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.ts",
  ],
  theme: {
    extend: {
      screens: { desk: "900px" },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: Object.fromEntries(
        ["night", "panel", "street", "shaft", "brick", "brick-dark", "ink", "muted", "lamp", "line", "alert", "dawn"].map(
          (name) => [name, token(name)],
        ),
      ),
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        incognito: ["var(--incognito)"],
        inter: ["var(--inter)"],
      },
      colors: {
        "primary-color": "#33E092",
        "secondary-color": "#0CCE6B",
        "primary-bg": "rgba(39, 39, 43, 0.4)",
      },
      boxShadow: {
        "line-dark": "rgb(29, 29, 32) 0px 1px 0px",
      },
    },
  },
  plugins: [],
};

const token = (name) => `var(--${name})`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: { desk: "900px" },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--gitlabmono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        hero: ["clamp(38px, 4.4vw, 60px)", { lineHeight: "1.04", letterSpacing: "-0.02em", fontWeight: "600" }],
        page: ["clamp(36px, 4vw, 52px)", { lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "600" }],
        section: ["clamp(28px, 3vw, 40px)", { lineHeight: "1.1", letterSpacing: "-0.015em", fontWeight: "600" }],
        title: ["25px", { lineHeight: "1.15", letterSpacing: "-0.005em", fontWeight: "600" }],
        lead: ["20px", { lineHeight: "1.5" }],
        body: ["17px", { lineHeight: "1.55" }],
        small: ["15px", { lineHeight: "1.45" }],
      },
      colors: {
        ground: token("ground"),
        raised: token("raised"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        rule: token("rule"),
        coral: token("coral"),
        "coral-dim": token("coral-dim"),
        checked: token("checked"),
        // Old names, used until the last page is redesigned.
        "primary-color": "#33E092",
        "secondary-color": "#0CCE6B",
        "primary-bg": "rgba(39, 39, 43, 0.4)",
      },
    },
  },
  plugins: [],
};

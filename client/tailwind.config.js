/** @type {import('tailwindcss').Config} */
// Colours come from CSS variables (see src/radar.css), so the Radar Environment selector
// can change the whole site's colours instantly. "<alpha-value>" keeps classes like bg-primary/20 working.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        card: "rgb(var(--c-card) / <alpha-value>)",
        primary: "rgb(var(--c-primary) / <alpha-value>)",
        secondary: "rgb(var(--c-secondary) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["JetBrains Mono", "Fira Code", "ui-monospace", "monospace"],
        display: ["JetBrains Mono", "Fira Code", "ui-monospace", "monospace"],
        mono: ["JetBrains Mono", "Fira Code", "ui-monospace", "monospace"],
        code: ["Fira Code", "JetBrains Mono", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, rgb(var(--c-primary)) 0%, rgb(var(--c-secondary)) 100%)",
      },
      boxShadow: {
        glow: "0 0 32px -10px rgb(var(--c-primary) / 0.55)",
      },
    },
  },
  plugins: [],
};

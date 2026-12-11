import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Themed via CSS variables (see globals.css :root / .light).
        bg: {
          DEFAULT: "rgb(var(--bg) / <alpha-value>)",
          soft: "rgb(var(--bg-soft) / <alpha-value>)",
          card: "rgb(var(--bg-card) / <alpha-value>)",
        },
        border: "rgb(var(--border) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        // Fixed brand accents (identical in both themes).
        accent: {
          DEFAULT: "#6d5efc",
          soft: "#8b7ffd",
          glow: "#a78bfa",
        },
        cyan: { DEFAULT: "#22d3ee", deep: "#0e7490" },
        // Texte posé sur un fond orange (contraste 6,6:1, contre 2,8:1 en blanc).
        ink: "#11121b",
        // V2 — accent principal « orange braise » (CTA, lueurs, carte active).
        ember: {
          DEFAULT: "#ff6b1a",
          soft: "#ff9a3d",
          glow: "#ffb36b",
          deep: "#c2410c",
        },
      },
      // text-ember et text-accent-glow s'adaptent au thème, contrairement aux fonds.
      textColor: {
        ember: { DEFAULT: "rgb(var(--ember-text) / <alpha-value>)" },
        accent: { glow: "rgb(var(--accent-text) / <alpha-value>)" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        display: ["var(--font-display)", "Impact", "Haettenschweiler", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(109, 94, 252, 0.5)",
        ember: "0 0 40px -8px rgba(255, 107, 26, 0.55)",
        card: "0 8px 30px -12px rgba(0, 0, 0, 0.6)",
      },
      keyframes: {
        // Sans opacité : le texte du hero est affiché dès la première image.
        rise: {
          "0%": { transform: "translateY(20px)" },
          "100%": { transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        // V2 — défilement horizontal (bande des technos).
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        // V2 — rotation lente (orbites du hero).
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        rise: "rise 0.7s cubic-bezier(0.21, 0.47, 0.32, 0.98) both",
        "fade-in": "fade-in 0.35s ease-out both",
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        marquee: "marquee 40s linear infinite",
        "spin-slow": "spin-slow 60s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

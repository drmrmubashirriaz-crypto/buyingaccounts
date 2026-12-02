import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#061018",
          900: "#0a1622",
          800: "#132536",
          700: "#243b50",
        },
        mist: {
          50: "#f3f7fb",
          100: "#e6eef6",
          200: "#c9d8e8",
        },
        signal: {
          DEFAULT: "#12c9a0",
          dim: "#0b9f7d",
          glow: "#3ad9b4",
        },
        ember: {
          DEFAULT: "#ef6b35",
          soft: "#f3a07a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        chat: "0 28px 90px -28px rgba(6, 16, 24, 0.5), 0 0 0 1px rgba(6, 16, 24, 0.04)",
        brand: "0 14px 40px -18px rgba(6, 16, 24, 0.55)",
        lift: "0 18px 50px -28px rgba(6, 16, 24, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(3%, -4%) scale(1.06)" },
        },
        "sheen": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pulse-dot": "pulse-dot 1.2s ease-in-out infinite",
        drift: "drift 20s ease-in-out infinite",
        sheen: "sheen 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

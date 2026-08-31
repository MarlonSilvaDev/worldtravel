import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-base": "#0B0E11",
        "bg-elevated": "#151A1F",
        "text-primary": "#F5F3EF",
        "text-muted": "#9CA3AF",
        accent: {
          DEFAULT: "#E0A458",
          hover: "#F0B96E",
        },
        success: "#4ADE80",
        border: "rgba(245, 243, 239, 0.12)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Fraunces", "serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
      },
      spacing: {
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "8": "32px",
        "10": "40px",
        "12": "48px",
        "16": "64px",
        "20": "80px",
        "24": "96px",
        "32": "128px",
      },
      borderWidth: {
        hairline: "1px",
        thin: "1.5px",
        thick: "2px",
      },
      borderRadius: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "20px",
        xl: "32px",
        full: "9999px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0, 0, 0, 0.24)",
        md: "0 4px 12px rgba(0, 0, 0, 0.32)",
        lg: "0 12px 32px rgba(0, 0, 0, 0.4)",
        "glow-accent": "0 0 24px rgba(224, 164, 88, 0.35)",
      },
      transitionTimingFunction: {
        default: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "300ms",
        slow: "500ms",
      },
    },
  },
  plugins: [],
};

export default config;

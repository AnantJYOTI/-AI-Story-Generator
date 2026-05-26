import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ['"DM Sans"', "sans-serif"],
      },
      colors: {
        base: "var(--bg-base)",
        surface: "var(--bg-surface)",
        card: "var(--bg-card)",
        border: "var(--border)",
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        accent: "var(--accent)",
        "accent-warm": "var(--accent-warm)",
        success: "var(--success)",
        danger: "var(--danger)",
      },
      boxShadow: {
        glow: "0 0 30px rgba(192, 132, 252, 0.3)",
        "glow-warm": "0 0 30px rgba(245, 158, 11, 0.3)",
      },
    },
  },
  plugins: [],
} satisfies Config;

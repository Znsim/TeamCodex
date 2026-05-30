import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0b1c30",
          indigo: "#3525cd",
          indigo2: "#4f46e5",
          red: "#ff4d4d",
          red2: "#fd5555",
          green: "#c3f400",
          blue: "#3b82f6",
          yellow: "#fbbf24",
          mint: "#10b981"
        },
        surface: {
          base: "#f8f9ff",
          low: "#eff4ff",
          mid: "#e5eeff",
          high: "#dce9ff",
          white: "#ffffff",
          dark: "#13131f"
        },
        line: "#c7c4d8",
        muted: "#464555"
      },
      fontFamily: {
        display: ["var(--font-space, Space Grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-inter, Inter)", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        ambient: "0 4px 24px rgba(79, 70, 229, 0.08)",
        lift: "0 20px 40px rgba(79, 70, 229, 0.14)",
        redglow: "0 18px 42px rgba(255, 77, 77, 0.22)"
      },
      borderRadius: {
        panel: "16px"
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";
import animatePlugin from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        base: {
          background: "#ffffff",
          foreground: "#1f2933",
          muted: "#f7f7f8"
        },
        accent: {
          DEFAULT: "#f7dfe9",
          foreground: "#6c3b54",
          subtle: "#fdf5f9"
        },
        border: "#e5e5e5",
        ink: "#4b5563"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      spacing: {
        section: "3.5rem",
        block: "2rem"
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem"
      }
    }
  },
  plugins: [animatePlugin]
};

export default config;

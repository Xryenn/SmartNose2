import type { Config } from "tailwindcss";

const config: Config = {
  // Scan semua file di folder proyek untuk class yang digunakan
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./i18n/**/*.{js,ts}",
  ],
  // Mode dark otomatis berdasarkan class 'dark' di elemen <html>
  darkMode: "class",
  theme: {
    extend: {
      // Tambah warna kustom untuk konsistensi
      colors: {
        gray: {
          950: "#030712",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      // Animasi kustom untuk elemen UI
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      // Backdrop blur kustom
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;

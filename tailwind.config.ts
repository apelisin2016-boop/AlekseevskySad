import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // «Оранжерея» — тёмная тема (маппинг на CSS-переменные)
        night: {
          950: "var(--night-950)",
          900: "var(--night-900)",
          800: "var(--night-800)",
          700: "var(--night-700)",
        },
        jade: {
          DEFAULT: "var(--jade)",
          2: "var(--jade-2)",
          ink: "var(--jade-ink)",
        },
        ink: "var(--text)",
        mut: "var(--mut)",
        dim: "var(--dim)",
        hair: "var(--hair)",
        warn: "var(--warn)",
        // Глубокий хвойный зелёный — основной
        pine: {
          50: "#f2f7f3",
          100: "#e0ede2",
          200: "#c2dbc8",
          300: "#97c0a3",
          400: "#699f7a",
          500: "#48825c",
          600: "#356847",
          700: "#2b533a",
          800: "#244330",
          900: "#1e3828",
          950: "#101f16",
        },
        // Тёплый кремовый фон
        cream: {
          50: "#fdfbf6",
          100: "#faf6ec",
          200: "#f4ecda",
          300: "#eadcbc",
          400: "#ddc697",
        },
        // Древесно-коричневый
        bark: {
          400: "#a98263",
          500: "#8f684b",
          600: "#75533c",
          700: "#5d4231",
          800: "#4a352a",
        },
        // Мягкий золотистый акцент
        gold: {
          300: "#e5c884",
          400: "#d8b25e",
          500: "#c49a3f",
          600: "#a67e2e",
        },
      },
      fontFamily: {
        // Оранжерея: Inter Tight (интерфейс) + Spectral (латынь)
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        content: "var(--content-max)",
      },
      boxShadow: {
        soft: "0 2px 12px -2px rgb(30 56 40 / 0.08), 0 4px 24px -4px rgb(30 56 40 / 0.06)",
        card: "0 1px 3px rgb(30 56 40 / 0.06), 0 8px 24px -8px rgb(30 56 40 / 0.12)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;

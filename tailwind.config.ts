import type { Config } from "tailwindcss";

// Токены дизайн-системы «Оранжерея» продублированы сюда из globals.css,
// чтобы работали утилиты (bg-night-800, text-mut, border-hair и т.д.).
// Источник правды по значениям — CSS-переменные в globals.css.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Уровни фона (имена сохранены от тёмной темы — см. globals.css):
        // 950 самый насыщенный, 700 самый светлый.
        night: {
          950: "#e7ebe1",
          900: "#f1f3ee",
          800: "#f8faf6",
          700: "#fcfdfb",
        },
        // Акцент — нефрит. На светлом фоне он глубокий.
        jade: {
          DEFAULT: "#47694f",
          hi: "#35543d",
          ink: "#f6f8f4",
        },
        // Текст
        fg: "#232b21",
        mut: "#626b5d",
        dim: "#858d7e",
        // «Под заказ» — тёмное золото
        warn: "#7d5f26",
        // Разделители и стеклянные поверхности
        hair: "rgba(38,44,36,.16)",
        "hair-soft": "rgba(38,44,36,.09)",
        "surface-1": "rgba(255,255,255,.60)",
        "surface-2": "rgba(255,255,255,.88)",

        // ── Легаси-палитра: используется только админкой (.admin-light) ──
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
        cream: {
          50: "#fdfbf6",
          100: "#faf6ec",
          200: "#f4ecda",
          300: "#eadcbc",
          400: "#ddc697",
        },
        bark: {
          400: "#a98263",
          500: "#8f684b",
          600: "#75533c",
          700: "#5d4231",
          800: "#4a352a",
        },
        gold: {
          300: "#e5c884",
          400: "#d8b25e",
          500: "#c49a3f",
          600: "#a67e2e",
        },
      },
      fontFamily: {
        // Весь интерфейс
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // ТОЛЬКО латинские названия сортов
        serif: ["var(--font-lat)", "Georgia", "serif"],
      },
      fontSize: {
        hero: ["clamp(40px, 6.4vw, 92px)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        h1: ["clamp(32px, 4.6vw, 58px)", { lineHeight: "1.04", letterSpacing: "-0.035em" }],
        h2: ["clamp(22px, 2.8vw, 32px)", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        h3: ["clamp(20px, 2.4vw, 26px)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        lead: "16.5px",
        price: ["clamp(24px, 3vw, 32px)", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
      },
      maxWidth: {
        content: "1280px",
      },
      transitionTimingFunction: {
        // Одна кривая на весь сайт
        expo: "cubic-bezier(.16, 1, .3, 1)",
      },
      screens: {
        // Брейкпоинты из ТЗ
        wide: "1080px",
        show: "1000px",
      },
      backdropBlur: {
        head: "18px",
      },
    },
  },
  plugins: [],
};

export default config;

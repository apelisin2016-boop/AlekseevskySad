import type { Config } from "tailwindcss";

// Токены дизайн-системы «Оранжерея» (обновление 2026: тёплая северная палитра).
// Значения продублированы сюда из globals.css, чтобы работали утилиты
// (bg-night-800, text-mut, border-hair и т.д.).
// Источник правды по значениям — CSS-переменные в globals.css.
//
// Имена токенов сохранены прежними намеренно: компоненты не трогаем,
// меняется только значение. `jade` теперь — песочный акцент #C9A86A.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Фоны — глубокий хвойно-графитовый, три уровня глубины
        night: {
          950: "#0A0E0B",
          900: "#0D120F",
          800: "#1A221D",
          700: "#232D26",
        },
        // Акцент — песочный. Единственный цветной.
        jade: {
          DEFAULT: "#C9A86A",
          hi: "#DCC79A",
          ink: "#0D120F",
        },
        // Текст — тёплый бумажный и шалфей
        fg: "#E9E5DA",
        mut: "#9AA69B",
        dim: "#6B7568",
        // «Под заказ» — мягкое золото
        warn: "#D9B47A",
        // Разделители и стеклянные поверхности
        hair: "rgba(255,255,255,.10)",
        "hair-soft": "rgba(255,255,255,.06)",
        "surface-1": "rgba(255,255,255,.042)",
        "surface-2": "rgba(255,255,255,.065)",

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
        // Весь интерфейс — Manrope
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Заголовки и латинские названия сортов — Cormorant
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      fontSize: {
        hero: ["clamp(40px, 6.4vw, 88px)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        h1: ["clamp(32px, 4.6vw, 56px)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
        h2: ["clamp(24px, 2.8vw, 34px)", { lineHeight: "1.12", letterSpacing: "-0.005em" }],
        h3: ["clamp(20px, 2.4vw, 26px)", { lineHeight: "1.18", letterSpacing: "0" }],
        lead: "16.5px",
        price: ["clamp(24px, 3vw, 32px)", { lineHeight: "1.1", letterSpacing: "0" }],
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

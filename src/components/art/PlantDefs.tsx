// Общие SVG-определения фирменных плейсхолдеров (§7): силуэт пихты на
// радиальном градиенте в цветах системы. Инжектится один раз в layout,
// остальные компоненты рендерят <use href="#..."> .
export function PlantDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="oz-bd" cx="50%" cy="36%" r="74%">
          <stop offset="0" stopColor="#1A2620" />
          <stop offset=".62" stopColor="#0D1310" />
          <stop offset="1" stopColor="#070A09" />
        </radialGradient>
        <linearGradient id="oz-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7FA48D" />
          <stop offset="1" stopColor="#2C463A" />
        </linearGradient>
        <path id="oz-w" d="M0 0C42-9 98-1 138 25 94 32 44 24 0 19Z" />

        <g id="oz-fir">
          <ellipse cx="400" cy="884" rx="180" ry="26" fill="#000" opacity=".5" />
          <path d="M316 766h168l-20 112a13 13 0 0 1-13 11h-102a13 13 0 0 1-13-11Z" fill="#171D19" />
          <rect x="306" y="750" width="188" height="24" rx="7" fill="#202722" />
          <g fill="#22362B">
            <g transform="translate(400,742) scale(1.14)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(400,676) scale(1.02) rotate(-1)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(400,614) scale(.9)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(400,556) scale(.78) rotate(1)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(400,502) scale(.66)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(400,452) scale(.54)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(400,406) scale(.42)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(400,364) scale(.3)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <path d="M400 296c9 22 13 42 13 62h-26c0-20 4-40 13-62Z" />
          </g>
          <g fill="url(#oz-rim)" opacity=".38">
            <g transform="translate(374,700) scale(.7)"><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(374,566) scale(.5)"><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(374,452) scale(.32)"><use href="#oz-w" transform="scale(-1,1)" /></g>
          </g>
        </g>

        <g id="oz-shot">
          <rect width="800" height="1000" fill="url(#oz-bd)" />
          <use href="#oz-fir" />
        </g>

        {/* Силуэт пихты для блока «размер во времени» (низ по y=0) */}
        <g id="oz-silFir">
          <g fill="#3B5847" transform="translate(0,-1)">
            <g transform="scale(0.0072)">
              <g transform="translate(0,0)">
                <g transform="translate(0,-10) scale(1.1)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
                <g transform="translate(0,-70) scale(.92)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
                <g transform="translate(0,-128) scale(.74)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
                <g transform="translate(0,-180) scale(.56)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
                <g transform="translate(0,-226) scale(.36)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
                <path d="M0-300c9 22 13 42 13 62h-26c0-20 4-40 13-62Z" />
              </g>
            </g>
          </g>
        </g>

        <g id="oz-man" fill="#8D9994">
          <circle cx="0" cy="-160" r="10" />
          <path d="M-9 -148h18a5 5 0 0 1 5 5v44a4 4 0 0 1-4 4h-2v95a5 5 0 0 1-9 0v-58h-1v58a5 5 0 0 1-9 0v-95h-2a4 4 0 0 1-4-4v-44a5 5 0 0 1 5-5Z" />
          <rect x="-22" y="-145" width="5.5" height="50" rx="2.7" />
          <rect x="16.5" y="-145" width="5.5" height="50" rx="2.7" />
        </g>

        {/* Гряда леса для параллакса в hero */}
        <g id="oz-ridge">
          <g fill="#0E1611">
            <g transform="translate(120,300) scale(1.9)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(120,240) scale(1.5)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(120,190) scale(1.1)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(420,320) scale(2.5)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(420,246) scale(2)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(420,180) scale(1.4)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(760,308) scale(2.1)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(760,244) scale(1.6)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(1080,322) scale(2.6)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
            <g transform="translate(1080,248) scale(2)"><use href="#oz-w" /><use href="#oz-w" transform="scale(-1,1)" /></g>
          </g>
        </g>
      </defs>
    </svg>
  );
}

// 4:5 плейсхолдер-«кадр» растения (пока нет фото). role=img + aria-label.
export function PlantShot({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <use href="#oz-shot" />
    </svg>
  );
}

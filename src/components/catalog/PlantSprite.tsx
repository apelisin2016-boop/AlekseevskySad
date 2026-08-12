// Спрайт SVG-плейсхолдера (ТЗ §7): силуэт пихты на радиальном градиенте
// в цветах системы. Нужен, чтобы верстать каталог, не дожидаясь фотосессии,
// и чтобы карточка без фото не зияла пустым прямоугольником на тёмном фоне.
//
// Определения лежат в документе один раз (подключено в layout), карточки
// ссылаются на них через <use href="#shot"> — иначе один и тот же id
// градиента дублировался бы полсотни раз.
export function PlantSprite() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <radialGradient id="bd" cx="50%" cy="36%" r="74%">
          <stop offset="0" stopColor="#FBFCFA" />
          <stop offset=".62" stopColor="#EDF1E8" />
          <stop offset="1" stopColor="#E4E9DE" />
        </radialGradient>
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#BACCBE" />
          <stop offset="1" stopColor="#7E9784" />
        </linearGradient>
        <path id="w" d="M0 0C42-9 98-1 138 25 94 32 44 24 0 19Z" />
        <g id="fir">
          <ellipse cx="400" cy="884" rx="180" ry="26" fill="#8A9784" opacity=".22" />
          <path
            d="M316 766h168l-20 112a13 13 0 0 1-13 11h-102a13 13 0 0 1-13-11Z"
            fill="#C2B3A0"
          />
          <rect x="306" y="750" width="188" height="24" rx="7" fill="#B3A28D" />
          <g fill="#93A897">
            <g transform="translate(400,742) scale(1.14)">
              <use href="#w" />
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(400,676) scale(1.02) rotate(-1)">
              <use href="#w" />
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(400,614) scale(.9)">
              <use href="#w" />
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(400,556) scale(.78) rotate(1)">
              <use href="#w" />
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(400,502) scale(.66)">
              <use href="#w" />
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(400,452) scale(.54)">
              <use href="#w" />
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(400,406) scale(.42)">
              <use href="#w" />
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(400,364) scale(.3)">
              <use href="#w" />
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <path d="M400 296c9 22 13 42 13 62h-26c0-20 4-40 13-62Z" />
          </g>
          <g fill="url(#rim)" opacity=".38">
            <g transform="translate(374,700) scale(.7)">
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(374,566) scale(.5)">
              <use href="#w" transform="scale(-1,1)" />
            </g>
            <g transform="translate(374,452) scale(.32)">
              <use href="#w" transform="scale(-1,1)" />
            </g>
          </g>
        </g>
        <g id="shot">
          <rect width="800" height="1000" fill="url(#bd)" />
          <use href="#fir" />
        </g>
      </defs>
    </svg>
  );
}

// «Размер во времени» (§5, §8): силуэт растения относительно фигуры 172 см.
// Все фигуры нормируются к самой высокой в наборе — сравнение остаётся честным
// и для карликов, и для крупномеров.

const MAN_CM = 172;
const FIG_MAX_PX = 150;

function ManFigure({ px }: { px: number }) {
  return (
    <svg viewBox="-30 -175 60 187" preserveAspectRatio="xMidYMax meet" style={{ height: px }} aria-hidden="true">
      <use href="#oz-man" />
    </svg>
  );
}

function FirFigure({ px }: { px: number }) {
  return (
    <svg viewBox="-70 -132 140 134" preserveAspectRatio="xMidYMax meet" style={{ height: px }} aria-hidden="true">
      <g transform="scale(60)">
        <use href="#oz-silFir" />
      </g>
    </svg>
  );
}

export function GrowthScale({
  heightNow,
  height10y,
  height20y,
}: {
  heightNow: number;
  height10y: number;
  height20y: number;
}) {
  const cols = [
    { label: "Для масштаба", cm: MAN_CM, man: true },
    { label: "Сейчас", cm: heightNow, man: false },
    { label: "Через 10 лет", cm: height10y, man: false },
    { label: "Через 20 лет", cm: height20y, man: false },
  ];
  const maxCm = Math.max(...cols.map((c) => c.cm));

  return (
    <div className="oz-growth">
      {cols.map((c) => {
        const px = Math.max(14, (c.cm / maxCm) * FIG_MAX_PX);
        return (
          <div className={`oz-gr ${c.man ? "oz-gr--man" : ""}`} key={c.label}>
            <div className="oz-gr-fig">
              {c.man ? <ManFigure px={px} /> : <FirFigure px={px} />}
            </div>
            <div className="oz-gr-y">{c.label}</div>
            <div className="oz-gr-v num">{c.cm} см</div>
          </div>
        );
      })}
    </div>
  );
}

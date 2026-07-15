import { LatinName } from "@/components/ui/LatinName";
import type { ProductListItem } from "@/lib/catalog";

// Паспорт растения в две колонки (§5)
export function SpecPassport({ product }: { product: ProductListItem }) {
  const container = product.variants[0]?.label ?? "—";
  const left: [string, React.ReactNode][] = [
    ["Латинское название", <LatinName key="l">{product.nameLat}</LatinName>],
    ["Форма кроны", product.crownForm || "—"],
    ["Годовой прирост", <span key="g" className="num">{product.growthPerYear || "—"}</span>],
    ["Размер через 10 лет", <span key="s" className="num">{product.size10y || "—"}</span>],
  ];
  const right: [string, React.ReactNode][] = [
    ["Зона зимостойкости", <span key="z" className="num">{product.hardinessZone}</span>],
    ["Освещение", product.light || "—"],
    ["Почва", product.soil || "—"],
    ["Контейнер", container],
  ];

  return (
    <div className="oz-pass">
      <div>
        {left.map(([k, v]) => (
          <div className="oz-pr-row" key={k}>
            <span>{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <div>
        {right.map(([k, v]) => (
          <div className="oz-pr-row" key={k}>
            <span>{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

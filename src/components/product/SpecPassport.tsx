import { LatinName } from "@/components/ui/LatinName";
import type { CatalogItem } from "@/lib/catalog-filters";

// Паспорт растения в две колонки (ТЗ §5).
// Строки без данных не показываем: пустой прочерк в паспорте выглядит как
// недоделка и обесценивает соседние честные строки.
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-b border-hair-soft py-[13px] text-sm">
      <span className="text-mut">{label}</span>
      <span className="num text-right">{children}</span>
    </div>
  );
}

export function SpecPassport({ product }: { product: CatalogItem }) {
  const container = product.variants[0]?.label;

  const left = [
    product.nameLat && {
      label: "Латинское название",
      node: <LatinName>{product.nameLat}</LatinName>,
    },
    product.crownForm && { label: "Форма кроны", node: product.crownForm },
    product.growthPerYear && { label: "Годовой прирост", node: product.growthPerYear },
    product.size10y && { label: "Размер через 10 лет", node: product.size10y },
  ].filter(Boolean) as { label: string; node: React.ReactNode }[];

  const right = [
    product.hardinessZone && { label: "Зона зимостойкости", node: product.hardinessZone },
    product.light && { label: "Освещение", node: product.light },
    product.soil && { label: "Почва", node: product.soil },
    container && { label: "Контейнер", node: container },
  ].filter(Boolean) as { label: string; node: React.ReactNode }[];

  if (!left.length && !right.length) return null;

  return (
    <div className="grid gap-x-14 wide:grid-cols-2">
      <div>
        {left.map((r) => (
          <Row key={r.label} label={r.label}>
            {r.node}
          </Row>
        ))}
      </div>
      <div>
        {right.map((r) => (
          <Row key={r.label} label={r.label}>
            {r.node}
          </Row>
        ))}
      </div>
    </div>
  );
}

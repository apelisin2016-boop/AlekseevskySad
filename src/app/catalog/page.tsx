import type { Metadata } from "next";
import { ActiveChips } from "@/components/catalog/ActiveChips";
import { EmptyState } from "@/components/catalog/EmptyState";
import { FilterRail } from "@/components/catalog/FilterRail";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { getCatalogProducts } from "@/lib/catalog";
import {
  applyQuery,
  availableGroups,
  countFor,
  parseCatalogQuery,
  toCatalogItem,
} from "@/lib/catalog-filters";
import { plural } from "@/lib/format";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Каталог растений",
  description:
    "Хвойные и лиственные сорта питомника «Алексеевский сад»: ели, пихты, сосны, лиственницы, туи и клёны. Зимостойкость 3–4 по факту зимовки в Вологодской области.",
  alternates: { canonical: "/catalog" },
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const query = parseCatalogQuery(sp);

  const all = (await getCatalogProducts({})).map(toCatalogItem);
  const groups = availableGroups(all);
  const items = applyQuery(all, query);

  // Счётчики считаем один раз на сервере и отдаём плоской картой — клиенту
  // незачем таскать весь каталог ради чисел рядом с чекбоксами.
  const counts: Record<string, number> = {};
  for (const group of groups) {
    for (const value of group.options) {
      counts[`${group.key}:${value}`] = countFor(all, query, group.key, value);
    }
  }
  return (
    <>
      <section className="container-page pb-[34px] pt-16">
        <Reveal>
          <Label>Коллекция · зона 3–4 · {SITE_CONFIG.region}</Label>
          <h1 className="h1 mb-3.5 mt-[18px]">Каталог растений</h1>
          <p className="max-w-[48ch] text-base text-mut">
            {all.length} {plural(all.length, "сорт", "сорта", "сортов")}, выращенных на нашей
            площадке: хвойные, штамбовые формы и клёны. Зону зимостойкости указываем по факту
            зимовки у нас, а не по каталогу поставщика.
          </p>
        </Reveal>
      </section>

      <section className="container-page grid items-start gap-14 pb-[110px] show:grid-cols-[240px_1fr]">
        <FilterRail groups={groups} query={query} counts={counts} />

        <div>
          <div className="mb-[26px] flex flex-wrap items-center justify-between gap-5 border-b border-hair-soft pb-[22px]">
            <ActiveChips query={query} />
            <span className="whitespace-nowrap text-[13px] text-mut">
              Найдено <b className="num font-normal text-fg">{items.length}</b>{" "}
              {plural(items.length, "сорт", "сорта", "сортов")} из {all.length}
            </span>
          </div>

          {items.length ? (
            <div className="grid gap-[22px] sm:grid-cols-2 show:grid-cols-3">
              {items.map((product, i) => (
                <Reveal key={product.id} index={i}>
                  <ProductCard product={product} priority={i < 3} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      </section>
    </>
  );
}

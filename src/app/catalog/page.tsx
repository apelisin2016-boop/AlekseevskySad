import type { Metadata } from "next";
import { Suspense } from "react";
import { ActiveChips } from "@/components/catalog/ActiveChips";
import { FilterRail } from "@/components/catalog/FilterRail";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  getCatalogProducts,
  getFilterFacets,
  getTotalCount,
  type CatalogFilter,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Каталог хвойных",
  description:
    "Сорок шесть сортов елей, пихт, сосен, можжевельников, туй и лиственниц из питомника под Череповцом. Все зимуют в зоне 3–4 без укрытия.",
  alternates: { canonical: "/catalog" },
};

export const dynamic = "force-dynamic";

type SearchParams = { [key: string]: string | string[] | undefined };

function arr(v: string | string[] | undefined): string[] {
  if (Array.isArray(v)) return v;
  if (typeof v === "string" && v) return [v];
  return [];
}

function plural(n: number) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "сорт";
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return "сорта";
  return "сортов";
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const filter: CatalogFilter = {
    kinds: arr(sp.kind),
    forms: arr(sp.form),
    sizes: arr(sp.size),
    stock: arr(sp.stock).includes("1"),
    sort: (typeof sp.sort === "string" ? sp.sort : undefined) as CatalogFilter["sort"],
  };

  const [items, facets, total] = await Promise.all([
    getCatalogProducts(filter),
    getFilterFacets(),
    getTotalCount(),
  ]);

  return (
    <>
      <section className="oz-ph">
        <div className="o-wrap">
          <Reveal>
            <span className="lab">Коллекция · сезон 2026 · зона 3–4</span>
            <h1 className="oz-ph-h1">Каталог хвойных</h1>
            <p className="oz-ph-p">
              {total} {plural(total)}, выращенных на площадке под Череповцом. Все
              зимуют без укрытия — зону 3–4 мы указываем по факту, а не по каталогу
              поставщика.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="oz-cat">
        <div className="o-wrap oz-cat-grid">
          <Suspense>
            <FilterRail facets={facets} />
          </Suspense>

          <div>
            <div className="oz-bar">
              <Suspense>
                <ActiveChips />
              </Suspense>
              <span className="oz-found">
                Найдено <b>{items.length}</b> {plural(items.length)} из {total}
              </span>
            </div>

            {items.length > 0 ? (
              <div className="oz-grid">
                {items.map((product, i) => (
                  <Reveal key={product.id} delayIndex={i}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="oz-empty">
                <h3>Под такой набор у нас ничего нет</h3>
                <p>
                  Это честный ответ, а не поломка фильтра. Напишите нам — подберём
                  замену вручную под ваши условия.
                </p>
                <ButtonLink href="/contacts" variant="jade">
                  Написать нам
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { toggleParam } from "@/components/catalog/catalogUrl";

type Facet = { value: string; count: number };
type Facets = {
  kinds: Facet[];
  forms: Facet[];
  sizes: Facet[];
  stockCount: number;
};

export function FilterRail({ facets }: { facets: Facets }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const toggle = useCallback(
    (key: string, value: string) => {
      const qs = toggleParam(params, key, value);
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [params, pathname, router]
  );

  const selected = (key: string) => new Set(params.getAll(key));

  const groups: { key: string; title: string; options: Facet[] }[] = [
    { key: "kind", title: "Вид", options: facets.kinds },
    { key: "form", title: "Форма кроны", options: facets.forms },
    { key: "size", title: "Размер через 10 лет", options: facets.sizes },
  ];

  return (
    <aside className="oz-rail" aria-label="Фильтры каталога">
      {groups.map((g) => {
        const sel = selected(g.key);
        return (
          <div className="oz-fg" key={g.key}>
            <h3>{g.title}</h3>
            {g.options.map((o) => (
              <label className="oz-fo" key={o.value}>
                <input
                  type="checkbox"
                  checked={sel.has(o.value)}
                  onChange={() => toggle(g.key, o.value)}
                />
                <span className="oz-box" aria-hidden="true">
                  <svg viewBox="0 0 12 12"><path d="M2 6.4 4.6 9 10 3" /></svg>
                </span>
                {o.value}
                <span className="oz-fn num">{o.count}</span>
              </label>
            ))}
          </div>
        );
      })}
      <div className="oz-fg">
        <h3>Наличие</h3>
        <label className="oz-fo">
          <input
            type="checkbox"
            checked={selected("stock").has("1")}
            onChange={() => toggle("stock", "1")}
          />
          <span className="oz-box" aria-hidden="true">
            <svg viewBox="0 0 12 12"><path d="M2 6.4 4.6 9 10 3" /></svg>
          </span>
          Только в наличии
          <span className="oz-fn num">{facets.stockCount}</span>
        </label>
      </div>
    </aside>
  );
}

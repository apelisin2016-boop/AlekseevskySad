"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { SIZE_BUCKETS } from "@/lib/catalog-shared";

type CategoryOption = { slug: string; name: string; count: number };

export function CatalogFilters({ categories }: { categories: CategoryOption[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const [, startTransition] = useTransition();

  const [q, setQ] = useState(params.get("q") ?? "");
  const [priceMin, setPriceMin] = useState(params.get("priceMin") ?? "");
  const [priceMax, setPriceMax] = useState(params.get("priceMax") ?? "");

  // Синхронизируем локальные поля при навигации назад/вперёд
  useEffect(() => {
    setQ(params.get("q") ?? "");
    setPriceMin(params.get("priceMin") ?? "");
    setPriceMax(params.get("priceMax") ?? "");
  }, [params]);

  function apply(updates: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
    }
    next.delete("page"); // при смене фильтров возвращаемся на первую страницу
    startTransition(() => {
      router.push(`/catalog${next.size ? `?${next}` : ""}`, { scroll: false });
    });
  }

  const activeCategory = params.get("category");
  const activeSize = params.get("size");
  const inStock = params.get("inStock") === "1";
  const sort = params.get("sort") ?? "popular";
  const hasFilters =
    !!activeCategory || !!activeSize || inStock || !!params.get("q") ||
    !!params.get("priceMin") || !!params.get("priceMax");

  return (
    <div className="space-y-4">
      {/* Поиск */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          apply({ q });
        }}
        role="search"
        className="flex gap-2"
      >
        <label htmlFor="catalog-search" className="sr-only">
          Поиск по каталогу
        </label>
        <input
          id="catalog-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Название или сорт…"
          className="input"
        />
        <button type="submit" className="btn-primary shrink-0 px-4" aria-label="Найти">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
        </button>
      </form>

      {/* Категории */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Категории">
        <button
          type="button"
          onClick={() => apply({ category: null })}
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
            !activeCategory
              ? "bg-pine-700 text-cream-50"
              : "bg-white text-pine-800 hover:bg-pine-50"
          }`}
        >
          Все
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => apply({ category: activeCategory === c.slug ? null : c.slug })}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              activeCategory === c.slug
                ? "bg-pine-700 text-cream-50"
                : "bg-white text-pine-800 hover:bg-pine-50"
            }`}
          >
            {c.name}
            <span className="ml-1.5 text-xs opacity-60">{c.count}</span>
          </button>
        ))}
        {/* Быстрый переход к премиум-эшелону (было пунктом в шапке — перенесено
            сюда как настоящий фильтр по высоте, см. фикс-ТЗ по шапке). */}
        <button
          type="button"
          onClick={() => apply({ size: activeSize === "xl" ? null : "xl" })}
          className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
            activeSize === "xl"
              ? "border-gold-500 bg-gold-500 text-pine-950"
              : "border-gold-400/60 bg-white text-bark-600 hover:border-gold-500"
          }`}
        >
          👑 Крупномеры и штамбы
        </button>
      </div>

      <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
        {/* Размер */}
        <div>
          <label htmlFor="filter-size" className="label">Высота растения</label>
          <select
            id="filter-size"
            value={activeSize ?? ""}
            onChange={(e) => apply({ size: e.target.value || null })}
            className="input w-auto"
          >
            <option value="">Любая</option>
            {Object.entries(SIZE_BUCKETS).map(([key, b]) => (
              <option key={key} value={key}>{b.label}</option>
            ))}
          </select>
        </div>

        {/* Цена */}
        <div>
          <span className="label">Цена, ₽</span>
          <div className="flex items-center gap-2">
            <label htmlFor="price-min" className="sr-only">Цена от</label>
            <input
              id="price-min"
              type="number"
              min={0}
              inputMode="numeric"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              onBlur={() => apply({ priceMin })}
              placeholder="от"
              className="input w-24"
            />
            <span className="text-pine-400">—</span>
            <label htmlFor="price-max" className="sr-only">Цена до</label>
            <input
              id="price-max"
              type="number"
              min={0}
              inputMode="numeric"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              onBlur={() => apply({ priceMax })}
              placeholder="до"
              className="input w-24"
            />
          </div>
        </div>

        {/* В наличии */}
        <label className="flex cursor-pointer items-center gap-2 py-2.5 text-sm font-medium text-pine-800">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => apply({ inStock: e.target.checked ? "1" : null })}
            className="h-4 w-4 rounded border-pine-300 accent-pine-700"
          />
          Только в наличии
        </label>

        {/* Сортировка */}
        <div className="ml-auto">
          <label htmlFor="filter-sort" className="label">Сортировка</label>
          <select
            id="filter-sort"
            value={sort}
            onChange={(e) => apply({ sort: e.target.value === "popular" ? null : e.target.value })}
            className="input w-auto"
          >
            <option value="popular">Сначала популярные</option>
            <option value="price_asc">Сначала дешевле</option>
            <option value="price_desc">Сначала дороже</option>
            <option value="new">Сначала новинки</option>
          </select>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={() =>
              apply({ category: null, size: null, inStock: null, q: null, priceMin: null, priceMax: null, sort: null })
            }
            className="py-2.5 text-sm font-medium text-bark-500 underline underline-offset-2 hover:text-bark-700"
          >
            Сбросить фильтры
          </button>
        )}
      </div>
    </div>
  );
}

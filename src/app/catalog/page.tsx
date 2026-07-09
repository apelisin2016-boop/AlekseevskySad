import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CatalogFilters } from "@/components/catalog/CatalogFilters";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  getCatalogProducts,
  getCategories,
  type CatalogFilter,
  type SizeBucket,
} from "@/lib/catalog";
import { plural } from "@/lib/format";

export const metadata: Metadata = {
  title: "Каталог хвойных растений",
  description:
    "Ели, сосны, можжевельники, туи, пихты и лиственницы из питомника в Череповце. Актуальное наличие, размеры и цены.",
  alternates: { canonical: "/catalog" },
};

// Каталог зависит от остатков — рендерим на каждый запрос
export const dynamic = "force-dynamic";

const PER_PAGE = 12;

type SearchParams = { [key: string]: string | string[] | undefined };

function str(v: string | string[] | undefined): string | undefined {
  return typeof v === "string" && v !== "" ? v : undefined;
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const filter: CatalogFilter = {
    category: str(sp.category),
    q: str(sp.q),
    inStock: sp.inStock === "1",
    priceMin: str(sp.priceMin) ? Number(str(sp.priceMin)) : undefined,
    priceMax: str(sp.priceMax) ? Number(str(sp.priceMax)) : undefined,
    size: str(sp.size) as SizeBucket | undefined,
    sort: str(sp.sort) as CatalogFilter["sort"],
  };

  const [categories, items] = await Promise.all([
    getCategories(),
    getCatalogProducts(filter),
  ]);

  const page = Math.max(1, Number(str(sp.page) ?? "1") || 1);
  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const pageItems = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const activeCategory = categories.find((c) => c.slug === filter.category);

  function pageHref(p: number) {
    const next = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) {
      if (typeof v === "string" && v) next.set(k, v);
    }
    if (p > 1) next.set("page", String(p));
    else next.delete("page");
    return `/catalog${next.size ? `?${next}` : ""}`;
  }

  return (
    <div className="container-page py-8 pb-40 sm:py-12 sm:pb-16">
      <nav aria-label="Хлебные крошки" className="mb-4 text-sm text-pine-500">
        <Link href="/" className="hover:text-pine-800">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-pine-800">Каталог</span>
      </nav>

      <h1 className="font-serif text-3xl font-bold text-pine-900 sm:text-4xl">
        {activeCategory ? activeCategory.name : "Каталог хвойных"}
      </h1>
      {activeCategory?.description && (
        <p className="mt-2 max-w-2xl text-pine-700">{activeCategory.description}</p>
      )}

      <div className="mt-6">
        <Suspense>
          <CatalogFilters
            categories={categories.map((c) => ({
              slug: c.slug,
              name: c.name,
              count: c._count.products,
            }))}
          />
        </Suspense>
      </div>

      <p className="mt-6 text-sm text-pine-500" role="status">
        {items.length > 0
          ? `${items.length} ${plural(items.length, "растение", "растения", "растений")}`
          : "Ничего не найдено — попробуйте изменить фильтры"}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {pageItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Страницы каталога" className="mt-10 flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={pageHref(p)}
              aria-current={p === page ? "page" : undefined}
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold transition-colors ${
                p === page
                  ? "bg-pine-700 text-cream-50"
                  : "bg-white text-pine-800 hover:bg-pine-50"
              }`}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}

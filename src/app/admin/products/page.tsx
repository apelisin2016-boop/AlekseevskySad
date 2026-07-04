import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { adjustStock } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = await prisma.product.findMany({
    where: q ? { nameRu: { contains: q } } : undefined,
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      variants: { orderBy: { price: "asc" } },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-serif text-2xl font-bold text-pine-900">Товары</h1>
        <Link href="/admin/products/new" className="btn-primary px-4 py-2 text-sm">
          + Добавить
        </Link>
      </div>

      <form className="mt-4" role="search">
        <label htmlFor="admin-product-search" className="sr-only">Поиск товара</label>
        <input
          id="admin-product-search"
          type="search"
          name="q"
          defaultValue={q ?? ""}
          placeholder="Поиск по названию…"
          className="input"
        />
      </form>

      <ul className="mt-4 space-y-3">
        {products.map((p) => (
          <li key={p.id} className="card p-4">
            <div className="flex items-start gap-3">
              <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-cream-200">
                {p.images[0] && (
                  <Image src={p.images[0].url} alt="" fill sizes="64px" className="object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/admin/products/${p.id}`}
                  className="font-semibold leading-snug text-pine-900 hover:text-pine-700"
                >
                  {p.nameRu}
                </Link>
                <p className="mt-0.5 text-xs text-pine-500">
                  {p.category.name}
                  {!p.published && <span className="ml-2 badge bg-red-100 text-red-800">скрыт</span>}
                  {p.featured && <span className="ml-2 badge bg-gold-300/60 text-bark-800">хит</span>}
                </p>
              </div>
            </div>

            {/* Быстрая правка остатков */}
            <ul className="mt-3 divide-y divide-pine-50 border-t border-pine-100">
              {p.variants.map((v) => (
                <li key={v.id} className="flex items-center justify-between gap-2 py-2 text-sm">
                  <span className="min-w-0 flex-1 truncate text-pine-800">
                    {v.label}
                    <span className="ml-1.5 text-xs text-pine-400">{formatPrice(v.price)}</span>
                  </span>
                  <div className="flex items-center gap-1">
                    <form action={adjustStock}>
                      <input type="hidden" name="id" value={v.id} />
                      <input type="hidden" name="delta" value="-1" />
                      <button
                        className="h-8 w-8 rounded-lg bg-cream-200 font-bold text-pine-800 hover:bg-cream-300"
                        aria-label={`Уменьшить остаток «${v.label}»`}
                      >
                        −
                      </button>
                    </form>
                    <span
                      className={`min-w-9 text-center font-bold ${v.stockQty === 0 ? "text-red-600" : "text-pine-900"}`}
                    >
                      {v.stockQty}
                    </span>
                    <form action={adjustStock}>
                      <input type="hidden" name="id" value={v.id} />
                      <input type="hidden" name="delta" value="1" />
                      <button
                        className="h-8 w-8 rounded-lg bg-pine-100 font-bold text-pine-800 hover:bg-pine-200"
                        aria-label={`Увеличить остаток «${v.label}»`}
                      >
                        +
                      </button>
                    </form>
                  </div>
                </li>
              ))}
              {p.variants.length === 0 && (
                <li className="py-2 text-xs text-pine-400">Нет вариантов — добавьте размер и цену</li>
              )}
            </ul>
          </li>
        ))}
      </ul>
      {products.length === 0 && (
        <p className="card mt-4 p-6 text-center text-sm text-pine-500">Ничего не найдено</p>
      )}
    </div>
  );
}

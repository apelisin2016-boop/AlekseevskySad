import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: { category: true; images: true; variants: true };
}>;

export type ProductListItem = ProductWithRelations & {
  priceFrom: number;
  inStock: boolean;
};

export function decorate(p: ProductWithRelations): ProductListItem {
  const prices = p.variants.map((v) => v.price);
  return {
    ...p,
    priceFrom: prices.length ? Math.min(...prices) : 0,
    inStock: p.variants.some((v) => v.stockQty > 0),
  };
}

import { SIZE_BUCKETS, variantHeight, type SizeBucket } from "@/lib/catalog-shared";

export { SIZE_BUCKETS, type SizeBucket };

export type CatalogFilter = {
  category?: string; // slug
  q?: string;
  inStock?: boolean;
  priceMin?: number;
  priceMax?: number;
  size?: SizeBucket;
  sort?: "popular" | "price_asc" | "price_desc" | "new";
};

// Каталог питомника небольшой (десятки–сотни позиций), поэтому фильтры по
// вычисляемым полям (минимальная цена, высота из label) применяем в памяти —
// это проще и работает одинаково на SQLite и PostgreSQL.
export async function getCatalogProducts(filter: CatalogFilter) {
  const products = await prisma.product.findMany({
    where: {
      published: true,
      ...(filter.category ? { category: { slug: filter.category } } : {}),
    },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      variants: { orderBy: { price: "asc" } },
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  let items = products.map(decorate);

  if (filter.q) {
    const q = filter.q.toLowerCase();
    items = items.filter(
      (p) =>
        p.nameRu.toLowerCase().includes(q) ||
        p.nameLat.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }
  if (filter.inStock) items = items.filter((p) => p.inStock);
  if (filter.priceMin != null) items = items.filter((p) => p.priceFrom >= filter.priceMin!);
  if (filter.priceMax != null) items = items.filter((p) => p.priceFrom <= filter.priceMax!);
  if (filter.size) {
    const bucket = SIZE_BUCKETS[filter.size];
    items = items.filter((p) =>
      p.variants.some((v) => {
        const h = variantHeight(v.label);
        return h != null && h >= bucket.min && h <= bucket.max;
      })
    );
  }

  switch (filter.sort) {
    case "price_asc":
      items.sort((a, b) => a.priceFrom - b.priceFrom);
      break;
    case "price_desc":
      items.sort((a, b) => b.priceFrom - a.priceFrom);
      break;
    case "new":
      items.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      break;
    default:
      // popular: featured первыми, потом в наличии
      items.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          Number(b.inStock) - Number(a.inStock)
      );
  }

  return items;
}

export async function getCategories() {
  // Скрываем категории без опубликованных товаров (например, оставшиеся от
  // тестового набора при первой сборке) — чтобы на витрине не было пустых плиток.
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { products: { where: { published: true } } } } },
  });
  return categories.filter((c) => c._count.products > 0);
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      variants: { orderBy: { price: "asc" } },
    },
  });
  if (!product || !product.published) return null;
  return decorate(product);
}

export async function getFeaturedProducts(limit = 4) {
  const products = await prisma.product.findMany({
    where: { published: true, featured: true },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      variants: { orderBy: { price: "asc" } },
    },
    take: limit,
  });
  return products.map(decorate);
}

export async function getPublishedPosts(limit?: number) {
  return prisma.blogPost.findMany({
    where: { draft: false, publishedAt: { not: null } },
    orderBy: { publishedAt: "desc" },
    ...(limit ? { take: limit } : {}),
  });
}

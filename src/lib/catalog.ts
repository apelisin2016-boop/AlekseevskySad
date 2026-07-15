import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: { category: true; images: true; variants: true };
}>;

export type ProductListItem = ProductWithRelations & {
  priceFrom: number;
  available: boolean; // есть ли на складе
};

export function decorate(p: ProductWithRelations): ProductListItem {
  const prices = p.variants.map((v) => v.price);
  return {
    ...p,
    priceFrom: prices.length ? Math.min(...prices) : 0,
    available: p.inStock > 0,
  };
}

const listInclude = {
  category: true,
  images: { orderBy: { sortOrder: "asc" } },
  variants: { orderBy: { price: "asc" } },
} satisfies Prisma.ProductInclude;

// Группы фильтров каталога. Внутри группы — ИЛИ, между группами — И (§11).
export type CatalogFilter = {
  kinds?: string[]; // названия категорий: «Пихты», «Ели» …
  forms?: string[]; // crownForm
  sizes?: string[]; // sizeBucket
  stock?: boolean; // только в наличии
  sort?: "default" | "price_asc" | "price_desc";
};

export async function getCatalogProducts(filter: CatalogFilter) {
  const where: Prisma.ProductWhereInput = { published: true };
  const and: Prisma.ProductWhereInput[] = [];

  if (filter.kinds?.length) and.push({ category: { name: { in: filter.kinds } } });
  if (filter.forms?.length) and.push({ crownForm: { in: filter.forms } });
  if (filter.sizes?.length) and.push({ sizeBucket: { in: filter.sizes } });
  if (filter.stock) and.push({ inStock: { gt: 0 } });
  if (and.length) where.AND = and;

  const products = await prisma.product.findMany({
    where,
    include: listInclude,
    orderBy: [{ featured: "desc" }, { inStock: "desc" }, { nameRu: "asc" }],
  });

  let items = products.map(decorate);
  if (filter.sort === "price_asc") items.sort((a, b) => a.priceFrom - b.priceFrom);
  else if (filter.sort === "price_desc") items.sort((a, b) => b.priceFrom - a.priceFrom);
  return items;
}

// Общее число сортов (для «из 46»)
export function getTotalCount() {
  return prisma.product.count({ where: { published: true } });
}

// Счётчики для фильтров — глобальные по каждому значению (как в макете)
export async function getFilterFacets() {
  const [categories, forms, sizes, stockCount] = await Promise.all([
    prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { products: { where: { published: true } } } } },
    }),
    prisma.product.groupBy({
      by: ["crownForm"],
      where: { published: true, crownForm: { not: "" } },
      _count: true,
    }),
    prisma.product.groupBy({
      by: ["sizeBucket"],
      where: { published: true, sizeBucket: { not: "" } },
      _count: true,
    }),
    prisma.product.count({ where: { published: true, inStock: { gt: 0 } } }),
  ]);

  const FORM_ORDER = [
    "Шаровидная",
    "Коническая",
    "Колонновидная",
    "Стелющаяся",
    "Подушковидная",
    "Плакучая на штамбе",
  ];
  const SIZE_ORDER = ["до 1 м", "1–2 м", "выше 2 м"];

  return {
    kinds: categories
      .filter((c) => c._count.products > 0)
      .map((c) => ({ value: c.name, count: c._count.products })),
    forms: forms
      .map((f) => ({ value: f.crownForm, count: f._count }))
      .sort((a, b) => FORM_ORDER.indexOf(a.value) - FORM_ORDER.indexOf(b.value)),
    sizes: sizes
      .map((s) => ({ value: s.sizeBucket, count: s._count }))
      .sort((a, b) => SIZE_ORDER.indexOf(a.value) - SIZE_ORDER.indexOf(b.value)),
    stockCount,
  };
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

export async function getRelatedProducts(product: ProductListItem, limit = 3) {
  const products = await prisma.product.findMany({
    where: {
      published: true,
      categoryId: product.categoryId,
      id: { not: product.id },
    },
    include: listInclude,
    orderBy: [{ featured: "desc" }, { inStock: "desc" }],
    take: limit,
  });
  return products.map(decorate);
}

export async function getFeaturedProducts(limit = 3) {
  const products = await prisma.product.findMany({
    where: { published: true, featured: true },
    include: listInclude,
    orderBy: { inStock: "desc" },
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

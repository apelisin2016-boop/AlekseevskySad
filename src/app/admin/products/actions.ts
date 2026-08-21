"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { getStorage } from "@/lib/storage";

function revalidateCatalog(productSlug?: string) {
  revalidatePath("/");
  revalidatePath("/catalog");
  if (productSlug) revalidatePath(`/product/${productSlug}`);
  revalidatePath("/admin/products");
}

function productFields(formData: FormData) {
  const nameRu = String(formData.get("nameRu") ?? "").trim();
  if (!nameRu) throw new Error("Укажите название");
  return {
    nameRu,
    nameLat: String(formData.get("nameLat") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    careInfo: String(formData.get("careInfo") ?? "").trim(),
    categoryId: String(formData.get("categoryId") ?? ""),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };
}

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  let slug = slugify(base) || "rastenie";
  for (let i = 0; ; i++) {
    const candidate = i === 0 ? slug : `${slug}-${i + 1}`;
    const existing = await prisma.product.findUnique({ where: { slug: candidate } });
    if (!existing || existing.id === excludeId) return candidate;
  }
}

export async function createProduct(formData: FormData) {
  await requireAdmin();
  const data = productFields(formData);
  const product = await prisma.product.create({
    data: { ...data, slug: await uniqueSlug(data.nameRu) },
  });
  revalidateCatalog(product.slug);
  redirect(`/admin/products/${product.id}?ok=created`);
}

export async function updateProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const data = productFields(formData);
  const requestedSlug = String(formData.get("slug") ?? "").trim();
  const current = await prisma.product.findUniqueOrThrow({ where: { id } });
  const slug = requestedSlug && requestedSlug !== current.slug
    ? await uniqueSlug(requestedSlug, id)
    : current.slug;
  await prisma.product.update({ where: { id }, data: { ...data, slug } });
  revalidateCatalog(current.slug);
  revalidateCatalog(slug);
  // ?ok= — сигнал для ActionToast: показать «Изменения сохранены».
  // Раньше форма просто перезагружалась, и было непонятно, сработало ли.
  redirect(`/admin/products/${id}?ok=saved`);
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const product = await prisma.product.findUniqueOrThrow({
    where: { id },
    include: { images: true },
  });
  const storage = getStorage();
  await prisma.product.delete({ where: { id } });
  // подчищаем файлы после удаления записи
  for (const image of product.images) {
    if (image.url.startsWith("/uploads/")) {
      await storage.delete(image.url.replace("/uploads/", ""));
    }
  }
  revalidateCatalog(product.slug);
  redirect("/admin/products?ok=deleted");
}

// ===== Варианты (размер/цена/остаток) =====

export async function addVariant(formData: FormData) {
  await requireAdmin();
  const productId = String(formData.get("productId"));
  const label = String(formData.get("label") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim();
  const price = Math.max(0, Math.round(Number(formData.get("price") ?? 0)));
  const stockQty = Math.max(0, Math.round(Number(formData.get("stockQty") ?? 0)));
  if (!label || !sku) throw new Error("Укажите размер и артикул");
  const product = await prisma.product.findUniqueOrThrow({ where: { id: productId } });
  await prisma.productVariant.create({ data: { productId, label, sku, price, stockQty } });
  revalidateCatalog(product.slug);
  revalidatePath(`/admin/products/${productId}`);
}

export async function updateVariant(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const label = String(formData.get("label") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim();
  const price = Math.max(0, Math.round(Number(formData.get("price") ?? 0)));
  const stockQty = Math.max(0, Math.round(Number(formData.get("stockQty") ?? 0)));
  const variant = await prisma.productVariant.update({
    where: { id },
    data: { label, sku, price, stockQty },
    include: { product: true },
  });
  revalidateCatalog(variant.product.slug);
  revalidatePath(`/admin/products/${variant.productId}`);
}

export async function deleteVariant(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const variant = await prisma.productVariant.delete({
    where: { id },
    include: { product: true },
  });
  revalidateCatalog(variant.product.slug);
  revalidatePath(`/admin/products/${variant.productId}`);
}

// Быстрая правка остатка с телефона: +1 / −1
export async function adjustStock(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const delta = Number(formData.get("delta") ?? 0);
  const variant = await prisma.productVariant.findUniqueOrThrow({
    where: { id },
    include: { product: true },
  });
  await prisma.productVariant.update({
    where: { id },
    data: { stockQty: Math.max(0, variant.stockQty + delta) },
  });
  revalidateCatalog(variant.product.slug);
  revalidatePath(`/admin/products/${variant.productId}`);
}

// ===== Фотографии =====

export async function uploadImage(formData: FormData) {
  await requireAdmin();
  const productId = String(formData.get("productId"));
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) throw new Error("Выберите файл");
  if (file.size > 10 * 1024 * 1024) throw new Error("Файл больше 10 МБ");

  const product = await prisma.product.findUniqueOrThrow({
    where: { id: productId },
    include: { images: true },
  });
  const saved = await getStorage().save(file, product.slug);
  await prisma.productImage.create({
    data: {
      productId,
      url: saved.url,
      alt: product.nameRu,
      sortOrder: product.images.length,
    },
  });
  revalidateCatalog(product.slug);
  revalidatePath(`/admin/products/${productId}`);
}

export async function deleteImage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const image = await prisma.productImage.delete({
    where: { id },
    include: { product: true },
  });
  if (image.url.startsWith("/uploads/")) {
    await getStorage().delete(image.url.replace("/uploads/", ""));
  }
  revalidateCatalog(image.product.slug);
  revalidatePath(`/admin/products/${image.productId}`);
}

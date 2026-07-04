"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";

function revalidate() {
  revalidatePath("/");
  revalidatePath("/catalog");
  revalidatePath("/admin/categories");
}

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  if (!name) throw new Error("Укажите название категории");
  const description = String(formData.get("description") ?? "").trim();
  const sortOrder = Math.round(Number(formData.get("sortOrder") ?? 0));
  let slug = slugify(name) || "kategorija";
  while (await prisma.category.findUnique({ where: { slug } })) slug = `${slug}-2`;
  await prisma.category.create({ data: { name, slug, description, sortOrder } });
  revalidate();
}

export async function updateCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  if (!name) throw new Error("Укажите название категории");
  await prisma.category.update({
    where: { id },
    data: {
      name,
      description: String(formData.get("description") ?? "").trim(),
      sortOrder: Math.round(Number(formData.get("sortOrder") ?? 0)),
    },
  });
  revalidate();
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const count = await prisma.product.count({ where: { categoryId: id } });
  if (count > 0) {
    throw new Error("Нельзя удалить категорию, в которой есть товары");
  }
  await prisma.category.delete({ where: { id } });
  revalidate();
}

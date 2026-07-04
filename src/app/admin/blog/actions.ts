"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";

function revalidateBlog(slug?: string) {
  revalidatePath("/");
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/blog");
}

function postFields(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Укажите заголовок");
  const draft = formData.get("draft") === "on";
  return {
    title,
    excerpt: String(formData.get("excerpt") ?? "").trim(),
    body: String(formData.get("body") ?? "").trim(),
    cover: String(formData.get("cover") ?? "").trim(),
    draft,
  };
}

async function uniquePostSlug(base: string, excludeId?: string): Promise<string> {
  let slug = slugify(base) || "statja";
  for (let i = 0; ; i++) {
    const candidate = i === 0 ? slug : `${slug}-${i + 1}`;
    const existing = await prisma.blogPost.findUnique({ where: { slug: candidate } });
    if (!existing || existing.id === excludeId) return candidate;
  }
}

export async function createPost(formData: FormData) {
  await requireAdmin();
  const data = postFields(formData);
  const post = await prisma.blogPost.create({
    data: {
      ...data,
      slug: await uniquePostSlug(data.title),
      publishedAt: data.draft ? null : new Date(),
    },
  });
  revalidateBlog(post.slug);
  redirect(`/admin/blog/${post.id}`);
}

export async function updatePost(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const data = postFields(formData);
  const current = await prisma.blogPost.findUniqueOrThrow({ where: { id } });
  const requestedSlug = String(formData.get("slug") ?? "").trim();
  const slug = requestedSlug && requestedSlug !== current.slug
    ? await uniquePostSlug(requestedSlug, id)
    : current.slug;
  await prisma.blogPost.update({
    where: { id },
    data: {
      ...data,
      slug,
      // выставляем дату публикации при первом снятии галочки «черновик»
      publishedAt: data.draft ? current.publishedAt : (current.publishedAt ?? new Date()),
    },
  });
  revalidateBlog(current.slug);
  revalidateBlog(slug);
}

export async function deletePost(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const post = await prisma.blogPost.delete({ where: { id } });
  revalidateBlog(post.slug);
  redirect("/admin/blog");
}

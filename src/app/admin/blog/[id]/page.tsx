import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { deletePost, updatePost } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminEditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <div>
      <Link href="/admin/blog" className="text-sm text-pine-500 hover:text-pine-800">
        ← К списку статей
      </Link>
      <div className="mt-2 flex items-start justify-between gap-3">
        <h1 className="font-serif text-2xl font-bold text-pine-900">Редактирование статьи</h1>
        {!post.draft && (
          <Link
            href={`/blog/${post.slug}`}
            className="shrink-0 text-sm text-pine-600 underline underline-offset-2 hover:text-pine-900"
          >
            на сайте ↗
          </Link>
        )}
      </div>
      <div className="mt-5 space-y-6">
        <BlogPostForm post={post} action={updatePost} />
        <form action={deletePost} className="card border-red-200 p-4">
          <input type="hidden" name="id" value={post.id} />
          <button className="btn bg-red-600 px-4 py-2 text-xs text-white hover:bg-red-700">
            Удалить статью
          </button>
        </form>
      </div>
    </div>
  );
}

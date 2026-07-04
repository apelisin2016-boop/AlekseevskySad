import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-serif text-2xl font-bold text-pine-900">Блог</h1>
        <Link href="/admin/blog/new" className="btn-primary px-4 py-2 text-sm">
          + Статья
        </Link>
      </div>

      <ul className="mt-5 space-y-2">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/admin/blog/${post.id}`}
              className="card flex items-center justify-between gap-3 p-4 transition-shadow hover:shadow-soft"
            >
              <div className="min-w-0">
                <p className="font-semibold leading-snug text-pine-900">{post.title}</p>
                <p className="mt-0.5 text-xs text-pine-500">
                  {post.publishedAt ? formatDate(post.publishedAt) : "не опубликована"} · /{post.slug}
                </p>
              </div>
              {post.draft ? (
                <span className="badge shrink-0 bg-cream-300 text-bark-800">черновик</span>
              ) : (
                <span className="badge shrink-0 bg-pine-200 text-pine-900">опубликована</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      {posts.length === 0 && (
        <p className="card mt-5 p-6 text-center text-sm text-pine-500">Статей пока нет</p>
      )}
    </div>
  );
}

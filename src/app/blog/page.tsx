import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/catalog";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Блог о хвойных растениях",
  description:
    "Советы питомника «Алексеевский сад»: посадка хвойных, уход, защита от весенних ожогов, живые изгороди и подготовка сада к зиме.",
  alternates: { canonical: "/blog" },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="font-serif text-3xl font-bold text-pine-900 sm:text-4xl">
        Советы садоводам
      </h1>
      <p className="mt-2 max-w-2xl text-pine-700">
        Пишем о том, о чём нас чаще всего спрашивают: как сажать, как ухаживать
        и как помочь растениям пережить северную зиму.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="card group flex flex-col overflow-hidden transition-shadow hover:shadow-soft"
          >
            {post.cover && (
              <div className="relative aspect-[16/9] bg-cream-200">
                <Image
                  src={post.cover}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              {post.publishedAt && (
                <p className="text-xs text-pine-500">{formatDate(post.publishedAt)}</p>
              )}
              <h2 className="mt-2 font-serif text-lg font-bold leading-snug text-pine-900 group-hover:text-pine-700">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-pine-700">
                {post.excerpt}
              </p>
              <p className="mt-auto pt-3 text-sm font-semibold text-pine-700">Читать →</p>
            </div>
          </Link>
        ))}
      </div>
      {posts.length === 0 && (
        <p className="card mt-8 p-8 text-center text-pine-500">Скоро здесь появятся статьи</p>
      )}
    </div>
  );
}

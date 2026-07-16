import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedPosts } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Журнал питомника",
  description:
    "Советы питомника «Алексеевский сад»: посадка хвойных, уход, защита от весенних ожогов, живые изгороди и подготовка сада к зиме.",
  alternates: { canonical: "/blog" },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="container-page pb-[110px] pt-16">
      <Reveal>
        <Label>Журнал · {SITE_CONFIG.cases.regionPrepositional}</Label>
        <h1 className="h1 mt-[18px]">Советы садоводам</h1>
        <p className="mt-5 max-w-[48ch] text-mut">
          Пишем о том, о чём нас чаще всего спрашивают: как сажать, как ухаживать и как помочь
          растениям пережить северную зиму.
        </p>
      </Reveal>

      {posts.length === 0 ? (
        <div className="mt-10 rounded-[3px] border border-dashed border-hair px-[30px] py-14 text-center">
          <h2 className="text-xl font-light">Скоро здесь появятся статьи</h2>
          <p className="mx-auto mt-2.5 max-w-[44ch] text-[15px] text-mut">
            Пока их нет — спрашивайте напрямую, ответим по телефону или в ВК.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-[22px] sm:grid-cols-2 show:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.id} index={i}>
              <Link
                href={`/blog/${post.slug}`}
                className="card group flex h-full flex-col overflow-hidden hover:!border-hair hover:bg-night-700"
              >
                {post.cover && (
                  <div className="grain relative aspect-[16/9] overflow-hidden bg-[#0A0F0C]">
                    <Image
                      src={post.cover}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px"
                      className="scale-[1.05] object-cover transition-transform duration-[1.6s] ease-expo group-hover:scale-100"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  {post.publishedAt && (
                    <p className="num text-xs text-dim">{formatDate(post.publishedAt)}</p>
                  )}
                  <h2 className="mt-2 text-[16.5px] font-normal leading-[1.3] tracking-[-.01em] transition-colors duration-500 ease-expo group-hover:text-jade">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-mut">
                    {post.excerpt}
                  </p>
                  <p className="lab mt-auto pt-4 transition-colors duration-500 ease-expo group-hover:text-jade">
                    Читать
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

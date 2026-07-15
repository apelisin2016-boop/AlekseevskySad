import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedPosts } from "@/lib/catalog";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Питомник и уход",
  description:
    "Из практики питомника «Алексеевский сад»: посадка хвойных, защита от весенних ожогов, живые изгороди и подготовка сада к зиме.",
  alternates: { canonical: "/blog" },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <section className="oz-ph">
        <div className="o-wrap">
          <Reveal>
            <span className="lab">Из практики</span>
            <h1 className="oz-ph-h1">Питомник и уход</h1>
            <p className="oz-ph-p">
              Пишем о том, о чём нас чаще всего спрашивают: как сажать, как
              ухаживать и как помочь растениям пережить северную зиму.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="oz-sec" style={{ borderTop: 0 }}>
        <div className="o-wrap" style={{ paddingTop: 0 }}>
          <div className="oz-blog-grid">
            {posts.map((post, i) => (
              <Reveal key={post.id} delayIndex={i}>
                <Link href={`/blog/${post.slug}`} className="oz-blog-card">
                  {post.publishedAt && <span className="lab">{formatDate(post.publishedAt)}</span>}
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          {posts.length === 0 && <p className="oz-ph-p">Скоро здесь появятся статьи.</p>}
        </div>
      </section>
    </>
  );
}

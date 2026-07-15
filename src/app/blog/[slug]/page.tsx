import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";
import { markdownToHtml } from "@/lib/markdown";
import { site, telegramHref } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

async function getPost(slug: string) {
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || post.draft || !post.publishedAt) return null;
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt || post.title,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt || post.title,
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      ...(post.cover ? { images: [{ url: post.cover }] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    url: `${site.url}/blog/${post.slug}`,
    ...(post.cover ? { image: `${site.url}${post.cover}` } : {}),
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <article className="oz-sec" style={{ borderTop: 0 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="o-wrap" style={{ maxWidth: "820px", paddingTop: "48px" }}>
        <nav aria-label="Хлебные крошки" className="oz-crumbs">
          <Link href="/">Главная</Link> / <Link href="/blog">Питомник</Link>
        </nav>

        {post.publishedAt && <p className="lab">{formatDate(post.publishedAt)}</p>}
        <h1 className="oz-ph-h1" style={{ marginTop: "12px" }}>{post.title}</h1>

        {post.cover && (
          <div className="relative mt-6 overflow-hidden rounded-[3px]" style={{ aspectRatio: "16/9", background: "#0a0f0c" }}>
            <Image src={post.cover} alt="" fill priority sizes="(max-width: 820px) 100vw, 820px" className="object-cover" />
          </div>
        )}

        <div className="o-prose" style={{ marginTop: "36px" }} dangerouslySetInnerHTML={{ __html: markdownToHtml(post.body) }} />

        <div className="oz-note" style={{ marginTop: "48px", maxWidth: "none", display: "flex", gap: "20px", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
          <div>
            <p style={{ fontSize: "18px" }}>Остались вопросы по посадке?</p>
            <p className="oz-note-sign" style={{ marginTop: "6px" }}>Напишите нам — подскажем по вашему участку бесплатно.</p>
          </div>
          <a href={telegramHref()} target="_blank" rel="noopener noreferrer" className="o-btn o-btn--jade">
            Спросить в Telegram
          </a>
        </div>
      </div>
    </article>
  );
}

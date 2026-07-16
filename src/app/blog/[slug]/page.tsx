import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";
import { markdownToHtml } from "@/lib/markdown";
import { site } from "@/lib/site";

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
    <article className="container-page pb-[110px] pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl">
        <nav
          aria-label="Хлебные крошки"
          className="mb-6 text-[11px] uppercase tracking-[.14em] text-dim"
        >
          <Link href="/blog" className="transition-colors hover:text-fg">
            Журнал
          </Link>
        </nav>

        {post.publishedAt && (
          <p className="num text-[13px] text-dim">{formatDate(post.publishedAt)}</p>
        )}
        <h1 className="h1 mt-3">{post.title}</h1>

        {post.cover && (
          <div className="grain relative mt-8 aspect-[16/9] overflow-hidden rounded-[3px] border border-hair bg-[#0A0F0C]">
            <Image
              src={post.cover}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div
          className="prose-custom mt-10"
          dangerouslySetInnerHTML={{ __html: markdownToHtml(post.body) }}
        />

        <div className="card-glass mt-12 flex flex-col items-start gap-5 border-l-2 border-l-jade p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="h3">Остались вопросы по посадке?</p>
            <p className="mt-2 text-sm text-mut">
              Напишите нам — подскажем по вашему участку бесплатно.
            </p>
          </div>
          <Button
            variant="jade"
            href={site.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            Написать в ВК
          </Button>
        </div>
      </div>
    </article>
  );
}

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
    <article className="container-page py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Хлебные крошки" className="mb-5 text-sm text-pine-500">
          <Link href="/" className="hover:text-pine-800">Главная</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/blog" className="hover:text-pine-800">Блог</Link>
        </nav>

        {post.publishedAt && (
          <p className="text-sm text-pine-500">{formatDate(post.publishedAt)}</p>
        )}
        <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-pine-900 sm:text-4xl">
          {post.title}
        </h1>

        {post.cover && (
          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl bg-cream-200">
            <Image src={post.cover} alt="" fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
          </div>
        )}

        <div
          className="prose-custom mt-8"
          dangerouslySetInnerHTML={{ __html: markdownToHtml(post.body) }}
        />

        <div className="card mt-10 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-lg font-bold text-pine-900">
              Остались вопросы по посадке?
            </p>
            <p className="mt-1 text-sm text-pine-600">
              Напишите нам — подскажем по вашему участку бесплатно.
            </p>
          </div>
          <a
            href={telegramHref(`Здравствуйте! Прочитал(а) статью «${post.title}», есть вопрос.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-telegram shrink-0"
          >
            Спросить в Telegram
          </a>
        </div>
      </div>
    </article>
  );
}

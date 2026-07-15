import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { StickyShowcase, type ShowcaseItem } from "@/components/home/StickyShowcase";
import { GlassFeatures } from "@/components/home/GlassFeatures";
import { ClosingCTA } from "@/components/home/ClosingCTA";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import {
  getCatalogProducts,
  getFeaturedProducts,
  getPublishedPosts,
  getTotalCount,
} from "@/lib/catalog";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, inStock, total, posts] = await Promise.all([
    getFeaturedProducts(3),
    getCatalogProducts({ stock: true }),
    getTotalCount(),
    getPublishedPosts(3),
  ]);

  const showcase: ShowcaseItem[] = featured.map((p) => ({
    slug: p.slug,
    eyebrow: p.featured ? "Из коллекции" : p.category.name,
    name: p.nameRu,
    latin: p.nameLat,
    blurb: p.growerNote.split(".").slice(0, 2).join(".") + ".",
    crownForm: p.crownForm,
    size10y: p.size10y,
    hardinessZone: p.hardinessZone,
    container: p.variants[0]?.label.split("·")[0].trim() ?? "C5",
    price: p.priceFrom,
    image: p.images[0]?.url,
  }));

  const inStockPreview = inStock.slice(0, 6);

  return (
    <>
      <Hero total={total} />

      <StickyShowcase items={showcase} />

      <GlassFeatures />

      {inStockPreview.length > 0 && (
        <section className="oz-sec">
          <div className="o-wrap">
            <Reveal className="oz-rel-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "20px", flexWrap: "wrap" }}>
              <div>
                <span className="lab">Готово к отправке</span>
                <h2 className="oz-sec-h2" style={{ marginBottom: 0 }}>Сейчас в наличии</h2>
              </div>
              <Link href="/catalog?stock=1" className="oz-nav-link" style={{ color: "var(--jade)" }}>
                Всё наличие →
              </Link>
            </Reveal>
            <div className="oz-grid">
              {inStockPreview.map((p, i) => (
                <Reveal key={p.id} delayIndex={i}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="oz-sec">
          <div className="o-wrap">
            <Reveal>
              <span className="lab">Питомник и уход</span>
              <h2 className="oz-sec-h2">Из практики</h2>
            </Reveal>
            <div className="oz-blog-grid">
              {posts.map((post, i) => (
                <Reveal key={post.id} delayIndex={i}>
                  <Link href={`/blog/${post.slug}`} className="oz-blog-card">
                    {post.publishedAt && (
                      <span className="lab">{formatDate(post.publishedAt)}</span>
                    )}
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <ClosingCTA />
    </>
  );
}

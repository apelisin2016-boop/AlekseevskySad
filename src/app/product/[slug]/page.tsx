import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/product/Gallery";
import { BuyPanel } from "@/components/product/BuyPanel";
import { SpecPassport } from "@/components/product/SpecPassport";
import { GrowthScale } from "@/components/product/GrowthScale";
import { GrowerNote } from "@/components/product/GrowerNote";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  const title = `«${product.nameRu}» — ${site.name}`;
  const description =
    product.growerNote?.slice(0, 155) ||
    `${product.nameRu} (${product.nameLat}) — от ${formatPrice(product.priceFrom)}. ${product.size10y} через 10 лет, зона ${product.hardinessZone}.`;
  return {
    title,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title,
      description,
      images: product.images[0] ? [{ url: product.images[0].url }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameRu,
    alternateName: product.nameLat,
    description: product.growerNote || product.description,
    image: product.images.map((i) => `${site.url}${i.url}`),
    url: `${site.url}/product/${product.slug}`,
    category: product.category.name,
    offers: product.variants.map((v) => ({
      "@type": "Offer",
      name: v.label,
      sku: v.sku,
      price: v.price,
      priceCurrency: "RUB",
      availability:
        v.stockQty > 0 ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      seller: { "@type": "GardenStore", name: site.name },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="oz-prtop">
        <div className="o-wrap oz-prtop-grid">
          <div>
            <div className="oz-crumbs">
              <Link href="/catalog">Каталог</Link> /{" "}
              <Link href={`/catalog?kind=${encodeURIComponent(product.category.name)}`}>
                {product.category.name}
              </Link>
            </div>
            <Gallery
              images={product.images.map((i) => ({ id: i.id, url: i.url, alt: i.alt }))}
              name={product.nameRu}
            />
          </div>

          <BuyPanel
            productSlug={product.slug}
            productName={product.nameRu}
            latin={product.nameLat}
            kind={product.category.name}
            featured={product.featured}
            image={product.images[0]?.url ?? ""}
            winterTemp={product.winterTemp}
            variants={product.variants.map((v) => ({
              id: v.id,
              label: v.label,
              price: v.price,
              stockQty: v.stockQty,
            }))}
          />
        </div>
      </section>

      <section className="oz-sec">
        <div className="o-wrap">
          <Reveal>
            <span className="lab">Паспорт растения</span>
            <h2 className="oz-sec-h2">Что вы получите</h2>
            <SpecPassport product={product} />
          </Reveal>
        </div>
      </section>

      <section className="oz-sec">
        <div className="o-wrap">
          <Reveal>
            <span className="lab">Размер во времени</span>
            <h2 className="oz-sec-h2">Каким оно станет</h2>
            <GrowthScale
              heightNow={product.heightNow}
              height10y={product.height10y}
              height20y={product.height20y}
            />
          </Reveal>
        </div>
      </section>

      {product.growerNote && (
        <section className="oz-sec">
          <div className="o-wrap">
            <Reveal>
              <span className="lab">Из практики питомника</span>
              <div className="mt-4">
                <GrowerNote note={product.growerNote} />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="oz-sec">
          <div className="o-wrap">
            <Reveal className="oz-rel-head">
              <span className="lab">Из той же коллекции</span>
              <h2 className="oz-sec-h2" style={{ marginBottom: 0 }}>Похожие сорта</h2>
            </Reveal>
            <div className="oz-grid oz-rel-grid">
              {related.map((p, i) => (
                <Reveal key={p.id} delayIndex={i}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

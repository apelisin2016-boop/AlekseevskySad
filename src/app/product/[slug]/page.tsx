import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/ProductGallery";
import { VariantPicker } from "@/components/product/VariantPicker";
import { getProductBySlug } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  const title = product.nameRu;
  const description = `${product.nameRu}${product.nameLat ? ` (${product.nameLat})` : ""} — от ${formatPrice(product.priceFrom)} в питомнике «Алексеевский сад», Череповец. ${product.inStock ? "В наличии." : "Уточните наличие."}`;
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameRu,
    ...(product.nameLat ? { alternateName: product.nameLat } : {}),
    description: product.description,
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
        v.stockQty > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      seller: { "@type": "GardenStore", name: site.name },
    })),
  };

  return (
    <div className="container-page py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Хлебные крошки" className="mb-5 text-sm text-pine-500">
        <Link href="/" className="hover:text-pine-800">Главная</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/catalog" className="hover:text-pine-800">Каталог</Link>
        <span aria-hidden="true"> / </span>
        <Link href={`/catalog?category=${product.category.slug}`} className="hover:text-pine-800">
          {product.category.name}
        </Link>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductGallery
          images={product.images.map((i) => ({ id: i.id, url: i.url, alt: i.alt }))}
          name={product.nameRu}
        />

        <div>
          <h1 className="font-serif text-3xl font-bold leading-tight text-pine-900 sm:text-4xl">
            {product.nameRu}
          </h1>
          {product.nameLat && (
            <p className="mt-1.5 text-lg italic text-pine-500">{product.nameLat}</p>
          )}

          <div className="mt-6">
            <VariantPicker
              productSlug={product.slug}
              productName={product.nameRu}
              productUrl={`${site.url}/product/${product.slug}`}
              image={product.images[0]?.url ?? ""}
              variants={product.variants.map((v) => ({
                id: v.id,
                label: v.label,
                price: v.price,
                stockQty: v.stockQty,
              }))}
            />
          </div>

          <div className="mt-8 space-y-6">
            {product.description && (
              <section>
                <h2 className="mb-2 font-serif text-xl font-bold text-pine-900">Описание</h2>
                <p className="whitespace-pre-line leading-relaxed text-pine-800">
                  {product.description}
                </p>
              </section>
            )}
            {product.careInfo && (
              <section className="rounded-2xl bg-pine-50 p-5">
                <h2 className="mb-2 flex items-center gap-2 font-serif text-xl font-bold text-pine-900">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="text-pine-600">
                    <path d="M12 22V8M12 8C12 4 9 2 5 2c0 4 3 6 7 6Zm0 4c0-4 3-6 7-6 0 4-3 6-7 6Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Посадка и уход
                </h2>
                <p className="whitespace-pre-line leading-relaxed text-pine-800">
                  {product.careInfo}
                </p>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

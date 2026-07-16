import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalog/ProductCard";
import { BuyPanel } from "@/components/product/BuyPanel";
import { GrowerNote } from "@/components/product/GrowerNote";
import { ProductGallery } from "@/components/product/ProductGallery";
import { SpecPassport } from "@/components/product/SpecPassport";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { getCatalogProducts, getProductBySlug } from "@/lib/catalog";
import { toCatalogItem } from "@/lib/catalog-filters";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  const title = product.nameRu;
  const description = `${product.nameRu}${product.nameLat ? ` (${product.nameLat})` : ""} — от ${formatPrice(product.priceFrom)} в питомнике «${site.name}», ${site.city}. Наличие уточняйте по телефону.`;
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

function Section({
  label,
  heading,
  children,
}: {
  label: string;
  heading?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-hair-soft">
      <div className="container-page pb-[88px] pt-[82px]">
        <Reveal>
          <Label>{label}</Label>
          {heading && <h2 className="h2 mb-[30px] mt-3.5">{heading}</h2>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const raw = await getProductBySlug(slug);
  if (!raw) notFound();

  const product = toCatalogItem(raw);

  const related = (await getCatalogProducts({ category: product.category.slug }))
    .filter((p) => p.id !== product.id)
    .slice(0, 3)
    .map(toCatalogItem);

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
        v.stockQty > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: { "@type": "GardenStore", name: site.name },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="container-page grid items-start gap-16 pb-[100px] pt-[34px] show:grid-cols-[1.15fr_.85fr]">
        <div>
          <nav
            aria-label="Хлебные крошки"
            className="mb-[22px] text-[11px] uppercase tracking-[.14em] text-dim"
          >
            <Link href="/catalog" className="transition-colors hover:text-fg">
              Каталог
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              href={`/catalog?kind=${encodeURIComponent(product.kind ?? "")}`}
              className="transition-colors hover:text-fg"
            >
              {product.kind ?? product.category.name}
            </Link>
          </nav>

          <ProductGallery
            images={product.images.map((i) => ({ id: i.id, url: i.url, alt: i.alt }))}
            name={product.nameRu}
          />
        </div>

        <BuyPanel
          productSlug={product.slug}
          productName={product.nameRu}
          nameLat={product.nameLat}
          kind={product.kind ?? product.category.name}
          image={product.images[0]?.url ?? ""}
          variants={product.variants.map((v) => ({
            id: v.id,
            label: v.label,
            price: v.price,
            stockQty: v.stockQty,
          }))}
          winterTemp={product.winterTemp}
        />
      </section>

      <Section label="Паспорт растения" heading="Что вы получите">
        <SpecPassport product={product} />
      </Section>

      {/* Блок «Размер во времени» (GrowthScale) появится здесь, когда питомник
          заполнит heightNow/height10y/height20y. Рисовать силуэт по выдуманным
          высотам нельзя — это главный аргумент карточки, он обязан быть точным. */}

      {product.description && (
        <Section label="О сорте" heading="Описание">
          <div className="prose-custom max-w-[760px] whitespace-pre-line">
            {product.description}
          </div>
        </Section>
      )}

      {product.growerNote && (
        <Section label="Из практики питомника">
          <GrowerNote note={product.growerNote} />
        </Section>
      )}

      {product.careInfo && (
        <Section label="Агротехника" heading="Посадка и уход">
          <div className="prose-custom max-w-[760px] whitespace-pre-line">{product.careInfo}</div>
        </Section>
      )}

      {related.length > 0 && (
        <section className="border-t border-hair-soft">
          <div className="container-page pb-[88px] pt-[82px]">
            <Reveal className="mb-[30px]">
              <Label>Из той же коллекции</Label>
              <h2 className="h2 mt-3.5">Похожие сорта</h2>
            </Reveal>
            <div className="grid gap-[22px] sm:grid-cols-2 show:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.id} index={i}>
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

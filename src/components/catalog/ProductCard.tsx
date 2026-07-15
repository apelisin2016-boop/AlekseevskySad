import Link from "next/link";
import { PlantFrame } from "@/components/art/PlantFrame";
import { LatinName } from "@/components/ui/LatinName";
import type { ProductListItem } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: ProductListItem }) {
  const image = product.images[0]?.url;
  return (
    <article className="oz-card">
      <Link href={`/product/${product.slug}`} className="oz-card-shot" aria-label={product.nameRu}>
        <PlantFrame src={image} alt={product.nameRu} />
        {product.available ? (
          <span className="o-badge o-badge--stock oz-card-badge">
            В наличии · {product.inStock}
          </span>
        ) : (
          <span className="o-badge o-badge--order oz-card-badge">Под заказ</span>
        )}
      </Link>
      <div className="oz-card-body">
        <span className="lab">{product.category.name}</span>
        <h3 className="oz-card-title">
          <Link href={`/product/${product.slug}`}>{product.nameRu}</Link>
        </h3>
        <LatinName className="oz-card-lat">{product.nameLat}</LatinName>
        <div className="oz-card-sz num">{product.size10y} · через 10 лет</div>
        <div className="oz-card-price num">от {formatPrice(product.priceFrom)}</div>
      </div>
    </article>
  );
}

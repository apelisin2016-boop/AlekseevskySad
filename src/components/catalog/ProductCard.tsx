import Image from "next/image";
import Link from "next/link";
import type { ProductListItem } from "@/lib/catalog";
import { formatPrice, plural } from "@/lib/format";

export function ProductCard({ product }: { product: ProductListItem }) {
  const image = product.images[0];
  return (
    <Link
      href={`/product/${product.slug}`}
      className="card group flex flex-col overflow-hidden transition-shadow hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        {image ? (
          <Image
            src={image.url}
            alt={image.alt || product.nameRu}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-pine-300">Фото скоро</div>
        )}
        {!product.inStock && (
          <span className="badge absolute left-3 top-3 bg-pine-950/70 text-cream-100">
            Нет в наличии
          </span>
        )}
        {product.featured && product.inStock && (
          <span className="badge absolute left-3 top-3 bg-gold-500/95 text-pine-950">
            Хит питомника
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-bark-500">
          {product.category.name}
        </p>
        <h3 className="mt-1 font-serif text-lg font-bold leading-snug text-pine-900 group-hover:text-pine-700">
          {product.nameRu}
        </h3>
        {product.nameLat && (
          <p className="mt-0.5 text-sm italic text-pine-500">{product.nameLat}</p>
        )}
        <div className="mt-auto flex items-baseline justify-between pt-4">
          <p className="text-base font-bold text-pine-900">
            от {formatPrice(product.priceFrom)}
          </p>
          <p className="text-xs text-pine-500">
            {product.variants.length > 1
              ? `${product.variants.length} ${plural(product.variants.length, "размер", "размера", "размеров")}`
              : ""}
          </p>
        </div>
      </div>
    </Link>
  );
}

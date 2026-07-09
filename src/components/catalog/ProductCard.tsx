"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import type { ProductListItem } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { SITE_CONFIG, telHref } from "@/lib/site";

function VkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.9 18.2c-6.5 0-10.2-4.4-10.3-11.8h3.3c.1 5.4 2.5 7.7 4.3 8.1V6.4h3.1v4.7c1.8-.2 3.7-2.3 4.4-4.7h3.1c-.5 3-2.7 5.1-4.3 6 1.6.7 4.1 2.5 5 5.8h-3.4c-.7-2.3-2.5-4-4.8-4.3v4.3h-.4Z" />
    </svg>
  );
}

type Props = {
  product: ProductListItem;
  // Позволяет секции-витрине («Хиты продаж», «Крупномеры») задать бейдж
  // явно, а не полагаться только на поле featured в базе.
  badgeOverride?: string;
};

export function ProductCard({ product, badgeOverride }: Props) {
  const { addItem, items } = useCart();
  const image = product.images[0];

  const firstAvailable = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0];
  const [selectedId, setSelectedId] = useState<string | undefined>(firstAvailable?.id);
  const [added, setAdded] = useState(false);

  const selected = useMemo(
    () => product.variants.find((v) => v.id === selectedId) ?? firstAvailable,
    [product.variants, selectedId, firstAvailable]
  );

  const inCartQty = items.find((i) => i.variantId === selected?.id)?.qty ?? 0;
  const canAdd = !!selected && selected.stockQty > 0 && inCartQty < selected.stockQty;

  const badge =
    badgeOverride ??
    (product.featured
      ? "ХИТ"
      : product.nameRu.toLowerCase().includes("штамб")
        ? "ШТАМБ"
        : null);

  const badgeClass =
    badge === "ХИТ"
      ? "bg-gold-500/95 text-pine-950"
      : badge === "ПРЕМИУМ"
        ? "bg-pine-950/90 text-gold-300"
        : "bg-pine-700/95 text-white";

  function handleAdd() {
    if (!selected || !canAdd) return;
    addItem({
      variantId: selected.id,
      productSlug: product.slug,
      productName: product.nameRu,
      variantLabel: selected.label,
      price: selected.price,
      image: image?.url ?? "",
      maxQty: selected.stockQty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="card group flex flex-col overflow-hidden transition-shadow hover:shadow-soft">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-cream-200"
        aria-label={product.nameRu}
      >
        {image ? (
          <Image
            src={image.url}
            alt={image.alt || product.nameRu}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-pine-300">Фото скоро</div>
        )}

        {!product.inStock && (
          <span className="badge absolute left-3 top-3 bg-pine-950/70 text-cream-100">
            Уточняйте по телефону
          </span>
        )}
        {product.inStock && badge && (
          <span className={`badge absolute left-3 top-3 ${badgeClass}`}>{badge}</span>
        )}
        <span className="badge absolute right-3 top-3 bg-white/85 text-pine-800 backdrop-blur-sm">
          ❄️ Зона 3–4
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-bark-500">
          {product.category.name}
        </p>
        <div className="min-h-[4.5rem]">
          <Link href={`/product/${product.slug}`}>
            <h3 className="mt-1 font-serif text-lg font-bold leading-snug text-pine-900 hover:text-pine-700">
              {product.nameRu}
            </h3>
          </Link>
          {product.nameLat && (
            <p className="mt-0.5 text-sm italic text-pine-500">{product.nameLat}</p>
          )}
        </div>

        {product.variants.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Размер / контейнер">
            {product.variants.map((v) => {
              const out = v.stockQty <= 0;
              const active = selected?.id === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={out}
                  onClick={() => setSelectedId(v.id)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "border-pine-700 bg-pine-700 text-white"
                      : "border-pine-200 bg-white text-pine-800 hover:border-pine-400"
                  } ${out ? "cursor-not-allowed opacity-50" : ""}`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-3 flex items-baseline justify-between gap-2">
          <p className="text-lg font-bold text-pine-900">
            {selected ? formatPrice(selected.price) : formatPrice(product.priceFrom)}
          </p>
          <p className="text-right text-xs text-pine-500">
            Наличие уточняйте{" "}
            <a href={telHref()} className="font-semibold text-pine-700 hover:underline">
              по телефону
            </a>
          </p>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!canAdd}
            className="btn-primary flex-1 px-3 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {added ? "Добавлено ✓" : selected && selected.stockQty <= 0 ? "Временно недоступно" : "В корзину"}
          </button>
          <a
            href={SITE_CONFIG.contacts.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в ВК"
            title="Написать в ВК"
            className="flex items-center justify-center rounded-xl border border-pine-300 px-3 py-2.5 text-pine-700 transition-colors hover:border-pine-500 hover:bg-pine-50"
          >
            <VkIcon />
          </a>
        </div>
      </div>
    </div>
  );
}

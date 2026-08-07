"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { PlantShot } from "@/components/catalog/PlantShot";
import { Button } from "@/components/ui/Button";
import { LatinName } from "@/components/ui/LatinName";
import { formatPrice } from "@/lib/format";
import type { CatalogItem } from "@/lib/catalog-filters";
import { telHref } from "@/lib/site";

const SIZES = "(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px";

// Карточка сорта (обновление 2026): название антиквой, цена — песочным,
// мягкие углы. Логика корзины и данных не изменилась.
export function ProductCard({ product, priority = false }: { product: CatalogItem; priority?: boolean }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);

  const image = product.images[0];
  // Выбор размера живёт в карточке товара (BuyPanel). Из сетки добавляем
  // первый доступный вариант — как в макете: витрина не место для конфигуратора.
  const variant = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0];
  const inCartQty = items.find((i) => i.variantId === variant?.id)?.qty ?? 0;
  const canAdd = !!variant && variant.stockQty > 0 && inCartQty < variant.stockQty;
  const multiVariant = product.variants.length > 1;

  function handleAdd() {
    if (!variant || !canAdd) return;
    addItem({
      variantId: variant.id,
      productSlug: product.slug,
      productName: product.nameRu,
      variantLabel: variant.label,
      price: variant.price,
      image: image?.url ?? "",
      maxQty: variant.stockQty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <article className="card group flex flex-col overflow-hidden hover:!border-hair hover:bg-night-700 hover:-translate-y-[3px]">
      <div className="relative">
        <Link href={`/product/${product.slug}`} aria-label={product.nameRu} className="block">
          <PlantShot
            src={image?.url}
            alt={image?.alt || product.nameRu}
            sizes={SIZES}
            priority={priority}
            className="aspect-[4/5] [&_img]:scale-[1.05] [&_img]:transition-transform [&_img]:duration-[1.6s] [&_img]:ease-expo group-hover:[&_img]:scale-100 [&_svg]:scale-[1.05] [&_svg]:transition-transform [&_svg]:duration-[1.6s] [&_svg]:ease-expo group-hover:[&_svg]:scale-100"
          />
        </Link>

        {/* Бейджа наличия здесь нет намеренно: питомник не ведёт учёт остатков
            и не может за них поручиться, поэтому витрина не утверждает
            «в наличии». Единственное честное сообщение о наличии — строка
            «уточняйте по телефону» ниже. */}

        <div className="absolute inset-x-3 bottom-3 z-10 translate-y-2 opacity-0 transition-all duration-[.6s] ease-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {canAdd ? (
            <Button variant="jade" size="sm" wide onClick={handleAdd}>
              {added ? "Добавлено" : "В корзину"}
            </Button>
          ) : (
            <Button size="sm" wide href={`/product/${product.slug}`}>
              Смотреть
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-[18px]">
        <span className="lab">{product.kind ?? product.category.name}</span>

        <Link href={`/product/${product.slug}`} className="mt-2">
          <h3 className="font-serif text-[20px] font-medium leading-[1.25] transition-colors duration-500 ease-expo group-hover:text-jade">
            {product.nameRu}
          </h3>
        </Link>
        {product.nameLat && <LatinName className="mt-0.5 block text-[14px]">{product.nameLat}</LatinName>}

        {/* Главный аргумент карточки — размер через 10 лет. Пока питомник его
            не дал, показываем контейнер: врать про размер нельзя. */}
        <div className="num mt-3 text-[12.5px] text-mut">
          {product.size10y ? `${product.size10y} · ${variant?.label ?? ""}` : (variant?.label ?? "")}
        </div>

        <div className="mt-auto pt-[18px]">
          <div className="num font-serif text-[22px] font-medium leading-none text-jade">
            {multiVariant ? "от " : ""}
            {formatPrice(product.priceFrom)}
          </div>
          <a
            href={telHref()}
            className="mt-2 inline-block text-[12px] text-dim transition-colors duration-500 ease-expo hover:text-jade"
          >
            Наличие уточняйте по телефону
          </a>
        </div>
      </div>
    </article>
  );
}

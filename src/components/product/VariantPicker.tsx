"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice } from "@/lib/format";
import { SITE_CONFIG, telHref } from "@/lib/site";

type Variant = {
  id: string;
  label: string;
  price: number;
  stockQty: number;
};

type Props = {
  productSlug: string;
  productName: string;
  image: string;
  variants: Variant[];
};

export function VariantPicker({ productSlug, productName, image, variants }: Props) {
  const { addItem, items } = useCart();
  const firstAvailable = variants.find((v) => v.stockQty > 0) ?? variants[0];
  const [selectedId, setSelectedId] = useState<string | undefined>(firstAvailable?.id);
  const [added, setAdded] = useState(false);

  const selected = variants.find((v) => v.id === selectedId);
  const inCartQty = items.find((i) => i.variantId === selectedId)?.qty ?? 0;
  const canAdd = !!selected && selected.stockQty > 0 && inCartQty < selected.stockQty;

  function handleAdd() {
    if (!selected || !canAdd) return;
    addItem({
      variantId: selected.id,
      productSlug,
      productName,
      variantLabel: selected.label,
      price: selected.price,
      image,
      maxQty: selected.stockQty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div>
      <fieldset>
        <legend className="label">Размер / возраст</legend>
        <div className="space-y-2">
          {variants.map((v) => {
            const out = v.stockQty <= 0;
            return (
              <label
                key={v.id}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                  selectedId === v.id
                    ? "border-pine-600 bg-pine-50"
                    : "border-pine-200 bg-white hover:border-pine-400"
                } ${out ? "opacity-60" : ""}`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="variant"
                    value={v.id}
                    checked={selectedId === v.id}
                    onChange={() => setSelectedId(v.id)}
                    className="h-4 w-4 accent-pine-700"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-pine-900">{v.label}</span>
                    <span className={`block text-xs ${out ? "text-bark-500" : "text-pine-600"}`}>
                      {out ? "временно недоступно — " : "наличие уточняйте "}
                      <a href={telHref()} className="font-semibold underline underline-offset-2">
                        по телефону
                      </a>
                    </span>
                  </span>
                </span>
                <span className="text-base font-bold text-pine-900">{formatPrice(v.price)}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!canAdd}
          className="btn-primary flex-1"
        >
          {added ? "Добавлено ✓" : selected && selected.stockQty <= 0 ? "Временно недоступно" : "В корзину"}
        </button>
        <a
          href={SITE_CONFIG.contacts.vkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-vk flex-1"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.9 18.2c-6.5 0-10.2-4.4-10.3-11.8h3.3c.1 5.4 2.5 7.7 4.3 8.1V6.4h3.1v4.7c1.8-.2 3.7-2.3 4.4-4.7h3.1c-.5 3-2.7 5.1-4.3 6 1.6.7 4.1 2.5 5 5.8h-3.4c-.7-2.3-2.5-4-4.8-4.3v4.3h-.4Z" />
          </svg>
          Написать в ВК
        </a>
      </div>

      {inCartQty > 0 && (
        <p className="mt-3 text-sm text-pine-700">
          В корзине: {inCartQty} шт.{" "}
          <Link href="/cart" className="font-semibold underline underline-offset-2">
            Перейти в корзину
          </Link>
        </p>
      )}
    </div>
  );
}

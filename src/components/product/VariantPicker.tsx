"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice, plural } from "@/lib/format";
import { telegramHref } from "@/lib/site";

type Variant = {
  id: string;
  label: string;
  price: number;
  stockQty: number;
};

type Props = {
  productSlug: string;
  productName: string;
  productUrl: string;
  image: string;
  variants: Variant[];
};

export function VariantPicker({ productSlug, productName, productUrl, image, variants }: Props) {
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
                      {out
                        ? "нет в наличии — уточните в Telegram"
                        : `в наличии: ${v.stockQty} ${plural(v.stockQty, "шт", "шт", "шт")}.`}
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
          {added ? "Добавлено ✓" : selected && selected.stockQty <= 0 ? "Нет в наличии" : "В корзину"}
        </button>
        <a
          href={telegramHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-telegram flex-1"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.94 4.6 18.9 19c-.23 1.02-.84 1.27-1.7.79l-4.7-3.47-2.27 2.18c-.25.25-.46.46-.94.46l.33-4.78L18.4 5.9c.38-.34-.08-.53-.6-.19L6.98 12.9l-4.64-1.45c-1-.32-1.02-1 .21-1.48l18.14-6.99c.84-.31 1.57.2 1.25 1.62Z" />
          </svg>
          Спросить в Telegram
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

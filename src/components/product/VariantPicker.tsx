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

  const tgText = selected
    ? `Здравствуйте! Хочу заказать: ${productName}, ${selected.label} — ${formatPrice(selected.price)}. ${productUrl}`
    : `Здравствуйте! Интересует ${productName}. ${productUrl}`;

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
          href={telegramHref(tgText)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-telegram flex-1"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.5 3.5 2.7 10.9c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.9 5.7c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.7l3-14.1c.3-1.2-.4-1.7-1.1-1.9ZM8.6 14.3l-1.9-.6 9.9-6.2c.3-.2.6-.1.4.2L8.9 15c-.1.1-.2.1-.3-.1Zm.5 4.3-.4-3 1.5-1.3 2.4 1.8Z" />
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

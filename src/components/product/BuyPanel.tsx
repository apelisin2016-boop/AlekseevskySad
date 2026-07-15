"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { LatinName } from "@/components/ui/LatinName";
import { formatPrice, plural } from "@/lib/format";
import { telegramHref } from "@/lib/site";

type Variant = { id: string; label: string; price: number; stockQty: number };

type Props = {
  productSlug: string;
  productName: string;
  latin: string;
  kind: string;
  featured: boolean;
  image: string;
  winterTemp: number | null;
  variants: Variant[];
};

export function BuyPanel({
  productSlug,
  productName,
  latin,
  kind,
  featured,
  image,
  winterTemp,
  variants,
}: Props) {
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

  const totalStock = variants.reduce((s, v) => s + v.stockQty, 0);

  return (
    <div className="oz-buy">
      <span className="lab">
        {kind}
        {featured ? " · хит продаж" : ""}
      </span>
      <h1 className="oz-buy-h1">{productName}</h1>
      <LatinName className="oz-buy-lat">{latin}</LatinName>

      <div className="oz-price">
        <span className="oz-price-p num">{selected ? formatPrice(selected.price) : "—"}</span>
        {totalStock > 0 ? (
          <span className="oz-stock">
            <span className="oz-dot" aria-hidden="true" />
            В наличии — {totalStock} {plural(totalStock, "шт", "шт", "шт")}.
          </span>
        ) : (
          <span className="oz-stock oz-stock--order">Под заказ · вырастим</span>
        )}
      </div>

      <div className="oz-opts">
        <h4>Размер и контейнер</h4>
        <div className="oz-opt-row" role="group" aria-label="Размер и контейнер">
          {variants.map((v) => (
            <button
              key={v.id}
              type="button"
              className="oz-opt"
              aria-pressed={selectedId === v.id}
              disabled={v.stockQty <= 0 && totalStock > 0}
              onClick={() => setSelectedId(v.id)}
            >
              {v.label}
              <small className="num">{formatPrice(v.price)}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="oz-acts">
        <button type="button" className="o-btn o-btn--jade o-btn--wide" onClick={handleAdd} disabled={!canAdd}>
          {added ? "Добавлено" : totalStock > 0 ? "В корзину" : "Оставить заявку"}
        </button>
        <a href={telegramHref()} target="_blank" rel="noopener noreferrer" className="o-btn">
          Спросить
        </a>
      </div>

      {inCartQty > 0 && (
        <p className="oz-incart">
          В корзине: {inCartQty} шт.{" "}
          <Link href="/cart">Перейти в корзину</Link>
        </p>
      )}

      <div className="oz-assur">
        <div className="oz-as">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2" /><circle cx="12" cy="12.5" r="3.4" /><path d="M8 6l1.2-2h5.6L16 6" /></svg>
          <span>Перед отправкой пришлём фото и видео именно вашего экземпляра</span>
        </div>
        <div className="oz-as">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="17" r="1.7" /><circle cx="17" cy="17" r="1.7" /></svg>
          <span>СДЭК по России. Самовывоз из питомника под Череповцом — бесплатно</span>
        </div>
        {winterTemp != null && (
          <div className="oz-as">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M4 6l16 12M20 6 4 18" /></svg>
            <span>Зимовала на площадке при &minus;{Math.abs(winterTemp)}&nbsp;°C без укрытия</span>
          </div>
        )}
      </div>
    </div>
  );
}

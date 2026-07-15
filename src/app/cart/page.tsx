"use client";

import Link from "next/link";
import { PlantFrame } from "@/components/art/PlantFrame";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice, plural } from "@/lib/format";
import { telegramHref } from "@/lib/site";

export default function CartPage() {
  const { items, ready, totalCount, totalAmount, setQty, removeItem } = useCart();

  return (
    <>
      <section className="oz-ph">
        <div className="o-wrap">
          <span className="lab">Оформление</span>
          <h1 className="oz-ph-h1">Корзина</h1>
        </div>
      </section>

      <section className="oz-sec" style={{ borderTop: 0 }}>
        <div className="o-wrap" style={{ paddingTop: 0 }}>
          {!ready ? (
            <p className="oz-ph-p">Загружаем корзину…</p>
          ) : items.length === 0 ? (
            <div className="oz-empty">
              <h3>В корзине пока пусто</h3>
              <p>Загляните в каталог — сезонные растения быстро разбирают.</p>
              <Link href="/catalog" className="o-btn o-btn--jade">В каталог</Link>
            </div>
          ) : (
            <div className="oz-cart">
              <ul className="oz-cart-list">
                {items.map((item) => (
                  <li key={item.variantId} className="oz-cart-item">
                    <Link href={`/product/${item.productSlug}`} className="oz-cart-thumb">
                      <PlantFrame src={item.image || undefined} alt={item.productName} sizes="96px" />
                    </Link>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                        <div>
                          <Link href={`/product/${item.productSlug}`} style={{ fontSize: "16px" }}>
                            {item.productName}
                          </Link>
                          <p className="lab" style={{ marginTop: "4px", textTransform: "none", letterSpacing: 0 }}>
                            {item.variantLabel}
                          </p>
                        </div>
                        <button type="button" className="oz-remove" onClick={() => removeItem(item.variantId)}>
                          Убрать
                        </button>
                      </div>
                      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "14px" }}>
                        <div className="oz-qty">
                          <button type="button" onClick={() => setQty(item.variantId, item.qty - 1)} aria-label="Меньше">−</button>
                          <span className="num" aria-live="polite">{item.qty}</span>
                          <button type="button" onClick={() => setQty(item.variantId, item.qty + 1)} disabled={item.qty >= item.maxQty} aria-label="Больше">+</button>
                        </div>
                        <span className="num" style={{ fontSize: "16px" }}>{formatPrice(item.price * item.qty)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <aside className="oz-aside" aria-label="Итог заказа">
                <div className="oz-summary-row">
                  <span className="text-mut">{totalCount} {plural(totalCount, "растение", "растения", "растений")}</span>
                </div>
                <div className="oz-summary-row total">
                  <span className="text-mut">Итого</span>
                  <b className="num">{formatPrice(totalAmount)}</b>
                </div>
                <p className="oz-note-sign" style={{ margin: "10px 0 18px" }}>
                  Стоимость доставки рассчитаем при подтверждении заказа.
                </p>
                <div style={{ display: "grid", gap: "10px" }}>
                  <Link href="/checkout" className="o-btn o-btn--jade o-btn--wide">Оформить заказ</Link>
                  <a href={telegramHref()} target="_blank" rel="noopener noreferrer" className="o-btn o-btn--wide">
                    Заказать через Telegram
                  </a>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

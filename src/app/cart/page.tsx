"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice, plural } from "@/lib/format";
import { whatsappHref } from "@/lib/site";

export default function CartPage() {
  const { items, ready, totalCount, totalAmount, setQty, removeItem } = useCart();

  const waText =
    "Здравствуйте! Хочу заказать:\n" +
    items.map((i) => `• ${i.productName}, ${i.variantLabel} — ${i.qty} шт. × ${formatPrice(i.price)}`).join("\n") +
    `\nИтого: ${formatPrice(totalAmount)}`;

  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="font-serif text-3xl font-bold text-pine-900 sm:text-4xl">Корзина</h1>

      {!ready ? (
        <p className="mt-8 text-pine-500">Загружаем корзину…</p>
      ) : items.length === 0 ? (
        <div className="card mt-8 p-8 text-center sm:p-12">
          <p className="text-lg text-pine-700">В корзине пока пусто</p>
          <p className="mt-2 text-sm text-pine-500">
            Загляните в каталог — сезонные растения быстро разбирают
          </p>
          <Link href="/catalog" className="btn-primary mt-6">Перейти в каталог</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.variantId} className="card flex gap-4 p-4">
                <Link
                  href={`/product/${item.productSlug}`}
                  className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-cream-200"
                >
                  {item.image && (
                    <Image src={item.image} alt="" fill sizes="112px" className="object-cover" />
                  )}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/product/${item.productSlug}`}
                        className="font-serif font-bold leading-snug text-pine-900 hover:text-pine-700"
                      >
                        {item.productName}
                      </Link>
                      <p className="mt-0.5 text-sm text-pine-600">{item.variantLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.variantId)}
                      aria-label={`Удалить ${item.productName}`}
                      className="rounded-lg p-1.5 text-pine-400 hover:bg-pine-50 hover:text-bark-600"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-.7 12a2 2 0 0 1-2 1.9H9.7a2 2 0 0 1-2-1.9L7 7" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center rounded-xl border border-pine-200">
                      <button
                        type="button"
                        onClick={() => setQty(item.variantId, item.qty - 1)}
                        aria-label="Уменьшить количество"
                        className="px-3 py-1.5 text-pine-700 hover:bg-pine-50"
                      >
                        −
                      </button>
                      <span className="min-w-8 text-center text-sm font-semibold" aria-live="polite">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(item.variantId, item.qty + 1)}
                        disabled={item.qty >= item.maxQty}
                        aria-label="Увеличить количество"
                        className="px-3 py-1.5 text-pine-700 hover:bg-pine-50 disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-bold text-pine-900">{formatPrice(item.price * item.qty)}</p>
                  </div>
                  {item.qty >= item.maxQty && (
                    <p className="mt-1.5 text-xs text-bark-500">
                      Больше нет в наличии — о крупной партии спросите в WhatsApp
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <aside className="card h-fit p-6" aria-label="Итог заказа">
            <div className="flex items-baseline justify-between">
              <p className="text-pine-700">
                {totalCount} {plural(totalCount, "растение", "растения", "растений")}
              </p>
              <p className="text-2xl font-bold text-pine-900">{formatPrice(totalAmount)}</p>
            </div>
            <p className="mt-2 text-xs text-pine-500">
              Стоимость доставки рассчитаем при подтверждении заказа
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link href="/checkout" className="btn-primary py-3.5">Оформить заказ</Link>
              <a
                href={whatsappHref(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-3.5"
              >
                Заказать через WhatsApp
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

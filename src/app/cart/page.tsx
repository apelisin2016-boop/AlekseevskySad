"use client";

import Link from "next/link";
import { PlantShot } from "@/components/catalog/PlantShot";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice, plural } from "@/lib/format";
import { SITE_CONFIG, telHref } from "@/lib/site";

function Stepper({
  qty,
  max,
  onChange,
}: {
  qty: number;
  max: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center rounded-[2px] border border-hair">
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        aria-label="Уменьшить количество"
        className="px-3 py-1.5 text-mut transition-colors duration-500 ease-expo hover:text-jade"
      >
        &minus;
      </button>
      <span className="num min-w-8 text-center text-sm" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        disabled={qty >= max}
        aria-label="Увеличить количество"
        className="px-3 py-1.5 text-mut transition-colors duration-500 ease-expo hover:text-jade disabled:opacity-40 disabled:hover:text-mut"
      >
        +
      </button>
    </div>
  );
}

export default function CartPage() {
  const { items, ready, totalCount, totalAmount, setQty, removeItem } = useCart();

  return (
    <div className="container-page pb-[110px] pt-16">
      <Label>Заказ</Label>
      <h1 className="h1 mt-[18px]">Корзина</h1>

      {!ready ? (
        <p className="mt-8 text-mut">Загружаем корзину…</p>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-[3px] border border-dashed border-hair px-[30px] py-14 text-center">
          <h2 className="text-xl font-light">В корзине пока пусто</h2>
          <p className="mx-auto mt-2.5 max-w-[44ch] text-[15px] text-mut">
            Загляните в каталог — сезонные растения разбирают быстро.
          </p>
          <Button variant="jade" href="/catalog" className="mt-[22px]">
            Перейти в каталог
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 show:grid-cols-[1fr_340px] show:items-start">
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.variantId} className="card flex gap-4 p-4">
                <Link
                  href={`/product/${item.productSlug}`}
                  className="w-24 shrink-0 overflow-hidden rounded-[2px]"
                >
                  <PlantShot
                    src={item.image || undefined}
                    alt=""
                    sizes="96px"
                    className="aspect-[4/5]"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/product/${item.productSlug}`}
                        className="leading-snug transition-colors duration-500 ease-expo hover:text-jade"
                      >
                        {item.productName}
                      </Link>
                      <p className="num mt-1 text-[13px] text-mut">{item.variantLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.variantId)}
                      aria-label={`Удалить ${item.productName}`}
                      className="p-1.5 text-dim transition-colors duration-500 ease-expo hover:text-jade"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-.7 12a2 2 0 0 1-2 1.9H9.7a2 2 0 0 1-2-1.9L7 7"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                    <Stepper
                      qty={item.qty}
                      max={item.maxQty}
                      onChange={(next) => setQty(item.variantId, next)}
                    />
                    <p className="num text-[17px] font-light">
                      {formatPrice(item.price * item.qty)}
                    </p>
                  </div>

                  {item.qty >= item.maxQty && (
                    <p className="mt-2 text-xs text-warn">
                      Больше этого количества уточняйте{" "}
                      <a href={telHref()} className="underline underline-offset-2">
                        по телефону
                      </a>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <aside className="card h-fit p-6" aria-label="Итог заказа">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[13px] text-mut">
                <span className="num">{totalCount}</span>{" "}
                {plural(totalCount, "растение", "растения", "растений")}
              </p>
              <p className="num text-price font-extralight">{formatPrice(totalAmount)}</p>
            </div>
            <p className="mt-3 text-xs text-dim">
              Стоимость доставки рассчитаем при подтверждении заказа.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <Button variant="jade" wide href="/checkout">
                Оформить заказ
              </Button>
              <Button
                wide
                href={SITE_CONFIG.contacts.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Заказать через ВК
              </Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { DELIVERY_METHODS, type DeliveryMethod, type PaymentMethod } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

// Опция-радио в стиле системы: выбранная заливается нефритом, как переключатель
// размера в BuyPanel. Радио настоящее — клавиатура и скринридер работают (§10).
function Choice({
  name,
  value,
  checked,
  onSelect,
  title,
  hint,
}: {
  name: string;
  value: string;
  checked: boolean;
  onSelect: () => void;
  title: string;
  hint?: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-[2px] border p-3.5 transition-all duration-500 ease-expo ${
        checked ? "border-jade bg-jade/10" : "border-hair bg-surface-1 hover:border-jade/50"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        className="mt-1 h-3.5 w-3.5 shrink-0 accent-jade"
      />
      <span>
        <span className={`block text-sm ${checked ? "text-fg" : "text-fg"}`}>{title}</span>
        {hint && <span className="mt-0.5 block text-xs text-mut">{hint}</span>}
      </span>
    </label>
  );
}

function Field({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
      </label>
      {children}
    </div>
  );
}

export function CheckoutForm({ paymentsEnabled }: { paymentsEnabled: boolean }) {
  const { items, ready, totalAmount, clear } = useCart();
  const router = useRouter();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("pickup");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("on_receive");
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const paymentOptions: { value: PaymentMethod; label: string; hint: string }[] = [
    {
      value: "on_receive",
      label: "Оплата при получении",
      hint: "Наличными или картой при самовывозе / доставке",
    },
    ...(paymentsEnabled
      ? [
          {
            value: "online" as PaymentMethod,
            label: "Онлайн-оплата",
            hint: "Банковская карта или СБП — перейдёте на страницу оплаты",
          },
        ]
      : []),
    {
      value: "vk",
      label: "Согласовать в ВК",
      hint: "Напишем вам в сообщения ВКонтакте и всё подтвердим",
    },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          deliveryMethod,
          address: deliveryMethod === "pickup" ? "" : address,
          paymentMethod,
          comment,
          items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Не удалось оформить заказ");
        return;
      }

      if (paymentMethod === "vk") {
        window.open(site.vkUrl, "_blank", "noopener");
      }

      clear();

      if (data.paymentUrl) {
        // онлайн-оплата: уводим на страницу провайдера
        window.location.href = data.paymentUrl;
        return;
      }
      router.push(`/checkout/success?number=${encodeURIComponent(data.orderNumber)}`);
    } catch {
      setError("Ошибка сети. Проверьте соединение и попробуйте ещё раз.");
    } finally {
      setSubmitting(false);
    }
  }

  if (ready && items.length === 0) {
    return (
      <div className="mt-8 rounded-[3px] border border-dashed border-hair px-[30px] py-14 text-center">
        <h2 className="text-xl font-light">Корзина пуста</h2>
        <p className="mx-auto mt-2.5 max-w-[44ch] text-[15px] text-mut">
          Добавьте растения из каталога — и вернётесь сюда.
        </p>
        <Button variant="jade" href="/catalog" className="mt-[22px]">
          В каталог
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-8 show:grid-cols-[1fr_340px] show:items-start">
      <div className="space-y-6">
        <section className="card p-6">
          <h2 className="h3 mb-5">Контакты</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="co-name" label="Имя *">
              <input
                id="co-name"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                autoComplete="name"
                className="input"
              />
            </Field>
            <Field id="co-phone" label="Телефон *">
              <input
                id="co-phone"
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (___) ___-__-__"
                autoComplete="tel"
                className="input num"
              />
            </Field>
            <Field id="co-email" label="E-mail (для чека онлайн-оплаты)" className="sm:col-span-2">
              <input
                id="co-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="input"
              />
            </Field>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="h3 mb-5">Получение</h2>
          <div className="space-y-2.5" role="radiogroup" aria-label="Способ получения">
            {(Object.entries(DELIVERY_METHODS) as [DeliveryMethod, string][]).map(
              ([value, label]) => (
                <Choice
                  key={value}
                  name="delivery"
                  value={value}
                  checked={deliveryMethod === value}
                  onSelect={() => setDeliveryMethod(value)}
                  title={label}
                />
              ),
            )}
          </div>

          {deliveryMethod === "pickup" ? (
            <p className="mt-4 text-sm text-mut">
              {site.address} · {site.workHours}
            </p>
          ) : (
            <div className="mt-5">
              <Field id="co-address" label="Адрес доставки *">
                <input
                  id="co-address"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Город / посёлок, улица, дом"
                  autoComplete="street-address"
                  className="input"
                />
              </Field>
              <p className="mt-2 text-xs text-dim">
                Стоимость доставки зависит от адреса и объёма — согласуем при подтверждении.
              </p>
            </div>
          )}
        </section>

        <section className="card p-6">
          <h2 className="h3 mb-5">Оплата</h2>
          <div className="space-y-2.5" role="radiogroup" aria-label="Способ оплаты">
            {paymentOptions.map((opt) => (
              <Choice
                key={opt.value}
                name="payment"
                value={opt.value}
                checked={paymentMethod === opt.value}
                onSelect={() => setPaymentMethod(opt.value)}
                title={opt.label}
                hint={opt.hint}
              />
            ))}
          </div>
          <div className="mt-5">
            <Field id="co-comment" label="Комментарий к заказу">
              <textarea
                id="co-comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Например: нужна помощь с посадкой"
                className="input resize-y"
              />
            </Field>
          </div>
        </section>
      </div>

      <aside className="card h-fit p-6" aria-label="Состав заказа">
        <Label>Ваш заказ</Label>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((i) => (
            <li key={i.variantId} className="flex justify-between gap-3">
              <span>
                {i.productName}
                <span className="num mt-0.5 block text-xs text-mut">
                  {i.variantLabel} × {i.qty}
                </span>
              </span>
              <span className="num shrink-0">{formatPrice(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-baseline justify-between border-t border-hair-soft pt-4">
          <span className="text-[13px] text-mut">Итого</span>
          <span className="num text-price font-extralight">{formatPrice(totalAmount)}</span>
        </div>

        {/* Красного в системе нет: единственный сигнальный цвет — --warn. */}
        {error && (
          <p
            role="alert"
            className="mt-4 rounded-[2px] border border-warn/30 bg-warn/10 p-3 text-sm text-warn"
          >
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="jade"
          wide
          disabled={submitting || !ready}
          className="mt-5"
        >
          {submitting ? "Оформляем…" : "Подтвердить заказ"}
        </Button>

        <p className="mt-3 text-xs leading-relaxed text-dim">
          Нажимая кнопку, вы соглашаетесь на обработку персональных данных для выполнения
          заказа.
        </p>
      </aside>
    </form>
  );
}

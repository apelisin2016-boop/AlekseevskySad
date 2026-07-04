"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { DELIVERY_METHODS, type DeliveryMethod, type PaymentMethod } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { site, whatsappHref } from "@/lib/site";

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
      ? [{
          value: "online" as PaymentMethod,
          label: "Онлайн-оплата",
          hint: "Банковская карта или СБП — перейдёте на страницу оплаты",
        }]
      : []),
    {
      value: "whatsapp",
      label: "Согласовать в WhatsApp",
      hint: "Отправим состав заказа в чат, менеджер всё подтвердит",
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

      if (paymentMethod === "whatsapp") {
        const text =
          `Здравствуйте! Оформил(а) заказ №${data.orderNumber} на сайте:\n` +
          items.map((i) => `• ${i.productName}, ${i.variantLabel} — ${i.qty} шт.`).join("\n") +
          `\nИтого: ${formatPrice(data.totalAmount)}. Меня зовут ${customerName}.`;
        window.open(whatsappHref(text), "_blank", "noopener");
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
      <div className="card mt-8 p-8 text-center">
        <p className="text-pine-700">Корзина пуста — добавьте растения из каталога</p>
        <Link href="/catalog" className="btn-primary mt-5">В каталог</Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-8">
        <section className="card p-5 sm:p-6">
          <h2 className="mb-4 font-serif text-xl font-bold text-pine-900">Контакты</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="co-name" className="label">Имя *</label>
              <input
                id="co-name"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                autoComplete="name"
                className="input"
              />
            </div>
            <div>
              <label htmlFor="co-phone" className="label">Телефон *</label>
              <input
                id="co-phone"
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (___) ___-__-__"
                autoComplete="tel"
                className="input"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-email" className="label">E-mail (для чека онлайн-оплаты)</label>
              <input
                id="co-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="input"
              />
            </div>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="mb-4 font-serif text-xl font-bold text-pine-900">Получение</h2>
          <div className="space-y-2.5" role="radiogroup" aria-label="Способ получения">
            {(Object.entries(DELIVERY_METHODS) as [DeliveryMethod, string][]).map(([value, label]) => (
              <label
                key={value}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition-colors ${
                  deliveryMethod === value
                    ? "border-pine-600 bg-pine-50"
                    : "border-pine-200 bg-white hover:border-pine-400"
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value={value}
                  checked={deliveryMethod === value}
                  onChange={() => setDeliveryMethod(value)}
                  className="h-4 w-4 accent-pine-700"
                />
                <span className="text-sm font-medium text-pine-900">{label}</span>
              </label>
            ))}
          </div>
          {deliveryMethod === "pickup" ? (
            <p className="mt-3 text-sm text-pine-600">
              {site.address} · {site.workHours}
            </p>
          ) : (
            <div className="mt-4">
              <label htmlFor="co-address" className="label">Адрес доставки *</label>
              <input
                id="co-address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Город / посёлок, улица, дом"
                autoComplete="street-address"
                className="input"
              />
              <p className="mt-2 text-xs text-pine-500">
                Стоимость доставки зависит от адреса и объёма — согласуем при подтверждении.
              </p>
            </div>
          )}
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="mb-4 font-serif text-xl font-bold text-pine-900">Оплата</h2>
          <div className="space-y-2.5" role="radiogroup" aria-label="Способ оплаты">
            {paymentOptions.map((opt) => (
              <label
                key={opt.value}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                  paymentMethod === opt.value
                    ? "border-pine-600 bg-pine-50"
                    : "border-pine-200 bg-white hover:border-pine-400"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={opt.value}
                  checked={paymentMethod === opt.value}
                  onChange={() => setPaymentMethod(opt.value)}
                  className="mt-0.5 h-4 w-4 accent-pine-700"
                />
                <span>
                  <span className="block text-sm font-medium text-pine-900">{opt.label}</span>
                  <span className="block text-xs text-pine-500">{opt.hint}</span>
                </span>
              </label>
            ))}
          </div>
          <div className="mt-4">
            <label htmlFor="co-comment" className="label">Комментарий к заказу</label>
            <textarea
              id="co-comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Например: нужна помощь с посадкой"
              className="input resize-y"
            />
          </div>
        </section>
      </div>

      <aside className="card h-fit p-6" aria-label="Состав заказа">
        <h2 className="font-serif text-lg font-bold text-pine-900">Ваш заказ</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((i) => (
            <li key={i.variantId} className="flex justify-between gap-3">
              <span className="text-pine-800">
                {i.productName}
                <span className="block text-xs text-pine-500">
                  {i.variantLabel} × {i.qty}
                </span>
              </span>
              <span className="shrink-0 font-semibold text-pine-900">
                {formatPrice(i.price * i.qty)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-baseline justify-between border-t border-pine-100 pt-4">
          <span className="text-pine-700">Итого</span>
          <span className="text-2xl font-bold text-pine-900">{formatPrice(totalAmount)}</span>
        </div>
        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">
            {error}
          </p>
        )}
        <button type="submit" disabled={submitting || !ready} className="btn-primary mt-5 w-full py-3.5">
          {submitting ? "Оформляем…" : "Подтвердить заказ"}
        </button>
        <p className="mt-3 text-xs leading-relaxed text-pine-500">
          Нажимая кнопку, вы соглашаетесь на обработку персональных данных для
          выполнения заказа.
        </p>
      </aside>
    </form>
  );
}

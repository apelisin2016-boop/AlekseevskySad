"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { DELIVERY_METHODS, type DeliveryMethod, type PaymentMethod } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { site, telegramHref } from "@/lib/site";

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
      value: "telegram",
      label: "Согласовать в Telegram",
      hint: "После оформления откроем чат — подтвердим заказ и оплату",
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

      if (paymentMethod === "telegram") {
        // Telegram не поддерживает предзаполнение текста в личный чат —
        // просто открываем чат питомника, заказ уже сохранён на сайте.
        window.open(telegramHref(), "_blank", "noopener");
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
      <div className="oz-empty" style={{ marginTop: "32px" }}>
        <h3>Корзина пуста</h3>
        <p>Добавьте растения из каталога — тогда можно оформить заказ.</p>
        <Link href="/catalog" className="o-btn o-btn--jade">В каталог</Link>
      </div>
    );
  }

  const fieldSection = (title: string, children: React.ReactNode) => (
    <section className="oz-contacts-card">
      <h2 className="oz-sec-h2" style={{ margin: "0 0 18px", fontSize: "20px" }}>{title}</h2>
      {children}
    </section>
  );

  return (
    <form onSubmit={handleSubmit} className="oz-cart" style={{ marginTop: "32px" }}>
      <div style={{ display: "grid", gap: "20px" }}>
        {fieldSection(
          "Контакты",
          <div className="oz-lead" style={{ gridTemplateColumns: "1fr 1fr", display: "grid", gap: "16px" }}>
            <div>
              <label htmlFor="co-name" className="o-field-label">Имя</label>
              <input id="co-name" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} autoComplete="name" className="o-input" />
            </div>
            <div>
              <label htmlFor="co-phone" className="o-field-label">Телефон</label>
              <input id="co-phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+7 (___) ___-__-__" autoComplete="tel" className="o-input" />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="co-email" className="o-field-label">E-mail (для чека онлайн-оплаты)</label>
              <input id="co-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="o-input" />
            </div>
          </div>
        )}

        {fieldSection(
          "Получение",
          <>
            <div style={{ display: "grid", gap: "10px" }} role="radiogroup" aria-label="Способ получения">
              {(Object.entries(DELIVERY_METHODS) as [DeliveryMethod, string][]).map(([value, label]) => (
                <label key={value} className={`oz-radio ${deliveryMethod === value ? "sel" : ""}`}>
                  <input type="radio" name="delivery" value={value} checked={deliveryMethod === value} onChange={() => setDeliveryMethod(value)} />
                  <span style={{ fontSize: "14px" }}>{label}</span>
                </label>
              ))}
            </div>
            {deliveryMethod === "pickup" ? (
              <p className="oz-note-sign" style={{ marginTop: "12px" }}>{site.address} · {site.workHours}</p>
            ) : (
              <div style={{ marginTop: "16px" }}>
                <label htmlFor="co-address" className="o-field-label">Адрес доставки</label>
                <input id="co-address" required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Город / посёлок, улица, дом" autoComplete="street-address" className="o-input" />
                <p className="oz-note-sign" style={{ marginTop: "8px" }}>Стоимость доставки согласуем при подтверждении.</p>
              </div>
            )}
          </>
        )}

        {fieldSection(
          "Оплата",
          <>
            <div style={{ display: "grid", gap: "10px" }} role="radiogroup" aria-label="Способ оплаты">
              {paymentOptions.map((opt) => (
                <label key={opt.value} className={`oz-radio ${paymentMethod === opt.value ? "sel" : ""}`}>
                  <input type="radio" name="payment" value={opt.value} checked={paymentMethod === opt.value} onChange={() => setPaymentMethod(opt.value)} />
                  <span style={{ fontSize: "14px" }}>{opt.label}<small>{opt.hint}</small></span>
                </label>
              ))}
            </div>
            <div style={{ marginTop: "16px" }}>
              <label htmlFor="co-comment" className="o-field-label">Комментарий к заказу</label>
              <textarea id="co-comment" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Например: нужна помощь с посадкой" className="o-input" style={{ resize: "vertical" }} />
            </div>
          </>
        )}
      </div>

      <aside className="oz-aside" aria-label="Состав заказа">
        <h2 className="lab" style={{ marginBottom: "16px" }}>Ваш заказ</h2>
        <ul style={{ display: "grid", gap: "12px", listStyle: "none" }}>
          {items.map((i) => (
            <li key={i.variantId} className="oz-summary-row" style={{ padding: 0, alignItems: "flex-start" }}>
              <span className="text-mut" style={{ fontSize: "13px" }}>
                {i.productName}
                <small style={{ display: "block", color: "var(--dim)" }}>{i.variantLabel} × {i.qty}</small>
              </span>
              <span className="num" style={{ whiteSpace: "nowrap" }}>{formatPrice(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="oz-summary-row total">
          <span className="text-mut">Итого</span>
          <b className="num">{formatPrice(totalAmount)}</b>
        </div>
        {error && <p role="alert" className="oz-formerr" style={{ marginTop: "14px" }}>{error}</p>}
        <button type="submit" disabled={submitting || !ready} className="o-btn o-btn--jade o-btn--wide" style={{ marginTop: "18px" }}>
          {submitting ? "Оформляем…" : "Подтвердить заказ"}
        </button>
        <p className="oz-note-sign" style={{ marginTop: "12px" }}>
          Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
        </p>
      </aside>
    </form>
  );
}

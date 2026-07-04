import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDateTime, formatPrice } from "@/lib/format";
import {
  DELIVERY_METHODS,
  ORDER_STATUSES,
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
  type DeliveryMethod,
  type OrderStatus,
  type PaymentMethod,
  type PaymentStatus,
} from "@/lib/constants";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/admin/StatusBadge";
import { updateOrderStatus, updatePaymentStatus } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { productVariant: { include: { product: true } } } } },
  });
  if (!order) notFound();

  const phoneDigits = order.phone.replace(/[^\d+]/g, "");

  return (
    <div>
      <Link href="/admin/orders" className="text-sm text-pine-500 hover:text-pine-800">
        ← Ко всем заказам
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="font-serif text-2xl font-bold text-pine-900">Заказ {order.number}</h1>
        <OrderStatusBadge status={order.status as OrderStatus} />
        <PaymentStatusBadge status={order.paymentStatus as PaymentStatus} />
      </div>
      <p className="mt-1 text-sm text-pine-500">{formatDateTime(order.createdAt)}</p>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {/* Клиент */}
        <section className="card p-5">
          <h2 className="mb-3 font-serif text-lg font-bold text-pine-900">Клиент</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-pine-500">Имя</dt>
              <dd className="font-medium text-pine-900">{order.customerName}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-pine-500">Телефон</dt>
              <dd>
                <a href={`tel:${phoneDigits}`} className="font-medium text-pine-800 underline">
                  {order.phone}
                </a>
              </dd>
            </div>
            {order.email && (
              <div className="flex justify-between gap-3">
                <dt className="text-pine-500">E-mail</dt>
                <dd className="font-medium text-pine-900">{order.email}</dd>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <dt className="text-pine-500">Получение</dt>
              <dd className="font-medium text-pine-900">
                {DELIVERY_METHODS[order.deliveryMethod as DeliveryMethod] ?? order.deliveryMethod}
              </dd>
            </div>
            {order.address && (
              <div className="flex justify-between gap-3">
                <dt className="text-pine-500">Адрес</dt>
                <dd className="text-right font-medium text-pine-900">{order.address}</dd>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <dt className="text-pine-500">Оплата</dt>
              <dd className="font-medium text-pine-900">
                {PAYMENT_METHODS[order.paymentMethod as PaymentMethod] ?? order.paymentMethod}
              </dd>
            </div>
            {order.comment && (
              <div>
                <dt className="text-pine-500">Комментарий</dt>
                <dd className="mt-1 rounded-lg bg-cream-200/60 p-2.5 text-pine-900">{order.comment}</dd>
              </div>
            )}
          </dl>
          <div className="mt-4 flex gap-2">
            <a href={`tel:${phoneDigits}`} className="btn-primary flex-1 py-2.5 text-sm">Позвонить</a>
            <a
              href={`https://wa.me/${phoneDigits.replace("+", "")}?text=${encodeURIComponent(`Здравствуйте, ${order.customerName}! Это питомник «Алексеевский сад», по вашему заказу ${order.number}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp flex-1 py-2.5 text-sm"
            >
              WhatsApp
            </a>
          </div>
        </section>

        {/* Статусы */}
        <section className="card p-5">
          <h2 className="mb-3 font-serif text-lg font-bold text-pine-900">Статусы</h2>
          <form action={updateOrderStatus} className="flex items-end gap-2">
            <input type="hidden" name="id" value={order.id} />
            <div className="flex-1">
              <label htmlFor="order-status" className="label">Статус заказа</label>
              <select id="order-status" name="status" defaultValue={order.status} className="input">
                {Object.entries(ORDER_STATUSES).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-primary px-4 py-2.5 text-sm">OK</button>
          </form>
          <p className="mt-2 text-xs text-pine-500">
            При отмене заказа растения автоматически вернутся на склад.
          </p>
          <form action={updatePaymentStatus} className="mt-4 flex items-end gap-2">
            <input type="hidden" name="id" value={order.id} />
            <div className="flex-1">
              <label htmlFor="payment-status" className="label">Статус оплаты</label>
              <select id="payment-status" name="paymentStatus" defaultValue={order.paymentStatus} className="input">
                {Object.entries(PAYMENT_STATUSES).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-primary px-4 py-2.5 text-sm">OK</button>
          </form>
          {order.paymentId && (
            <p className="mt-3 break-all text-xs text-pine-400">
              ID платежа: {order.paymentId}
            </p>
          )}
        </section>
      </div>

      {/* Состав */}
      <section className="card mt-5 p-5">
        <h2 className="mb-3 font-serif text-lg font-bold text-pine-900">Состав заказа</h2>
        <ul className="divide-y divide-pine-100">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-3 text-sm">
              <div className="min-w-0">
                {item.productVariant ? (
                  <Link
                    href={`/admin/products/${item.productVariant.productId}`}
                    className="font-medium text-pine-900 hover:text-pine-700"
                  >
                    {item.productName}
                  </Link>
                ) : (
                  <span className="font-medium text-pine-900">{item.productName}</span>
                )}
                <p className="text-xs text-pine-500">{item.variantLabel}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-semibold text-pine-900">
                  {item.qty} × {formatPrice(item.priceAtOrder)}
                </p>
                <p className="text-xs text-pine-500">{formatPrice(item.qty * item.priceAtOrder)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-pine-100 pt-3 text-right text-lg font-bold text-pine-900">
          Итого: {formatPrice(order.totalAmount)}
        </p>
      </section>
    </div>
  );
}

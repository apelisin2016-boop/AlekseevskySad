import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDateTime, formatPrice } from "@/lib/format";
import { ORDER_STATUSES, type OrderStatus, type PaymentStatus } from "@/lib/constants";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const filter = status && status in ORDER_STATUSES ? status : undefined;

  const orders = await prisma.order.findMany({
    where: filter ? { status: filter } : undefined,
    orderBy: { createdAt: "desc" },
    include: { items: true },
    take: 100,
  });

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-pine-900">Заказы</h1>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href="/admin/orders"
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${
            !filter ? "bg-pine-700 text-cream-50" : "bg-white text-pine-800 hover:bg-pine-50"
          }`}
        >
          Все
        </Link>
        {(Object.entries(ORDER_STATUSES) as [OrderStatus, string][]).map(([key, label]) => (
          <Link
            key={key}
            href={`/admin/orders?status=${key}`}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${
              filter === key ? "bg-pine-700 text-cream-50" : "bg-white text-pine-800 hover:bg-pine-50"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      <ul className="mt-5 space-y-2">
        {orders.map((o) => (
          <li key={o.id}>
            <Link
              href={`/admin/orders/${o.id}`}
              className="card flex items-center justify-between gap-3 p-4 transition-shadow hover:shadow-soft"
            >
              <div className="min-w-0">
                <p className="font-semibold text-pine-900">
                  {o.number}
                  <span className="ml-2 font-normal text-pine-500">{o.customerName}</span>
                </p>
                <p className="mt-0.5 text-xs text-pine-500">
                  {formatDateTime(o.createdAt)} · {o.items.length} поз. · {o.phone}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <p className="font-bold text-pine-900">{formatPrice(o.totalAmount)}</p>
                <div className="flex gap-1">
                  <OrderStatusBadge status={o.status as OrderStatus} />
                  <PaymentStatusBadge status={o.paymentStatus as PaymentStatus} />
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {orders.length === 0 && (
        <p className="card mt-5 p-6 text-center text-sm text-pine-500">
          Заказов с таким статусом нет
        </p>
      )}
    </div>
  );
}

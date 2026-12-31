import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDateTime, formatPrice } from "@/lib/format";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/constants";
import { OrderStatusBadge } from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [newOrders, newLeads, zeroStock, recentOrders] = await Promise.all([
    prisma.order.count({ where: { status: "new" } }),
    prisma.lead.count({ where: { status: "new" } }),
    prisma.productVariant.findMany({
      where: { stockQty: { lte: 0 }, product: { published: true } },
      include: { product: { select: { nameRu: true, id: true } } },
      take: 10,
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { items: true },
    }),
  ]);

  const tiles = [
    { label: "Новые заказы", value: newOrders, href: "/admin/orders?status=new", accent: newOrders > 0 },
    { label: "Новые заявки", value: newLeads, href: "/admin/leads", accent: newLeads > 0 },
    { label: "Нулевые остатки", value: zeroStock.length, href: "/admin/products", accent: false },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-pine-900">Сводка</h1>
      <Link href="/admin/marketing" className="mt-3 inline-block font-bold text-pine-900 underline">
        ВКонтакте · подписчики и статистика постов
      </Link>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="card p-4 transition-shadow hover:shadow-soft">
            <p className={`text-3xl font-bold ${t.accent ? "text-gold-600" : "text-pine-900"}`}>
              {t.value}
            </p>
            <p className="mt-1 text-xs font-medium text-pine-600 sm:text-sm">{t.label}</p>
          </Link>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-pine-900">Последние заказы</h2>
        {recentOrders.length === 0 ? (
          <p className="card p-5 text-sm text-pine-500">Заказов пока нет</p>
        ) : (
          <ul className="space-y-2">
            {recentOrders.map((o) => (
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
                      {formatDateTime(o.createdAt)} · {o.items.length} поз.
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-bold text-pine-900">{formatPrice(o.totalAmount)}</p>
                    <OrderStatusBadge status={o.status as OrderStatus} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {zeroStock.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-bold text-pine-900">
            Закончились на складе
          </h2>
          <ul className="card divide-y divide-pine-100">
            {zeroStock.map((v) => (
              <li key={v.id}>
                <Link
                  href={`/admin/products/${v.product.id}`}
                  className="flex items-center justify-between gap-3 p-3.5 text-sm hover:bg-pine-50"
                >
                  <span className="text-pine-900">
                    {v.product.nameRu}
                    <span className="ml-1.5 text-pine-500">({v.label})</span>
                  </span>
                  <span className="badge bg-red-100 text-red-800">0 шт.</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

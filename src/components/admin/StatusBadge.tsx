import {
  LEAD_STATUSES,
  ORDER_STATUSES,
  PAYMENT_STATUSES,
  type LeadStatus,
  type OrderStatus,
  type PaymentStatus,
} from "@/lib/constants";

const orderColors: Record<OrderStatus, string> = {
  new: "bg-gold-300/60 text-bark-800",
  confirmed: "bg-blue-100 text-blue-800",
  processing: "bg-pine-100 text-pine-800",
  done: "bg-pine-200 text-pine-900",
  cancelled: "bg-red-100 text-red-800",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`badge ${orderColors[status] ?? "bg-pine-100 text-pine-800"}`}>
      {ORDER_STATUSES[status] ?? status}
    </span>
  );
}

const paymentColors: Record<PaymentStatus, string> = {
  pending: "bg-cream-300 text-bark-800",
  paid: "bg-pine-200 text-pine-900",
  failed: "bg-red-100 text-red-800",
  refunded: "bg-blue-100 text-blue-800",
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={`badge ${paymentColors[status] ?? "bg-pine-100 text-pine-800"}`}>
      {PAYMENT_STATUSES[status] ?? status}
    </span>
  );
}

const leadColors: Record<LeadStatus, string> = {
  new: "bg-gold-300/60 text-bark-800",
  in_progress: "bg-blue-100 text-blue-800",
  done: "bg-pine-200 text-pine-900",
};

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span className={`badge ${leadColors[status] ?? "bg-pine-100 text-pine-800"}`}>
      {LEAD_STATUSES[status] ?? status}
    </span>
  );
}

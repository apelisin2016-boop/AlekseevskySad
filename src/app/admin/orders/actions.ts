"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-auth";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  if (!(status in ORDER_STATUSES)) throw new Error("Неизвестный статус");

  const order = await prisma.order.findUniqueOrThrow({
    where: { id },
    include: { items: true },
  });

  // При отмене заказа возвращаем товары на склад (один раз)
  if (status === "cancelled" && order.status !== "cancelled") {
    await prisma.$transaction(async (tx) => {
      for (const item of order.items) {
        if (item.productVariantId) {
          await tx.productVariant.update({
            where: { id: item.productVariantId },
            data: { stockQty: { increment: item.qty } },
          });
        }
      }
      await tx.order.update({ where: { id }, data: { status } });
    });
  } else if (order.status === "cancelled" && status !== "cancelled") {
    // Возврат из отмены — снова списываем
    await prisma.$transaction(async (tx) => {
      for (const item of order.items) {
        if (item.productVariantId) {
          await tx.productVariant.update({
            where: { id: item.productVariantId },
            data: { stockQty: { decrement: item.qty } },
          });
        }
      }
      await tx.order.update({ where: { id }, data: { status } });
    });
  } else {
    await prisma.order.update({ where: { id }, data: { status } });
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin");
  revalidatePath("/catalog");
}

export async function updatePaymentStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const paymentStatus = String(formData.get("paymentStatus"));
  if (!(paymentStatus in PAYMENT_STATUSES)) throw new Error("Неизвестный статус оплаты");
  await prisma.order.update({ where: { id }, data: { paymentStatus } });
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
}

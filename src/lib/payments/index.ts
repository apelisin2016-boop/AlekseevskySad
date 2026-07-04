import { prisma } from "@/lib/prisma";
import { site } from "@/lib/site";
import type { PaymentProvider } from "./provider";
import { YooKassaProvider } from "./yookassa";

export function paymentsEnabled(): boolean {
  return process.env.PAYMENTS_ENABLED === "true";
}

export function getPaymentProvider(): PaymentProvider {
  const name = process.env.PAYMENT_PROVIDER ?? "yookassa";
  switch (name) {
    case "yookassa":
      return new YooKassaProvider();
    // сюда добавляются новые провайдеры: "tinkoff", "sbp", ...
    default:
      throw new Error(`Неизвестный платёжный провайдер: ${name}`);
  }
}

// Создаёт платёж у провайдера для существующего заказа
// и возвращает URL страницы оплаты.
export async function createPaymentForOrder(orderId: string): Promise<string | null> {
  if (!paymentsEnabled()) return null;

  const order = await prisma.order.findUniqueOrThrow({ where: { id: orderId } });
  const provider = getPaymentProvider();

  const result = await provider.createPayment({
    orderId: order.id,
    orderNumber: order.number,
    amount: order.totalAmount,
    description: `Заказ ${order.number} — питомник «Алексеевский сад»`,
    customerEmail: order.email || undefined,
    customerPhone: order.phone,
    returnUrl: `${site.url}/checkout/success?number=${encodeURIComponent(order.number)}`,
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { paymentId: result.paymentId },
  });

  return result.confirmationUrl;
}

// Обновляет статус оплаты заказа по уведомлению провайдера
export async function applyPaymentStatus(paymentId: string, status: "succeeded" | "canceled") {
  const order = await prisma.order.findFirst({ where: { paymentId } });
  if (!order) return;

  if (status === "succeeded" && order.paymentStatus !== "paid") {
    await prisma.order.update({
      where: { id: order.id },
      data: {
        paymentStatus: "paid",
        // оплаченный новый заказ сразу считаем подтверждённым
        status: order.status === "new" ? "confirmed" : order.status,
      },
    });
  } else if (status === "canceled" && order.paymentStatus === "pending") {
    await prisma.order.update({
      where: { id: order.id },
      data: { paymentStatus: "failed" },
    });
  }
}

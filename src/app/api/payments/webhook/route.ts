import { NextResponse } from "next/server";
import { applyPaymentStatus, getPaymentProvider, paymentsEnabled } from "@/lib/payments";

// Уведомления платёжного провайдера (для ЮKassa укажите этот URL
// в личном кабинете: https://ваш-домен/api/payments/webhook)
export async function POST(request: Request) {
  if (!paymentsEnabled()) {
    return NextResponse.json({ error: "Платежи отключены" }, { status: 404 });
  }

  try {
    const rawBody = await request.text();
    const provider = getPaymentProvider();
    const result = await provider.parseWebhook(rawBody, request.headers);

    if (result && result.status !== "pending") {
      await applyPaymentStatus(result.paymentId, result.status);
    }
    // Провайдер ждёт 200, иначе будет повторять уведомление
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Payment webhook error:", e);
    return NextResponse.json({ error: "webhook error" }, { status: 500 });
  }
}

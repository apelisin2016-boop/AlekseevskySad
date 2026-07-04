import { NextResponse } from "next/server";
import { createOrder, OrderError } from "@/lib/orders";
import { createPaymentForOrder, paymentsEnabled } from "@/lib/payments";
import { checkoutSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Проверьте поля формы";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  // Онлайн-оплата доступна только при включённом платёжном провайдере
  if (parsed.data.paymentMethod === "online" && !paymentsEnabled()) {
    return NextResponse.json(
      { error: "Онлайн-оплата временно недоступна. Выберите другой способ." },
      { status: 400 }
    );
  }

  try {
    const order = await createOrder(parsed.data);

    let paymentUrl: string | null = null;
    if (order.paymentMethod === "online") {
      paymentUrl = await createPaymentForOrder(order.id);
    }

    return NextResponse.json({
      orderNumber: order.number,
      totalAmount: order.totalAmount,
      paymentUrl,
    });
  } catch (e) {
    if (e instanceof OrderError) {
      return NextResponse.json({ error: e.message }, { status: 409 });
    }
    console.error("Order creation failed:", e);
    return NextResponse.json(
      { error: "Не удалось оформить заказ. Позвоните нам или напишите в WhatsApp." },
      { status: 500 }
    );
  }
}

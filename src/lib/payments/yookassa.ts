import { randomUUID } from "crypto";
import type {
  CreatePaymentParams,
  CreatePaymentResult,
  PaymentProvider,
  PaymentStatusResult,
} from "./provider";

// Интеграция с ЮKassa (https://yookassa.ru/developers/api).
// Ключи берутся из переменных окружения YOOKASSA_SHOP_ID / YOOKASSA_SECRET_KEY.
const API_URL = "https://api.yookassa.ru/v3";

function authHeader(): string {
  const shopId = process.env.YOOKASSA_SHOP_ID;
  const secretKey = process.env.YOOKASSA_SECRET_KEY;
  if (!shopId || !secretKey) {
    throw new Error("ЮKassa: задайте YOOKASSA_SHOP_ID и YOOKASSA_SECRET_KEY в .env");
  }
  return `Basic ${Buffer.from(`${shopId}:${secretKey}`).toString("base64")}`;
}

export class YooKassaProvider implements PaymentProvider {
  readonly name = "yookassa";

  async createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult> {
    const response = await fetch(`${API_URL}/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader(),
        // ключ идемпотентности защищает от двойного платежа при повторе запроса
        "Idempotence-Key": randomUUID(),
      },
      body: JSON.stringify({
        amount: { value: params.amount.toFixed(2), currency: "RUB" },
        capture: true,
        confirmation: { type: "redirect", return_url: params.returnUrl },
        description: params.description.slice(0, 128),
        metadata: { orderId: params.orderId, orderNumber: params.orderNumber },
        receipt: {
          customer: {
            ...(params.customerEmail ? { email: params.customerEmail } : {}),
            ...(params.customerPhone
              ? { phone: params.customerPhone.replace(/[^\d+]/g, "") }
              : {}),
          },
          items: [
            {
              description: params.description.slice(0, 128),
              quantity: "1",
              amount: { value: params.amount.toFixed(2), currency: "RUB" },
              vat_code: 1, // без НДС; уточните ставку под вашу систему налогообложения
            },
          ],
        },
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`ЮKassa: не удалось создать платёж (${response.status}): ${text}`);
    }

    const data = (await response.json()) as {
      id: string;
      confirmation?: { confirmation_url?: string };
    };
    if (!data.confirmation?.confirmation_url) {
      throw new Error("ЮKassa: в ответе нет confirmation_url");
    }
    return { paymentId: data.id, confirmationUrl: data.confirmation.confirmation_url };
  }

  // Уведомления ЮKassa приходят JSON-ом; подписи нет, поэтому статус
  // обязательно перепроверяем прямым запросом к API.
  async parseWebhook(rawBody: string): Promise<PaymentStatusResult | null> {
    let event: { event?: string; object?: { id?: string } };
    try {
      event = JSON.parse(rawBody);
    } catch {
      return null;
    }
    const paymentId = event.object?.id;
    if (!paymentId) return null;

    const response = await fetch(`${API_URL}/payments/${paymentId}`, {
      headers: { Authorization: authHeader() },
    });
    if (!response.ok) return null;

    const payment = (await response.json()) as { id: string; status: string };
    const status =
      payment.status === "succeeded"
        ? "succeeded"
        : payment.status === "canceled"
          ? "canceled"
          : "pending";
    return { paymentId: payment.id, status };
  }
}

// Абстрактный платёжный слой.
//
// Stripe и PayPal в РФ недоступны, поэтому интерфейс рассчитан на российские
// системы: ЮKassa, СБП, Тинькофф Касса. Чтобы добавить провайдера:
//   1) реализуйте интерфейс PaymentProvider,
//   2) зарегистрируйте его в getPaymentProvider() (см. index.ts),
//   3) укажите PAYMENT_PROVIDER=<имя> в .env.

export type CreatePaymentParams = {
  orderId: string;
  orderNumber: string;
  amount: number; // рубли
  description: string;
  customerEmail?: string;
  customerPhone?: string;
  returnUrl: string; // куда вернуть покупателя после оплаты
};

export type CreatePaymentResult = {
  paymentId: string; // id платежа в системе провайдера
  confirmationUrl: string; // страница оплаты, куда редиректим покупателя
};

export type PaymentStatusResult = {
  paymentId: string;
  status: "pending" | "succeeded" | "canceled";
};

export interface PaymentProvider {
  readonly name: string;
  createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult>;
  // Разбор и проверка уведомления (webhook) от провайдера
  parseWebhook(rawBody: string, headers: Headers): Promise<PaymentStatusResult | null>;
}

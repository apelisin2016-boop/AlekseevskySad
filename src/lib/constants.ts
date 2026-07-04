// Словари статусов и способов. В БД хранятся строковые коды —
// это позволяет использовать одну схему для SQLite и PostgreSQL.

export const ORDER_STATUSES = {
  new: "Новый",
  confirmed: "Подтверждён",
  processing: "В работе",
  done: "Выполнен",
  cancelled: "Отменён",
} as const;
export type OrderStatus = keyof typeof ORDER_STATUSES;

export const PAYMENT_STATUSES = {
  pending: "Ожидает оплаты",
  paid: "Оплачен",
  failed: "Ошибка оплаты",
  refunded: "Возврат",
} as const;
export type PaymentStatus = keyof typeof PAYMENT_STATUSES;

export const DELIVERY_METHODS = {
  pickup: "Самовывоз из питомника",
  delivery_city: "Доставка по Череповцу",
  delivery_region: "Доставка по Вологодской области",
} as const;
export type DeliveryMethod = keyof typeof DELIVERY_METHODS;

export const PAYMENT_METHODS = {
  on_receive: "Оплата при получении",
  online: "Онлайн-оплата",
  whatsapp: "Оформить через WhatsApp",
} as const;
export type PaymentMethod = keyof typeof PAYMENT_METHODS;

export const LEAD_STATUSES = {
  new: "Новая",
  in_progress: "В работе",
  done: "Обработана",
} as const;
export type LeadStatus = keyof typeof LEAD_STATUSES;

export const LEAD_SOURCES = {
  form: "Форма на сайте",
  callback: "Обратный звонок",
  whatsapp: "WhatsApp",
} as const;
export type LeadSource = keyof typeof LEAD_SOURCES;

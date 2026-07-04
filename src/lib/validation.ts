import { z } from "zod";

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^[\d\s()+-]{10,18}$/, "Укажите телефон в формате +7 (XXX) XXX-XX-XX");

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Укажите имя").max(120),
  phone: phoneSchema,
  email: z.string().trim().email("Некорректный e-mail").max(200).or(z.literal("")),
  deliveryMethod: z.enum(["pickup", "delivery_city", "delivery_region"]),
  address: z.string().trim().max(500),
  paymentMethod: z.enum(["on_receive", "online", "whatsapp"]),
  comment: z.string().trim().max(2000),
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        qty: z.number().int().min(1).max(999),
      })
    )
    .min(1, "Корзина пуста"),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(120),
  phone: phoneSchema,
  message: z.string().trim().max(2000).optional().default(""),
  source: z.enum(["form", "callback", "whatsapp"]).optional().default("form"),
});
export type LeadInput = z.infer<typeof leadSchema>;

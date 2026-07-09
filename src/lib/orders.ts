import { prisma } from "@/lib/prisma";
import { SITE_CONFIG } from "@/lib/site";
import type { CheckoutInput } from "@/lib/validation";

export class OrderError extends Error {}

function generateOrderNumber(): string {
  const d = new Date();
  const yymm = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AS-${yymm}-${rand}`;
}

// Создание заказа: проверяем наличие, фиксируем цены на момент заказа,
// списываем остатки — всё в одной транзакции.
export async function createOrder(input: CheckoutInput) {
  const needsAddress = input.deliveryMethod !== "pickup";
  if (needsAddress && input.address.length < 5) {
    throw new OrderError("Укажите адрес доставки");
  }

  return prisma.$transaction(async (tx) => {
    const variantIds = input.items.map((i) => i.variantId);
    const variants = await tx.productVariant.findMany({
      where: { id: { in: variantIds } },
      include: { product: true },
    });
    const byId = new Map(variants.map((v) => [v.id, v]));

    let total = 0;
    const orderItems: {
      productVariantId: string;
      productName: string;
      variantLabel: string;
      qty: number;
      priceAtOrder: number;
    }[] = [];

    for (const item of input.items) {
      const variant = byId.get(item.variantId);
      if (!variant) {
        throw new OrderError("Часть товаров уже недоступна. Обновите корзину.");
      }
      if (variant.stockQty < item.qty) {
        throw new OrderError(
          `«${variant.product.nameRu}, ${variant.label}» — уточните наличие такого количества по телефону ${SITE_CONFIG.contacts.phoneDisplay} перед оформлением.`
        );
      }
      total += variant.price * item.qty;
      orderItems.push({
        productVariantId: variant.id,
        productName: variant.product.nameRu,
        variantLabel: variant.label,
        qty: item.qty,
        priceAtOrder: variant.price,
      });
    }

    // Списываем остатки
    for (const item of input.items) {
      await tx.productVariant.update({
        where: { id: item.variantId },
        data: { stockQty: { decrement: item.qty } },
      });
    }

    // Номер заказа: при коллизии уникального индекса пробуем ещё раз
    for (let attempt = 0; attempt < 5; attempt++) {
      const number = generateOrderNumber();
      const exists = await tx.order.findUnique({ where: { number } });
      if (exists) continue;
      return tx.order.create({
        data: {
          number,
          customerName: input.customerName,
          phone: input.phone,
          email: input.email,
          deliveryMethod: input.deliveryMethod,
          address: input.address,
          paymentMethod: input.paymentMethod,
          comment: input.comment,
          totalAmount: total,
          status: "new",
          paymentStatus: "pending",
          items: { create: orderItems },
        },
        include: { items: true },
      });
    }
    throw new OrderError("Не удалось создать заказ, попробуйте ещё раз");
  });
}

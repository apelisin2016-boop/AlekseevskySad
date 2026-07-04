import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { paymentsEnabled } from "@/lib/payments";

export const metadata: Metadata = {
  title: "Оформление заказа",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="font-serif text-3xl font-bold text-pine-900 sm:text-4xl">
        Оформление заказа
      </h1>
      <CheckoutForm paymentsEnabled={paymentsEnabled()} />
    </div>
  );
}

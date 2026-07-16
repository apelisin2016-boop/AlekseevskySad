import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { Label } from "@/components/ui/Label";
import { paymentsEnabled } from "@/lib/payments";

export const metadata: Metadata = {
  title: "Оформление заказа",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-page pb-[110px] pt-16">
      <Label>Шаг 2 из 2</Label>
      <h1 className="h1 mt-[18px]">Оформление заказа</h1>
      <CheckoutForm paymentsEnabled={paymentsEnabled()} />
    </div>
  );
}

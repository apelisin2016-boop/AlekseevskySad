import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { paymentsEnabled } from "@/lib/payments";

export const metadata: Metadata = {
  title: "Оформление заказа",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <section className="oz-ph">
        <div className="o-wrap">
          <span className="lab">Оформление</span>
          <h1 className="oz-ph-h1">Оформление заказа</h1>
        </div>
      </section>
      <section className="oz-sec" style={{ borderTop: 0 }}>
        <div className="o-wrap" style={{ paddingTop: 0 }}>
          <CheckoutForm paymentsEnabled={paymentsEnabled()} />
        </div>
      </section>
    </>
  );
}

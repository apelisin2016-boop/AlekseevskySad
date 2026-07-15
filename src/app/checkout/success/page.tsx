import type { Metadata } from "next";
import Link from "next/link";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Заказ оформлен",
  robots: { index: false },
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ number?: string }>;
}) {
  const { number } = await searchParams;

  return (
    <div className="o-wrap" style={{ display: "flex", justifyContent: "center", padding: "100px 40px 120px" }}>
      <div className="oz-note" style={{ maxWidth: "520px", textAlign: "center", borderLeft: "1px solid var(--hair-soft)" }}>
        <span style={{ margin: "0 auto 8px", width: "56px", height: "56px", display: "grid", placeItems: "center", borderRadius: "2px", background: "var(--jade)", color: "var(--jade-ink)" }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="oz-sec-h2" style={{ margin: "18px 0 10px" }}>Спасибо за заказ</h1>
        {number && (
          <p style={{ fontSize: "16px" }}>
            Номер заказа: <strong className="num">{number}</strong>
          </p>
        )}
        <p className="oz-note-sign" style={{ marginTop: "12px", fontSize: "14px" }}>
          Мы свяжемся с вами, чтобы подтвердить состав и договориться о получении.
          Если удобнее — позвоните: <a href={telHref()} className="oz-clink" style={{ color: "var(--jade)" }}>{site.phone}</a>
        </p>
        <div style={{ marginTop: "28px", display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/catalog" className="o-btn o-btn--jade">В каталог</Link>
          <Link href="/" className="o-btn">На главную</Link>
        </div>
      </div>
    </div>
  );
}

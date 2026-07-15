import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Нет соединения",
  robots: { index: false },
};

export default function OfflinePage() {
  return (
    <div className="o-wrap" style={{ display: "flex", justifyContent: "center", padding: "100px 40px 120px" }}>
      <div className="oz-note" style={{ maxWidth: "480px", textAlign: "center", borderLeft: "1px solid var(--hair-soft)" }}>
        <span className="lab">Офлайн</span>
        <h1 className="oz-sec-h2" style={{ margin: "12px 0 10px" }}>Нет соединения</h1>
        <p style={{ color: "var(--mut)", fontSize: "15px" }}>
          Страницы каталога, которые вы уже открывали, доступны без сети —
          попробуйте вернуться в каталог.
        </p>
        <Link href="/catalog" className="o-btn o-btn--jade" style={{ marginTop: "24px" }}>Открыть каталог</Link>
      </div>
    </div>
  );
}

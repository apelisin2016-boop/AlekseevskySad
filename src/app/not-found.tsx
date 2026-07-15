import Link from "next/link";

export default function NotFound() {
  return (
    <div className="o-wrap" style={{ display: "flex", justifyContent: "center", padding: "120px 40px 130px" }}>
      <div style={{ textAlign: "center", maxWidth: "460px" }}>
        <span className="lab">Ошибка 404</span>
        <h1 className="oz-hero-h1" style={{ fontSize: "clamp(40px, 8vw, 72px)", margin: "16px 0 14px" }}>
          Страница не найдена
        </h1>
        <p style={{ color: "var(--mut)", marginBottom: "28px" }}>
          Возможно, сорт снят с продажи или адрес набран с опечаткой. Загляните в
          каталог — там сейчас вся коллекция.
        </p>
        <Link href="/catalog" className="o-btn o-btn--jade">В каталог</Link>
      </div>
    </div>
  );
}

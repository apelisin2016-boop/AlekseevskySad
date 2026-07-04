import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Нет соединения",
  robots: { index: false },
};

export default function OfflinePage() {
  return (
    <div className="container-page flex justify-center py-16 sm:py-24">
      <div className="card max-w-md p-8 text-center sm:p-10">
        <p className="text-4xl" aria-hidden="true">🌲</p>
        <h1 className="mt-4 font-serif text-2xl font-bold text-pine-900">
          Нет соединения с интернетом
        </h1>
        <p className="mt-3 leading-relaxed text-pine-600">
          Похоже, вы офлайн. Страницы каталога, которые вы уже открывали,
          доступны без сети — попробуйте вернуться в каталог.
        </p>
        <Link href="/catalog" className="btn-primary mt-6">Открыть каталог</Link>
      </div>
    </div>
  );
}

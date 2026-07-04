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
    <div className="container-page flex justify-center py-16 sm:py-24">
      <div className="card max-w-lg p-8 text-center sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pine-100 text-pine-700">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="mt-6 font-serif text-3xl font-bold text-pine-900">Спасибо за заказ!</h1>
        {number && (
          <p className="mt-3 text-lg text-pine-800">
            Номер вашего заказа: <strong>{number}</strong>
          </p>
        )}
        <p className="mt-3 leading-relaxed text-pine-600">
          Мы свяжемся с вами в ближайшее время, чтобы подтвердить состав заказа
          и договориться о получении. Если удобнее — позвоните нам:{" "}
          <a href={telHref()} className="font-semibold text-pine-800 hover:underline">
            {site.phone}
          </a>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/catalog" className="btn-primary">Вернуться в каталог</Link>
          <Link href="/" className="btn-secondary">На главную</Link>
        </div>
      </div>
    </div>
  );
}

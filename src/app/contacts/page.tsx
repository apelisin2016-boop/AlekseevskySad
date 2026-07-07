import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты питомника",
  description: `Питомник «Алексеевский сад»: ${site.address}. ${site.workHours}. Телефон ${site.phone}, Telegram, ВКонтакте.`,
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="font-serif text-3xl font-bold text-pine-900 sm:text-4xl">Контакты</h1>
      <p className="mt-2 max-w-2xl text-pine-700">
        Приезжайте выбирать растения вживую — покажем всё, что растёт в питомнике,
        и поможем с выбором. Самовывоз — точный адрес и время уточним по телефону
        или в Telegram.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="card p-6">
            <h2 className="font-serif text-xl font-bold text-pine-900">Как с нами связаться</h2>
            <ul className="mt-4 space-y-3 text-pine-800">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-pine-500" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span>{site.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-pine-500" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" />
                  </svg>
                </span>
                <span>{site.workHours}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-pine-500" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
                  </svg>
                </span>
                <a href={telHref()} className="font-semibold hover:underline">{site.phone}</a>
                <span className="text-xs text-pine-500">(тот же номер в Telegram)</span>
              </li>
            </ul>
            <p className="mt-4 text-sm text-pine-600">
              Быстрее всего ответим в Telegram. Также можно оформить заказ прямо
              на сайте через корзину или написать в сообщения ВКонтакте.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a href={telHref()} className="btn-primary flex-1">Позвонить</a>
              <a
                href={site.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-telegram flex-1"
              >
                Telegram
              </a>
              <a
                href={site.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-vk flex-1"
              >
                Написать в ВК
              </a>
            </div>
          </div>

          {/* Карта: замените src на iframe Яндекс.Карт с точкой питомника,
              когда будет решено, публиковать ли точный адрес (см. TODO в src/lib/site.ts) */}
          <div className="card overflow-hidden">
            <div className="flex aspect-[16/9] items-center justify-center bg-pine-50 text-center text-sm text-pine-500">
              <div className="px-6">
                <p className="font-medium">Здесь будет карта проезда</p>
                <p className="mt-1 text-xs">
                  Вставьте iframe Яндекс.Карт в src/app/contacts/page.tsx
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card h-fit p-6">
          <h2 className="font-serif text-xl font-bold text-pine-900">Обратный звонок</h2>
          <p className="mt-1 text-sm text-pine-600">
            Оставьте номер — перезвоним, проконсультируем и посчитаем доставку.
          </p>
          <div className="mt-5">
            <LeadForm />
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { plural } from "@/lib/format";
import { SITE_CONFIG, telHref } from "@/lib/site";

const yearsInBusiness = new Date().getFullYear() - SITE_CONFIG.foundedYear;

export const metadata: Metadata = {
  title: "О питомнике",
  description: `${SITE_CONFIG.descriptor}. С ${SITE_CONFIG.foundedYear} года в ${SITE_CONFIG.region}: коллекционные и штамбовые сорта, зимостойкие зоны 3–4.`,
};

const values = [
  {
    emoji: "🌿",
    title: "Редкая селекция",
    text: "Отбираем коллекционные и штамбовые сорта хвойных из Чехии, Германии и Польши и годами проверяем их на собственной площадке — в каталог попадают только те, что доказали зимостойкость в наших зонах 3–4.",
  },
  {
    emoji: "📦",
    title: "Бережная упаковка",
    text: "Каждое растение отправляем с фирменной фиксацией корневого кома — упаковка выдерживает доставку СДЭК в любой регион России, до Москвы саженцы доезжают за 2 дня.",
  },
  {
    emoji: "🤝",
    title: "Личный сервис Алексея",
    text: "Перед отправкой присылаем фото и видео именно того экземпляра, который поедет к вам, — вы всегда видите, что покупаете.",
  },
];

export default function AboutPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-wide text-pine-500">О питомнике</p>
      <h1 className="mt-2 max-w-3xl font-serif text-3xl font-bold text-pine-900 sm:text-4xl">
        Семейный питомник «{SITE_CONFIG.name}»
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pine-700">
        {SITE_CONFIG.descriptor}. Выращиваем декоративные растения в {SITE_CONFIG.region} с{" "}
        {SITE_CONFIG.foundedYear} года — уже {yearsInBusiness}{" "}
        {plural(yearsInBusiness, "год", "года", "лет")} подбираем и адаптируем сорта к местному
        климату и лично сопровождаем каждое растение от площадки до вашего сада.
      </p>

      <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-pine-800">
        <p>
          В коллекции — ели, пихты, сосны и лиственницы: от классических неприхотливых сортов
          для живой изгороди до редких карликовых, голубых и штамбовых форм для парадной зоны сада.
          Отдельное направление — штамбовые деревья, сформированные вручную. А если нужен
          миксбордер — бесплатно поможем подобрать растения и подскажем, как высадить его
          самостоятельно.
        </p>
        <p>
          Каждый сорт перед тем, как попасть в продажу, проходит проверку на нашей площадке в
          Вологодской области — регионе с холодными зимами. Поэтому мы уверенно указываем зону
          зимостойкости 3–4 для всего каталога.
        </p>
        <p>
          Все заказы ведёт лично {SITE_CONFIG.ownerName} — от подбора сорта по телефону или в
          сообщениях ВКонтакте до фото и видео растения перед отправкой. Доставляем по России
          курьерской службой СДЭК, по Череповцу и области возможен самовывоз.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {values.map((v) => (
          <div key={v.title} className="card p-5">
            <p className="text-2xl">{v.emoji}</p>
            <p className="mt-2 font-serif text-base font-bold text-pine-900">{v.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-pine-700">{v.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl bg-pine-50 p-5">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-pine-900">
          ⭐ {SITE_CONFIG.avitoRating} на Авито
        </span>
        <span className="text-sm text-pine-600">
          {SITE_CONFIG.avitoReviewsCount} отзывов покупателей со всей России
        </span>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={telHref()} className="btn-primary px-6 py-3">
          Позвонить: {SITE_CONFIG.contacts.phoneDisplay}
        </a>
        <Link href="/catalog" className="btn-secondary px-6 py-3">
          Смотреть каталог
        </Link>
      </div>
    </div>
  );
}

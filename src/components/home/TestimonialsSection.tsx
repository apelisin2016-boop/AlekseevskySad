import { MessageSquareQuote, PackageCheck, ShieldCheck, Sprout, Star, Truck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

const reviewThemes = [
  {
    title: "Доезжают крепкими",
    text: "Покупатели отдельно отмечают упаковку: корневая зафиксирована, крона защищена, растение приезжает без лишнего стресса.",
    icon: PackageCheck,
  },
  {
    title: "Видно, что отправляют",
    text: "Перед отправкой можно получить фото и видео конкретного саженца, чтобы спокойно понимать размер, форму и состояние растения.",
    icon: Sprout,
  },
  {
    title: "Помогают выбрать",
    text: "Алексей подсказывает по зимостойкости, месту посадки и сочетаниям, особенно если нужен хвойный акцент или миксбордер.",
    icon: ShieldCheck,
  },
];

const deliveryNotes = [
  { label: "СДЭК по России", icon: Truck },
  { label: "Самовывоз из питомника", icon: Sprout },
  { label: "Фото перед отправкой", icon: MessageSquareQuote },
];

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-[108px] bg-cream-50 py-16 sm:py-20"
      aria-labelledby="reviews-heading"
    >
      <div className="container-page">
        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.35fr] lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-pine-500">Отзывы покупателей</p>
            <h2 id="reviews-heading" className="mt-2 font-serif text-3xl font-bold text-pine-900 sm:text-4xl">
              Нам доверяют садоводы со всей России
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pine-700">
              На Авито у питомника рейтинг {SITE_CONFIG.avitoRating} и {SITE_CONFIG.avitoReviewsCount} отзывов. В
              отзывах чаще всего хвалят бережную упаковку, честные фото растений и спокойную помощь с выбором.
            </p>

            <div className="mt-6 rounded-2xl border border-gold-300/60 bg-white p-5 shadow-card">
              <div className="flex items-center gap-1 text-gold-500" aria-label={`Рейтинг ${SITE_CONFIG.avitoRating} из 5`}>
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-5 w-5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-3 font-serif text-2xl font-bold text-pine-900">Авито {SITE_CONFIG.avitoRating}</p>
              <p className="mt-1 text-sm text-pine-600">
                {SITE_CONFIG.avitoReviewsCount} отзывов покупателей о растениях, упаковке и доставке.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {deliveryNotes.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-pine-100 bg-white px-3 py-2 text-sm font-medium text-pine-700"
                >
                  <Icon className="h-4 w-4 text-pine-500" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:pt-10">
            {reviewThemes.map(({ title, text, icon: Icon }) => (
              <article key={title} className="card flex min-h-[260px] flex-col p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pine-50 text-pine-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold leading-snug text-pine-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-pine-700">{text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-pine-900 p-5 text-cream-100 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="max-w-2xl text-sm leading-relaxed text-cream-200/85">
            Хотите свежие отзывы или фото растений перед заказом? Напишите в ВК, покажем актуальные саженцы и подскажем,
            что подойдет под ваш участок.
          </p>
          <a
            href={SITE_CONFIG.contacts.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-4 w-full px-6 py-3 sm:mt-0 sm:w-auto"
          >
            Написать в ВК
          </a>
        </div>
      </div>
    </section>
  );
}

import { SITE_CONFIG, telHref } from "@/lib/site";

// Миксбордеры — НЕ платная услуга и не товар: это бесплатная консультация по
// подбору хвойных и сопутствующих растений для собственной посадки. Цен и
// кнопок покупки здесь нет намеренно — только запись на консультацию по
// телефону или в ВК. См. сервисное ТЗ.
const steps = [
  {
    icon: "🌲",
    title: "Приезжайте на площадку",
    text: "Покажем растения вживую и подскажем, что хорошо сочетается по форме, цвету и высоте.",
  },
  {
    icon: "🧩",
    title: "Подберём композицию",
    text: "Поможем составить миксбордер под ваш участок: освещённость, размер и стиль сада учитываем сразу.",
  },
  {
    icon: "📋",
    title: "Расскажем схему посадки",
    text: "Объясним расстояния между растениями, порядок высадки и уход — соберёте миксбордер самостоятельно.",
  },
];

export function MixbordersSection() {
  return (
    <section
      id="mixborders"
      className="scroll-mt-[108px] bg-pine-900 py-16 text-cream-100 sm:py-20"
      aria-labelledby="mixborders-heading"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-300">
            Бесплатная консультация
          </p>
          <h2 id="mixborders-heading" className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
            Миксбордеры под ваш участок
          </h2>
          <p className="mt-3 text-cream-200/85">
            Не продаём готовые композиции — помогаем подобрать растения и
            бесплатно рассказываем, как собрать миксбордер своими руками.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="rounded-2xl bg-white/5 p-5">
              <p className="text-2xl">{s.icon}</p>
              <p className="mt-2 font-serif text-base font-bold text-cream-50">{s.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-cream-200/80">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a href={telHref()} className="btn-primary w-full px-8 py-3.5 sm:w-auto">
            Получить консультацию: {SITE_CONFIG.contacts.phoneDisplay}
          </a>
          <a
            href={SITE_CONFIG.contacts.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-vk w-full px-8 py-3.5 sm:w-auto"
          >
            Написать в ВК
          </a>
        </div>
      </div>
    </section>
  );
}

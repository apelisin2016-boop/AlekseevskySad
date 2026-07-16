import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { plural } from "@/lib/format";
import { SITE_CONFIG, telHref } from "@/lib/site";

const yearsInBusiness = new Date().getFullYear() - SITE_CONFIG.foundedYear;

export const metadata: Metadata = {
  title: "О питомнике",
  description: `${SITE_CONFIG.descriptor}. С ${SITE_CONFIG.foundedYear} года в ${SITE_CONFIG.cases.regionPrepositional}: коллекционные и штамбовые сорта, зимостойкие зоны 3–4.`,
};

// Регистр спокойный, документальный (ТЗ): без эмодзи и восклицаний —
// иконки-штрихи в цвет акцента, как в GlassFeatures.
const values = [
  {
    title: "Редкая селекция",
    text: "Отбираем коллекционные и штамбовые сорта из Чехии, Германии и Польши и годами проверяем их на собственной площадке — в каталог попадают только те, что доказали зимостойкость в зонах 3–4.",
    icon: <path d="M12 22V8M12 8C12 4 9 2 5 2c0 4 3 6 7 6Zm0 4c0-4 3-6 7-6 0 4-3 6-7 6Z" />,
  },
  {
    title: "Бережная упаковка",
    text: "Каждое растение отправляем с фиксацией корневого кома — упаковка выдерживает доставку СДЭК в любой регион России, до Москвы саженцы доезжают за 2 дня.",
    icon: (
      <path d="M21 8.2 12 3 3 8.2v7.6L12 21l9-5.2V8.2ZM12 3v7.8m0 0L3.4 8m8.6 2.8L20.6 8M12 21v-7.5" />
    ),
  },
  {
    title: "Личный сервис",
    text: "Перед отправкой присылаем фото и видео именно того экземпляра, который поедет к вам, — вы всегда видите, что покупаете.",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <circle cx="12" cy="12.5" r="3.4" />
        <path d="M8 6l1.2-2h5.6L16 6" />
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="container-page pb-[110px] pt-16">
      <Reveal>
        <Label>О питомнике</Label>
        <h1 className="h1 mt-[18px] max-w-3xl">Семейный питомник «{SITE_CONFIG.name}»</h1>
        <p className="mt-5 max-w-2xl text-lead leading-relaxed text-mut">
          {SITE_CONFIG.descriptor}. Выращиваем декоративные растения в{" "}
          {SITE_CONFIG.cases.regionPrepositional} с {SITE_CONFIG.foundedYear} года — уже{" "}
          <span className="num">{yearsInBusiness}</span>{" "}
          {plural(yearsInBusiness, "год", "года", "лет")} подбираем и адаптируем сорта к местному
          климату и сопровождаем каждое растение от площадки до вашего сада.
        </p>
      </Reveal>

      <Reveal className="mt-8">
        <div className="max-w-2xl space-y-4 leading-relaxed text-mut">
          <p>
            В коллекции — ели, пихты, сосны и лиственницы: от классических неприхотливых сортов
            для живой изгороди до редких карликовых, голубых и штамбовых форм для парадной зоны
            сада. Отдельное направление — штамбовые деревья, сформированные вручную. Есть и
            лиственные: клёны на штамбе. А если нужен миксбордер — бесплатно поможем подобрать
            растения и подскажем, как высадить его самостоятельно.
          </p>
          <p>
            Каждый сорт перед тем, как попасть в продажу, проходит проверку на нашей площадке в{" "}
            {SITE_CONFIG.cases.regionPrepositional} — регионе с холодными зимами. Поэтому мы
            указываем зону зимостойкости 3–4 по факту, а не по каталогу поставщика.
          </p>
          <p>
            Все заказы мы ведём лично — от подбора сорта по телефону или в сообщениях ВКонтакте
            до фото и видео растения перед отправкой. Доставляем по России курьерской службой
            СДЭК, по {SITE_CONFIG.cases.cityDative} и области возможен самовывоз.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-5 show:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.title} index={i * 2}>
            <div className="card-glass h-full px-7 pb-[34px] pt-8">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="mb-5 h-[22px] w-[22px] fill-none stroke-jade stroke-[1.2]"
              >
                {v.icon}
              </svg>
              <h2 className="mb-2 text-base font-normal">{v.title}</h2>
              <p className="text-sm leading-relaxed text-mut">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <div className="card flex flex-wrap items-center gap-x-4 gap-y-2 p-5">
          <span className="num text-jade">Авито {SITE_CONFIG.avitoRating}</span>
          <span className="text-sm text-mut">
            <span className="num">{SITE_CONFIG.avitoReviewsCount}</span> отзывов покупателей со
            всей России
          </span>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button variant="jade" href={telHref()}>
          Позвонить: {SITE_CONFIG.contacts.phoneDisplay}
        </Button>
        <Button href="/catalog">Смотреть каталог</Button>
      </div>
    </div>
  );
}

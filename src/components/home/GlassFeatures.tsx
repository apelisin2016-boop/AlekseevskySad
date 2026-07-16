import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site";

// Три стеклянные карточки с иконками-штрихами (ТЗ §5).
// Регистр спокойный, документальный: обещаем только то, за что питомник
// действительно отвечает.
const features = [
  {
    title: "Проверено зимой",
    text: `Сорт попадает в коллекцию после зимовки на площадке под ${SITE_CONFIG.cases.cityInstrumental}. Зона 3–4 — измеренный факт, а не строка из каталога поставщика.`,
    icon: <path d="M12 2v20M4 6l16 12M20 6 4 18M12 5l-2-2m2 2 2-2M12 19l-2 2m2-2 2 2" />,
  },
  {
    title: "Упаковка, которую хвалят",
    text: `Ком зафиксирован, крона стянута. В ${SITE_CONFIG.avitoReviewsCount} отзывах на Авито упаковку отмечают отдельно.`,
    icon: (
      <path d="M21 8.2 12 3 3 8.2v7.6L12 21l9-5.2V8.2ZM12 3v7.8m0 0L3.4 8m8.6 2.8L20.6 8M12 21v-7.5" />
    ),
  },
  {
    title: "Подбор без спешки",
    text: "Расскажите про место и метры — предложим сорт и соберём миксбордер. Бесплатно.",
    icon: (
      <>
        <path d="M12 21c5 0 8.5-3.4 8.5-8S17 4.5 12 4.5 3.5 8.4 3.5 13c0 1.8.6 3.4 1.5 4.7L4 21l3.4-1.2c1.3.8 2.9 1.2 4.6 1.2Z" />
        <path d="M8.5 11.5h7M8.5 14.5h4.5" />
      </>
    ),
  },
];

export function GlassFeatures() {
  return (
    <section className="relative overflow-hidden border-t border-hair-soft">
      <div className="container-page grid gap-5 pb-[110px] pt-[100px] show:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} index={i * 2}>
            <div className="card-glass h-full px-7 pb-[34px] pt-8 transition-[background,transform,border-color] duration-700 ease-expo hover:-translate-y-1 hover:border-jade/30 hover:bg-surface-2">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="mb-5 h-[22px] w-[22px] fill-none stroke-jade stroke-[1.2]"
              >
                {f.icon}
              </svg>
              <h3 className="mb-2 text-base font-normal">{f.title}</h3>
              <p className="text-sm text-mut">{f.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

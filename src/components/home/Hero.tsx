import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site";

const advantages = [
  {
    icon: "🌿",
    title: "Редкая селекция",
    text: "Чехия, Германия, Польша. Адаптировано к нашему климату",
  },
  {
    icon: "📦",
    title: "Безупречная упаковка",
    text: "Фирменная фиксация корневой. Хвалят в каждом отзыве",
  },
  {
    icon: "🤝",
    title: `Личный сервис ${SITE_CONFIG.ownerName}`,
    text: "Отправим фото и видео именно вашего саженца перед отправкой",
  },
];

export function Hero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate flex min-h-[85vh] flex-col justify-end overflow-hidden bg-pine-950 text-white"
    >
      {/* Next/Image сам сожмёт фото в WebP/AVIF и отдаст нужный размер под экран —
          сырой файл в разметке никогда не используется напрямую. */}
      <Image
        src="/hero-raw.jpg"
        alt="Семейный питомник декоративных растений Алексеевский сад"
        fill
        priority
        quality={85}
        sizes="100vw"
        className="absolute inset-0 -z-30 object-cover object-center brightness-[0.85] contrast-[1.05] saturate-[1.15]"
      />

      {/* Верхний слой градиента — для контраста под прозрачной шапкой */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-b from-[#1a3323]/90 via-[#1a3323]/40 to-transparent"
      />
      {/* Нижний слой градиента — для читаемости кнопок и карточек */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
      />

      <div className="container-page flex flex-1 flex-col justify-center pb-8 pt-32">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
            🌱 Семейный питомник с {SITE_CONFIG.foundedYear} года • Выращено в
            Вологодской области
          </p>

          <h1
            id="home-hero-title"
            className="mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-6xl"
          >
            Коллекционные хвойные растения и готовые решения для вашего сада
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-100">
            Редкие сорта и штамбовые формы со 100% приживаемостью (зоны 3–4),
            бесплатная консультация по миксбордерам. Бережная доставка СДЭК по
            РФ (до Москвы за 2 дня).
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/#catalog"
              className="rounded-xl bg-pine-600 px-8 py-4 text-center text-base font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-pine-500"
            >
              Смотреть хиты продаж
            </a>
            <a
              href="/#mixborders"
              className="rounded-xl border border-white/60 bg-white/10 px-8 py-4 text-center text-base font-semibold text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/20"
            >
              Миксбордеры — бесплатная консультация
            </a>
          </div>
        </div>
      </div>

      <div className="container-page pb-10 pt-6 sm:pb-14">
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {advantages.map((a) => (
            <div
              key={a.title}
              className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
            >
              <p className="flex items-center gap-2 font-serif text-base font-bold text-white">
                <span aria-hidden="true">{a.icon}</span>
                {a.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-200">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

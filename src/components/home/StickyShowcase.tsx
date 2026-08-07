"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PlantShot } from "@/components/catalog/PlantShot";
import { Label } from "@/components/ui/Label";
import { LatinName } from "@/components/ui/LatinName";
import { formatPrice } from "@/lib/format";

export type ShowcaseItem = {
  slug: string;
  nameRu: string;
  nameLat: string;
  image?: string;
  lead: string;
  crownForm: string;
  size10y: string;
  container: string;
  price: number;
};

// Витрина из ТЗ §6. Слева кадр, который залипает; справа листаются описания;
// при прокрутке кадр кроссфейдится на соответствующий сорт.
// Обновление 2026: заголовки антиквой, цена — песочным, мягкие углы кадров.
//
// Data-driven: добавить сорт = добавить объект в массив.
export function StickyShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!items.length) return;

    // Активным считаем описание, доехавшее до середины экрана (threshold .5).
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = Number((entry.target as HTMLElement).dataset.i);
          if (!Number.isNaN(i)) setActive(i);
        }
      },
      { threshold: 0.5 },
    );

    for (const el of itemRefs.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, [items.length]);

  if (!items.length) return null;

  return (
    <section id="show" className="border-t border-hair-soft bg-night-800">
      <div className="container-page grid items-start gap-20 py-[110px] show:grid-cols-2">
        {/* Левая колонка: на узких экранах sticky снимается и кадр просто
            встаёт над описаниями обычным потоком (ТЗ §6). */}
        <div className="max-show:hidden show:sticky show:top-[110px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-hair bg-night-900 grain">
            {items.map((item, i) => (
              <figure
                key={item.slug}
                className={`absolute inset-0 transition-[opacity,transform] duration-[1.1s] ease-expo ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
                style={{ transitionDuration: i === active ? "1.1s, 1.6s" : "1.1s, 1.6s" }}
              >
                <PlantShot
                  src={item.image}
                  alt={item.nameRu}
                  sizes="(max-width: 1000px) 100vw, 560px"
                  priority={i === 0}
                  className="h-full w-full"
                />
              </figure>
            ))}
          </div>
          <div className="mt-3.5 flex justify-between gap-4">
            <Label>
              <span className="num">
                Экземпляр {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </Label>
            <Label>Фото до отправки</Label>
          </div>
        </div>

        <div>
          {items.map((item, i) => (
            <article
              key={item.slug}
              data-i={i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              // min-height даёт кадру «дистанцию» — успеть постоять, пока
              // читают описание.
              className="flex flex-col justify-center py-10 show:min-h-[66vh] [&+&]:border-t [&+&]:border-hair-soft"
            >
              {/* На узких экранах кадр идёт над своим описанием */}
              <div className="mb-6 show:hidden">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-hair bg-night-900 grain">
                  <PlantShot
                    src={item.image}
                    alt={item.nameRu}
                    sizes="100vw"
                    className="h-full w-full"
                  />
                </div>
              </div>

              <Label>{item.crownForm || "Из коллекции"}</Label>
              <h3 className="mb-2 mt-4 font-serif text-[clamp(28px,3.2vw,42px)] font-medium leading-[1.1]">
                <Link href={`/product/${item.slug}`} className="transition-colors duration-500 ease-expo hover:text-jade">
                  {item.nameRu}
                </Link>
              </h3>
              {item.nameLat && <LatinName className="mb-5 block text-base">{item.nameLat}</LatinName>}
              <p className="mb-[26px] max-w-[42ch] text-[15.5px] text-mut">{item.lead}</p>

              <div className="mb-[26px] border-t border-hair-soft">
                {item.crownForm && <Spec k="Форма кроны" v={item.crownForm} />}
                {item.size10y && <Spec k="Через 10 лет" v={item.size10y} />}
                <Spec k="Зона · контейнер" v={`3–4 · ${item.container}`} />
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <span className="num font-serif text-[26px] font-medium text-jade">
                  {formatPrice(item.price)}
                </span>
                <Link href={`/product/${item.slug}`} className="btn btn-sm">
                  Смотреть сорт
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-hair-soft py-[11px] text-[13.5px]">
      <span className="text-mut">{k}</span>
      <span className="num">{v}</span>
    </div>
  );
}

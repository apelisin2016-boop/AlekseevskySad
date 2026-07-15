"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PlantFrame } from "@/components/art/PlantFrame";
import { LatinName } from "@/components/ui/LatinName";
import { formatPrice } from "@/lib/format";

export type ShowcaseItem = {
  slug: string;
  eyebrow: string;
  name: string;
  latin: string;
  blurb: string;
  crownForm: string;
  size10y: string;
  hardinessZone: string;
  container: string;
  price: number;
  image?: string | null;
};

// Липкий кадр слева + листающиеся описания справа; кадр меняется кроссфейдом
// по мере прокрутки (§6). На мобиле деградирует в одну колонку.
export function StickyShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.i);
            if (!Number.isNaN(i)) setActive(i);
          }
        });
      },
      { threshold: 0.5 }
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="oz-show" id="show">
      <div className="o-wrap oz-show-grid">
        <div className="oz-sticky">
          <div className="oz-stage grain">
            {items.map((it, i) => (
              <figure key={it.slug} className={`oz-stage-fig ${i === active ? "on" : ""}`} data-fig={i}>
                <PlantFrame src={it.image} alt={it.name} priority={i === 0} sizes="(max-width: 1000px) 100vw, 45vw" />
              </figure>
            ))}
          </div>
          <div className="oz-stage-cap">
            <span className="lab">
              Экземпляр {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <span className="lab">Фото до отправки</span>
          </div>
        </div>

        <div>
          {items.map((it, i) => (
            <article
              key={it.slug}
              className="oz-item"
              data-i={i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
            >
              <span className="lab">{it.eyebrow}</span>
              <h3 className="oz-item-h3">
                <Link href={`/product/${it.slug}`}>{it.name}</Link>
              </h3>
              <LatinName className="oz-item-lat">{it.latin}</LatinName>
              <p className="oz-item-p">{it.blurb}</p>
              <div className="oz-item-specs">
                <div className="oz-item-sr"><span>Форма кроны</span><span>{it.crownForm}</span></div>
                <div className="oz-item-sr"><span>Через 10 лет</span><span className="num">{it.size10y}</span></div>
                <div className="oz-item-sr"><span>Зона · контейнер</span><span className="num">{it.hardinessZone} · {it.container}</span></div>
              </div>
              <div className="oz-item-price">
                <span className="oz-item-p-val num">{formatPrice(it.price)}</span>
                <Link href={`/product/${it.slug}`} className="o-btn o-btn--sm">Смотреть сорт</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { SITE_CONFIG } from "@/lib/site";

// Герой «Оранжереи» (обновление 2026): фотография питомника — главный герой,
// интерфейс уходит на второй план. Кадр тот же (public/hero-raw.jpg),
// поверх — тёмная градиентная вуаль для читаемости текста.
// Параллакс кадра сохранён: чистая декорация, при reduced-motion не включаем.
export function Hero({ sortCount }: { sortCount: number }) {
  const artRef = useRef<HTMLDivElement>(null);
  const years = new Date().getFullYear() - SITE_CONFIG.foundedYear;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      // Через requestAnimationFrame: не чаще кадра, и двигаем только transform.
      requestAnimationFrame(() => {
        const art = artRef.current;
        if (art) art.style.transform = `translateY(${Math.min(window.scrollY * 0.14, 110)}px)`;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const rail: [string, string][] = [
    [String(sortCount), "сортов в каталоге"],
    [`${years} лет`, "выращиваем на месте"],
    ["3–4", "зона зимостойкости"],
    [SITE_CONFIG.avitoRating, `Авито · ${SITE_CONFIG.avitoReviewsCount} отзывов`],
  ];

  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden">
      {/* Фотография питомника с лёгким параллаксом */}
      <div
        ref={artRef}
        aria-hidden="true"
        className="absolute inset-x-0 -top-[14%] h-[128%] will-change-transform"
      >
        <Image
          src="/hero-raw.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* Вуаль: затемнение к низу — текст читается на любом кадре */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,18,15,.62) 0%, rgba(13,18,15,.28) 42%, rgba(13,18,15,.94) 100%)",
        }}
      />

      <div className="container-page relative z-[2] pb-16 pt-44">
        <Label>Питомник · 59.13° N · зона 3–4</Label>
        <h1 className="h-hero mb-6 mt-[26px] max-w-[17ch]">
          Коллекция, выращенная <span className="text-jade">под северной зимой</span>
        </h1>
        <p className="mb-[38px] max-w-[46ch] text-lead text-mut">
          <span className="num">{sortCount}</span> сортов хвойных и лиственных, выращенных на
          нашей площадке под {SITE_CONFIG.cases.cityInstrumental}. В каталог попадают только те,
          что зимуют у нас без укрытия.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="jade" href="/catalog">
            Смотреть коллекцию
          </Button>
          <Button href="/contacts">Поможем с подбором</Button>
        </div>

        <div className="mt-16 grid grid-cols-2 border-t border-white/15 show:grid-cols-4">
          {rail.map(([n, k], i) => (
            <div
              key={k}
              className={`pt-[22px] show:border-l show:border-white/15 show:px-6 ${
                i === 0 ? "show:border-l-0 show:pl-0" : ""
              } ${i % 2 === 0 ? "max-show:pr-4" : "max-show:pl-4"}`}
            >
              <div className="num font-serif text-[32px] font-medium leading-none text-jade">{n}</div>
              <div className="mt-[7px] text-[11px] text-mut">{k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { SITE_CONFIG } from "@/lib/site";

// Гряда леса на дне героя — уезжает при прокрутке (параллакс).
function ForestRidge() {
  const wing = "M0 0C42-9 98-1 138 25 94 32 44 24 0 19Z";
  const tiers: [number, number, number][] = [
    [120, 300, 1.9],
    [120, 240, 1.5],
    [120, 190, 1.1],
    [420, 320, 2.5],
    [420, 246, 2],
    [420, 180, 1.4],
    [760, 308, 2.1],
    [760, 244, 1.6],
    [1080, 322, 2.6],
    [1080, 248, 2],
  ];
  return (
    <svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="h-full w-full">
      <g fill="#0E1611">
        {tiers.map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
            <path d={wing} />
            <path d={wing} transform="scale(-1,1)" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Hero({ sortCount }: { sortCount: number }) {
  const artRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const years = new Date().getFullYear() - SITE_CONFIG.foundedYear;

  useEffect(() => {
    // Оба жеста — чистая декорация: при reduced-motion не включаем вовсе,
    // пятно света — только там, где есть настоящий курсор (не на тачскрине).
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

    let onMove: ((e: MouseEvent) => void) | undefined;
    if (window.matchMedia("(hover: hover)").matches) {
      onMove = (e: MouseEvent) => {
        const spot = spotRef.current;
        if (!spot) return;
        spot.style.opacity = "1";
        spot.style.setProperty("--mx", `${e.clientX}px`);
        spot.style.setProperty("--my", `${e.clientY}px`);
      };
      window.addEventListener("mousemove", onMove);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (onMove) window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const rail: [string, string][] = [
    [String(sortCount), "сортов в каталоге"],
    [`${years} лет`, "выращиваем на месте"],
    [`−${SITE_CONFIG.winterMinTemp} °C`, "минимум наших зим"],
    [SITE_CONFIG.avitoRating, `Авито · ${SITE_CONFIG.avitoReviewsCount} отзывов`],
  ];

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden">
      {/* Пятно света за курсором */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-[1.2s] ease-expo"
        style={{
          background:
            "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(169,205,184,.055), transparent 70%)",
        }}
      />
      {/* Тёплое свечение сверху */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] left-1/2 h-screen w-[110vw] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(50% 44% at 50% 42%, rgba(236,224,190,.11) 0%, rgba(120,170,140,.05) 38%, rgba(7,10,9,0) 72%)",
        }}
      />
      <div
        ref={artRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[2%] h-[70%] opacity-50 will-change-transform"
      >
        <ForestRidge />
      </div>

      <div className="container-page relative z-[2] py-20">
        <Label>
          Питомник · 59.13° N · зона 3–4
        </Label>
        <h1 className="h-hero mb-6 mt-[26px] max-w-[16ch]">
          Коллекция, выращенная <span className="text-jade">на Севере</span>
        </h1>
        <p className="mb-[38px] max-w-[46ch] text-lead text-mut">
          {sortCount} сортов елей, пихт, сосен и лиственниц. Каждый зимует на нашей площадке
          под {SITE_CONFIG.cases.cityInstrumental} — без укрытия, при{" "}
          <span className="num">&minus;{SITE_CONFIG.winterMinTemp}&nbsp;°C</span>.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="jade" href="/catalog">
            Смотреть коллекцию
          </Button>
          <Button href="/contacts">Поможем с подбором</Button>
        </div>

        <div className="mt-16 grid grid-cols-2 border-t border-hair-soft show:grid-cols-4">
          {rail.map(([n, k], i) => (
            <div
              key={k}
              className={`pt-[22px] show:border-l show:border-hair-soft show:px-6 ${
                i === 0 ? "show:border-l-0 show:pl-0" : ""
              } ${i % 2 === 0 ? "max-show:pr-4" : "max-show:pl-4"}`}
            >
              <div className="num text-[22px] font-light tracking-[-.02em]">{n}</div>
              <div className="mt-[5px] text-[11px] text-mut">{k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

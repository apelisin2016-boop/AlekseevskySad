"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { telegramHref } from "@/lib/site";

type Stat = { n: string; k: string };

export function Hero({ total }: { total: number }) {
  const artRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // Параллакс леса — фон уезжает на scrollY*.14 (кап 110px)
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (artRef.current) {
          artRef.current.style.transform = `translateY(${Math.min(window.scrollY * 0.14, 110)}px)`;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Пятно света за курсором — только hover-устройства
    const hover = window.matchMedia("(hover: hover)").matches;
    const onMove = (e: MouseEvent) => {
      const sp = spotRef.current;
      if (!sp) return;
      sp.classList.add("on");
      sp.style.setProperty("--mx", `${e.clientX}px`);
      sp.style.setProperty("--my", `${e.clientY}px`);
    };
    if (hover) window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const currentYear = new Date().getFullYear();
  const stats: Stat[] = [
    { n: String(total), k: "сортов в каталоге" },
    { n: `${currentYear - 2006} лет`, k: "выращиваем на месте" },
    { n: "−34 °C", k: "минимум наших зим" },
    { n: "5,0", k: "Авито · 65 отзывов" },
  ];

  return (
    <>
      <div className="oz-spot" ref={spotRef} aria-hidden="true" />
      <section className="oz-hero">
        <div className="oz-hero-glow" aria-hidden="true" />
        <div className="oz-hero-art" ref={artRef} aria-hidden="true">
          <svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice">
            <use href="#oz-ridge" />
          </svg>
        </div>
        <div className="o-wrap oz-hero-in">
          <span className="lab">Питомник хвойных · 59.13° N · зона 3–4</span>
          <h1 className="oz-hero-h1">
            Коллекция, выращенная <span>на Севере</span>
          </h1>
          <p className="oz-hero-p">
            Ели, пихты, сосны и лиственницы. Каждый сорт зимует на нашей площадке
            под Череповцом — без укрытия, при &minus;34&nbsp;°C.
          </p>
          <div className="oz-hero-cta">
            <ButtonLink href="/catalog" variant="jade">Смотреть коллекцию</ButtonLink>
            <ButtonLink href={telegramHref()}>Поможем с подбором</ButtonLink>
          </div>
          <div className="oz-hero-rail">
            {stats.map((s) => (
              <div key={s.k}>
                <div className="oz-hero-n num">{s.n}</div>
                <div className="oz-hero-k">{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

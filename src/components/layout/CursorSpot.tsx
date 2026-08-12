"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Пятно света за курсором (ТЗ §4). Живёт в layout, а не в Hero: жест должен
// работать на всём публичном сайте, а не только на главной.
//
// Условия включения — из ТЗ: только там, где есть настоящий курсор
// (hover:hover — не тачскрин) и только если пользователь не просил убрать
// анимацию. В админке не показываем: это рабочий инструмент.
//
// Двигаем через requestAnimationFrame и только CSS-переменные, чтобы не
// дёргать layout на каждое движение мыши.
export function CursorSpot() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  useEffect(() => {
    if (isAdmin) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    let ticking = false;
    let x = 0;
    let y = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const el = ref.current;
        if (el) {
          el.style.opacity = "1";
          el.style.setProperty("--mx", `${x}px`);
          el.style.setProperty("--my", `${y}px`);
        }
        ticking = false;
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-[1.2s] ease-expo"
      style={{
        // На светлой теме «светлее под курсором» — это белая дымка,
        // а не свечение акцентом: акцент здесь тёмный и пятном не читается.
        background:
          "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.55), transparent 70%)",
      }}
    />
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "./cn";

// Появление по скроллу. Срабатывает один раз: после показа отписываемся,
// чтобы блок не «моргал» при обратной прокрутке.
//
// index — позиция в списке: даёт каскад (min(i*45ms, 300ms)), чтобы карточки
// проявлялись волной, а не все разом. Свыше 300ms задержка не растёт —
// иначе конец длинного списка ждёт слишком долго.
//
// prefers-reduced-motion отключается в globals.css: там .rv сразу видим.
export function Reveal({
  children,
  index = 0,
  className,
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setShown(true);
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("rv", shown && "rv-in", className)}
      style={{ transitionDelay: `${Math.min(index * 45, 300)}ms` }}
    >
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

// Обёртка появления по скроллу (§4). IntersectionObserver, срабатывает один раз.
// Каскад в списках — через delayIndex (transition-delay: min(i*45ms, 300ms)).
export function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delayIndex,
  ...rest
}: {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  delayIndex?: number;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style =
    delayIndex != null
      ? { transitionDelay: `${Math.min(delayIndex * 45, 300)}ms` }
      : undefined;

  return (
    <Tag
      ref={ref}
      className={`rv ${shown ? "in" : ""} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

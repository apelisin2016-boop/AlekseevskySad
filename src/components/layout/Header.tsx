"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";
import { SITE_CONFIG, telHref } from "@/lib/site";

// Шапка «Оранжереи» (обновление 2026): sticky + стекло, логотип антиквой,
// справа — спокойная кнопка-пилюля «Позвонить». Связь всегда под рукой
// и в FloatingContact.
const nav = [
  { href: "/catalog", label: "Каталог" },
  { href: "/about", label: "Питомник" },
  { href: "/blog", label: "Журнал" },
  { href: "/contacts", label: "Контакты" },
];

function CartLink({ onClick, className }: { onClick?: () => void; className?: string }) {
  const { totalCount, ready } = useCart();
  return (
    <Link href="/cart" onClick={onClick} className={className}>
      Корзина
      {ready && totalCount > 0 ? <span className="num"> ({totalCount})</span> : null}
    </Link>
  );
}

const linkClass =
  "text-sm text-mut transition-colors duration-500 ease-expo hover:text-fg";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  // Блокируем скролл фона, пока открыто мобильное меню.
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-hair-soft bg-night-900/[.72] backdrop-blur-head backdrop-saturate-[1.2]">
      <div className="container-page flex items-center justify-between py-[16px]">
        <Link href="/" className="font-serif text-[21px] font-medium tracking-wide">
          {SITE_CONFIG.name}
        </Link>

        <div className="hidden items-center gap-8 wide:flex">
          <nav className="flex items-center gap-7" aria-label="Основная навигация">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`${linkClass} aria-[current=page]:text-fg`}
              >
                {item.label}
              </Link>
            ))}
            <CartLink className={linkClass} />
          </nav>
          <a
            href={telHref()}
            className="num rounded-full border border-jade/50 px-5 py-2 text-sm font-medium text-jade transition-colors duration-500 ease-expo hover:bg-jade hover:text-jade-ink"
          >
            {SITE_CONFIG.contacts.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 p-2 text-mut transition-colors duration-500 ease-expo hover:text-fg wide:hidden"
          aria-expanded={open}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Мобильное меню */}
      {open && (
        <nav
          className="border-t border-hair-soft bg-night-900 wide:hidden"
          aria-label="Мобильная навигация"
        >
          <div className="container-page flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] text-mut transition-colors hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
            <CartLink
              onClick={() => setOpen(false)}
              className="py-3 text-[15px] text-mut transition-colors hover:text-fg"
            />
            <a
              href={telHref()}
              className="num py-3 text-[15px] font-medium text-jade"
            >
              {SITE_CONFIG.contacts.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

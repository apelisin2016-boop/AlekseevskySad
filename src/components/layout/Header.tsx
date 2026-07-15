"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";

const nav = [
  { href: "/catalog", label: "Каталог" },
  { href: "/blog", label: "Питомник" },
  { href: "/contacts", label: "Контакты" },
];

function CartLink() {
  const { totalCount, ready } = useCart();
  return (
    <Link href="/cart" className="oz-nav-link" aria-current={undefined}>
      Корзина{ready && totalCount > 0 ? ` (${totalCount})` : ""}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="oz-head">
      <div className="o-wrap oz-head-in">
        <Link href="/" className="oz-logo">
          Алексеевский&nbsp;сад
        </Link>

        <nav className="oz-nav" aria-label="Основная навигация">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="oz-nav-link"
              aria-current={pathname?.startsWith(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <CartLink />
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="oz-burger"
          aria-expanded={open}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="oz-mnav" aria-label="Мобильная навигация">
          <div className="o-wrap">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="oz-mnav-link">
                {item.label}
              </Link>
            ))}
            <Link href="/cart" className="oz-mnav-link">
              Корзина
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

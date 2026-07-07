"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { site, telHref } from "@/lib/site";

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.5 3.5 2.7 10.9c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.9 5.7c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.7l3-14.1c.3-1.2-.4-1.7-1.1-1.9ZM8.6 14.3l-1.9-.6 9.9-6.2c.3-.2.6-.1.4.2L8.9 15c-.1.1-.2.1-.3-.1Zm.5 4.3-.4-3 1.5-1.3 2.4 1.8Z" />
    </svg>
  );
}

function VkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.9 18.2c-6.5 0-10.2-4.4-10.3-11.8h3.3c.1 5.4 2.5 7.7 4.3 8.1V6.4h3.1v4.7c1.8-.2 3.7-2.3 4.4-4.7h3.1c-.5 3-2.7 5.1-4.3 6 1.6.7 4.1 2.5 5 5.8h-3.4c-.7-2.3-2.5-4-4.8-4.3v4.3h-.4Z" />
    </svg>
  );
}

const nav = [
  { href: "/catalog", label: "Каталог" },
  { href: "/blog", label: "Блог" },
  { href: "/contacts", label: "Контакты" },
];

function CartBadge() {
  const { totalCount, ready } = useCart();
  if (!ready || totalCount === 0) return null;
  return (
    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-500 px-1 text-xs font-bold text-pine-950">
      {totalCount}
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Закрываем мобильное меню при переходе
  useEffect(() => setOpen(false), [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-pine-100/80 bg-cream-50/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="На главную">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="shrink-0">
            <circle cx="17" cy="17" r="16" fill="#1e3828" />
            <path d="M17 6 L10 17 h4 l-5 8 h16 l-5-8 h4 Z" fill="#e5c884" />
            <rect x="15.5" y="25" width="3" height="4" fill="#a98263" />
          </svg>
          <span className="font-serif text-lg font-bold leading-tight text-pine-900 sm:text-xl">
            Алексеевский&nbsp;сад
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Основная навигация">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                pathname?.startsWith(item.href)
                  ? "bg-pine-100 text-pine-900"
                  : "text-pine-800 hover:bg-pine-50 hover:text-pine-950"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref()}
            className="hidden text-sm font-semibold text-pine-800 hover:text-pine-950 lg:block"
          >
            {site.phone}
          </a>
          <a
            href={site.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="hidden rounded-xl p-2 text-pine-700 transition-colors hover:bg-pine-50 hover:text-[#229ED9] sm:block"
          >
            <TelegramIcon />
          </a>
          <a
            href={site.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ВКонтакте"
            className="hidden rounded-xl p-2 text-pine-700 transition-colors hover:bg-pine-50 hover:text-[#0077FF] sm:block"
          >
            <VkIcon />
          </a>
          <Link
            href="/cart"
            className="relative rounded-xl p-2.5 text-pine-800 transition-colors hover:bg-pine-50"
            aria-label="Корзина"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.5L22 7H6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="20.5" r="1.3" fill="currentColor" stroke="none" />
              <circle cx="17.5" cy="20.5" r="1.3" fill="currentColor" stroke="none" />
            </svg>
            <CartBadge />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-xl p-2.5 text-pine-800 hover:bg-pine-50 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-pine-100 bg-cream-50 md:hidden" aria-label="Мобильная навигация">
          <div className="container-page flex flex-col gap-1 py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-pine-800 hover:bg-pine-50"
              >
                {item.label}
              </Link>
            ))}
            <a href={telHref()} className="rounded-lg px-3 py-2.5 text-base font-semibold text-pine-900">
              {site.phone}
            </a>
            <div className="flex items-center gap-2 px-3 pt-1">
              <a
                href={site.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-pine-800 hover:bg-pine-50"
              >
                <TelegramIcon /> Telegram
              </a>
              <a
                href={site.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-pine-800 hover:bg-pine-50"
              >
                <VkIcon /> ВКонтакте
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

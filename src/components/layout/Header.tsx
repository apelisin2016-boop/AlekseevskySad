"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { TelegramIcon, VkIcon } from "@/components/layout/SocialIcons";
import { site, telHref, telegramHref, vkHref } from "@/lib/site";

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
            href={telegramHref()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="hidden rounded-xl p-2.5 text-pine-800 transition-colors hover:bg-pine-50 sm:block"
          >
            <TelegramIcon size={20} />
          </a>
          <a
            href={vkHref()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ВКонтакте"
            className="hidden rounded-xl p-2.5 text-pine-800 transition-colors hover:bg-pine-50 sm:block"
          >
            <VkIcon size={20} />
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
            <div className="flex gap-2 px-3 pt-1">
              <a
                href={telegramHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-telegram flex-1 py-2.5 text-sm"
              >
                <TelegramIcon size={18} /> Telegram
              </a>
              <a
                href={vkHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn flex-1 bg-[#0077ff] py-2.5 text-sm text-white hover:bg-[#0065d8]"
              >
                <VkIcon size={18} /> ВКонтакте
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

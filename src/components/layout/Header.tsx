"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MapPin, Menu, Phone, ShoppingCart, Star, X } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";
import { HEADER_HEIGHT } from "@/lib/layout-constants";
import { SITE_CONFIG, telHref } from "@/lib/site";

// lucide-react — набор универсальных иконок без брендовых лого соцсетей,
// поэтому ВК оставлен как точный кастомный SVG (используется также в футере).
function VkIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.9 18.2c-6.5 0-10.2-4.4-10.3-11.8h3.3c.1 5.4 2.5 7.7 4.3 8.1V6.4h3.1v4.7c1.8-.2 3.7-2.3 4.4-4.7h3.1c-.5 3-2.7 5.1-4.3 6 1.6.7 4.1 2.5 5 5.8h-3.4c-.7-2.3-2.5-4-4.8-4.3v4.3h-.4Z" />
    </svg>
  );
}

// Сокращено до 4 пунктов (см. фикс-ТЗ). «Крупномеры и штамбы» — теперь быстрый
// фильтр внутри каталога (CatalogFilters) + ссылка в подвале. «Миксбордеры»
// (бесплатная консультация, без бейджа «эксклюзив») — секция на главной
// (id="mixborders") + ссылка в подвале.
const nav = [
  { href: "/catalog", label: "Каталог" },
  { href: "/#catalog", label: "Хиты" },
  { href: "/about", label: "О питомнике" },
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
  const isHome = pathname === "/";

  // На главной шапка «плывёт» прозрачной поверх Hero и уплотняется при скролле.
  // На остальных страницах (без тёмного фонового фото) она всегда сплошная —
  // иначе белый текст будет не виден на светлом фоне контента.
  const [scrolled, setScrolled] = useState(!isHome);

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

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  if (pathname?.startsWith("/admin")) return null;

  const solid = scrolled;
  const navLinkClass = solid
    ? "text-pine-800 hover:bg-pine-50 hover:text-pine-950"
    : "text-white/90 hover:bg-white/10 hover:text-white";
  const iconButtonClass = solid
    ? "text-pine-800 hover:bg-pine-50"
    : "text-white hover:bg-white/10";

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className={`${isHome ? "fixed" : "sticky"} inset-x-0 top-0 z-50`}>
      {/* Верхний инфобар — фиксированная высота, не пропадает на мобильных
          (иначе высота шапки «прыгает» и логотип/контент под ней смещаются). */}
      <div className="h-9 overflow-hidden bg-[#1a3323] text-white">
        <div className="container-page flex h-9 items-center justify-between gap-3 text-xs">
          <div className="flex min-w-0 items-center gap-1.5 text-white/85">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate whitespace-nowrap">
              {SITE_CONFIG.city}
              <span className="hidden sm:inline">
                , {SITE_CONFIG.region} • {SITE_CONFIG.workingHours}
              </span>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Link href="/#reviews" className="flex items-center gap-1 whitespace-nowrap font-medium text-gold-300 transition-colors hover:text-gold-400">
              <Star className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
              Авито {SITE_CONFIG.avitoRating}
              <span className="hidden sm:inline">({SITE_CONFIG.avitoReviewsCount} отзывов)</span>
            </Link>
            <div className="hidden items-center gap-3 sm:flex">
              <a
                href={SITE_CONFIG.contacts.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ВКонтакте"
                className="text-white/85 transition-colors hover:text-white"
              >
                <VkIcon size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Основная панель: Логотип | Меню | (Телефон xl+) | CTA ВК | Корзина */}
      <div
        className={`transition-all duration-300 ${
          solid ? "border-b border-pine-900/5 bg-white/95 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 flex-col justify-center leading-tight">
            <span
              className={`whitespace-nowrap font-serif text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
                solid ? "text-pine-950" : "text-white drop-shadow-md"
              }`}
            >
              Алексеевский сад
            </span>
            <span
              className={`mt-0.5 hidden whitespace-nowrap text-xs transition-colors lg:block ${
                solid ? "text-pine-600" : "text-white/80"
              }`}
            >
              {SITE_CONFIG.descriptor}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${navLinkClass}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-6">
            <a
              href={telHref()}
              className={`hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold transition-colors xl:flex ${
                solid ? "text-pine-900 hover:text-pine-700" : "text-white hover:text-white/80"
              }`}
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              {SITE_CONFIG.contacts.phoneDisplay}
            </a>

            {/* CTA ВК — только на lg и шире (на мобильных/планшетах уходит в бургер-меню) */}
            <a
              href={SITE_CONFIG.contacts.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-pine-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pine-800 lg:flex"
            >
              <VkIcon size={16} />
              Написать в ВК
            </a>

            <Link
              href="/cart"
              className={`relative shrink-0 rounded-xl p-2.5 transition-colors ${iconButtonClass}`}
              aria-label="Корзина"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              <CartBadge />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`shrink-0 rounded-xl p-2.5 transition-colors lg:hidden ${iconButtonClass}`}
              aria-expanded={open}
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Мобильное меню — всегда сплошное, чтобы текст было видно поверх любого фона.
          Сюда же уходят телефон, ВК и часы работы (не показываются в основной панели до lg). */}
      {open && (
        <nav
          className="overflow-y-auto border-t border-pine-100 bg-white shadow-lg lg:hidden"
          style={{ maxHeight: `calc(100dvh - ${HEADER_HEIGHT}px)` }}
          aria-label="Мобильная навигация"
        >
          <div className="container-page flex flex-col gap-1 py-3">
            <div className="flex items-center gap-1.5 px-3 py-2 text-xs text-pine-600">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {SITE_CONFIG.city}, {SITE_CONFIG.region} • {SITE_CONFIG.workingHours}
            </div>
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-pine-800 hover:bg-pine-50"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={telHref()}
              onClick={closeMenu}
              className="flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2.5 text-base font-semibold text-pine-900"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              {SITE_CONFIG.contacts.phoneDisplay}
            </a>
            <a
              href={SITE_CONFIG.contacts.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mx-3 mt-1 flex items-center justify-center gap-2 rounded-xl bg-pine-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-pine-800"
            >
              <VkIcon size={16} />
              Написать в ВК
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

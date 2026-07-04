"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const items = [
  {
    href: "/admin",
    label: "Сводка",
    exact: true,
    icon: <path d="M4 12 12 4l8 8M6 10v9h4v-5h4v5h4v-9" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    href: "/admin/orders",
    label: "Заказы",
    icon: <path d="M6 6h14l-1.5 8h-11L6 3H3m5 18a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    href: "/admin/products",
    label: "Товары",
    icon: <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 0v9m8-4.5L12 12 4 7.5" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    href: "/admin/leads",
    label: "Заявки",
    icon: <path d="M8 10h8M8 14h5m-9 7 3-3h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v13Z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    href: "/admin/blog",
    label: "Блог",
    icon: <path d="M5 4h11l3 3v13H5V4Zm4 7h6M9 14h6" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    href: "/admin/categories",
    label: "Категории",
    icon: <path d="M4 5h7v7H4V5Zm9 0h7v7h-7V5ZM4 14h7v6H4v-6Zm9 0h7v6h-7v-6Z" strokeLinecap="round" strokeLinejoin="round" />,
  },
];

function isActive(pathname: string, item: (typeof items)[number]): boolean {
  return item.exact ? pathname === item.href : pathname.startsWith(item.href);
}

export function AdminNav() {
  const pathname = usePathname() ?? "";

  if (pathname === "/admin/login") return null;

  return (
    <>
      {/* Верхняя панель */}
      <header className="sticky top-0 z-40 border-b border-pine-100 bg-pine-900 text-cream-50">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <Link href="/admin" className="font-serif text-lg font-bold">
            Алексеевский сад · Админка
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/" className="hidden text-sm text-cream-200 hover:text-gold-300 sm:block">
              ↗ Открыть сайт
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="rounded-lg bg-pine-800 px-3 py-1.5 text-sm hover:bg-pine-700"
            >
              Выйти
            </button>
          </div>
        </div>
      </header>

      {/* Сайдбар на десктопе */}
      <nav
        aria-label="Разделы админки"
        className="fixed left-0 top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-52 border-r border-pine-100 bg-white p-3 md:block"
      >
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive(pathname, item)
                    ? "bg-pine-700 text-cream-50"
                    : "text-pine-800 hover:bg-pine-50"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  {item.icon}
                </svg>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Нижняя навигация на мобильном — управление с телефона */}
      <nav
        aria-label="Разделы админки"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-pine-100 bg-white md:hidden"
      >
        <ul className="flex">
          {items.map((item) => (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium ${
                  isActive(pathname, item) ? "text-pine-700" : "text-pine-400"
                }`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  {item.icon}
                </svg>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { telegramHref } from "@/lib/site";

// Плавающая кнопка Telegram — основной канал быстрой связи
export function TelegramFloat() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href={telegramHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в Telegram"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#29a9eb] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.94 4.6 18.9 19c-.23 1.02-.84 1.27-1.7.79l-4.7-3.47-2.27 2.18c-.25.25-.46.46-.94.46l.33-4.78L18.4 5.9c.38-.34-.08-.53-.6-.19L6.98 12.9l-4.64-1.45c-1-.32-1.02-1 .21-1.48l18.14-6.99c.84-.31 1.57.2 1.25 1.62Z" />
      </svg>
    </a>
  );
}

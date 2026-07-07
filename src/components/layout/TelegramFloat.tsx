"use client";

import { usePathname } from "next/navigation";
import { telegramHref } from "@/lib/site";

export function TelegramFloat() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href={telegramHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в Telegram"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#229ED9] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.5 3.5 2.7 10.9c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.9 5.7c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.7l3-14.1c.3-1.2-.4-1.7-1.1-1.9ZM8.6 14.3l-1.9-.6 9.9-6.2c.3-.2.6-.1.4.2L8.9 15c-.1.1-.2.1-.3-.1Zm.5 4.3-.4-3 1.5-1.3 2.4 1.8Z" />
      </svg>
    </a>
  );
}

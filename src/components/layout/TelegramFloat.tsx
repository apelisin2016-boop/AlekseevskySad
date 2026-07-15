"use client";

import { usePathname } from "next/navigation";
import { TelegramIcon } from "@/components/layout/SocialIcons";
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
      className="oz-float"
    >
      <TelegramIcon size={24} />
    </a>
  );
}

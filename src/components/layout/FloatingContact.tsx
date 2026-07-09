"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, telHref } from "@/lib/site";

function VkIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.9 18.2c-6.5 0-10.2-4.4-10.3-11.8h3.3c.1 5.4 2.5 7.7 4.3 8.1V6.4h3.1v4.7c1.8-.2 3.7-2.3 4.4-4.7h3.1c-.5 3-2.7 5.1-4.3 6 1.6.7 4.1 2.5 5 5.8h-3.4c-.7-2.3-2.5-4-4.8-4.3v4.3h-.4Z" />
    </svg>
  );
}

// Два канала связи — ВКонтакте (сообщения) и звонок. Telegram не используется.
// z-40, чтобы плавающие кнопки оставались ниже модалок (z-50+), и не наезжали
// на пагинацию каталога (см. увеличенный нижний отступ в src/app/catalog/page.tsx).
export function FloatingContact() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={telHref()}
        aria-label="Позвонить"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-pine-700 text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
      <a
        href={SITE_CONFIG.contacts.vkUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в ВК"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0077FF] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        <VkIcon />
      </a>
    </div>
  );
}

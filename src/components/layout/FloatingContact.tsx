"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, telHref } from "@/lib/site";

function VkIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.9 18.2c-6.5 0-10.2-4.4-10.3-11.8h3.3c.1 5.4 2.5 7.7 4.3 8.1V6.4h3.1v4.7c1.8-.2 3.7-2.3 4.4-4.7h3.1c-.5 3-2.7 5.1-4.3 6 1.6.7 4.1 2.5 5 5.8h-3.4c-.7-2.3-2.5-4-4.8-4.3v4.3h-.4Z" />
    </svg>
  );
}

// Два канала связи — звонок и ВКонтакте. Telegram не используется.
//
// Фирменный синий ВК здесь намеренно не используется: в системе один акцент —
// нефрит (ТЗ §12). Марка ВК остаётся иконкой, но кнопка — стеклянная, как всё
// остальное. z-40 — ниже модалок (z-50+).
const circle =
  "flex items-center justify-center rounded-full border border-hair bg-night-900/70 text-mut backdrop-blur-head transition-all duration-500 ease-expo hover:border-jade/50 hover:text-jade hover:-translate-y-0.5";

export function FloatingContact() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a href={telHref()} aria-label="Позвонить" className={`${circle} h-12 w-12`}>
        <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
      </a>
      <a
        href={SITE_CONFIG.contacts.vkUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в ВК"
        className={`${circle} h-12 w-12`}
      >
        <VkIcon />
      </a>
    </div>
  );
}

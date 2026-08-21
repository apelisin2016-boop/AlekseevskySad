"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

// Тост после server action.
//
// Server action не может вернуть колбэк в клиент, поэтому договорённость
// простая: экшен делает redirect с ?ok=<код>, а этот компонент показывает
// сообщение и вычищает параметр из адреса — чтобы тост не всплывал заново
// при обновлении страницы или возврате назад.
const MESSAGES: Record<string, string> = {
  saved: "Изменения сохранены",
  created: "Товар создан",
  deleted: "Товар удалён",
  "photo-added": "Фото загружено",
  "photo-deleted": "Фото удалено",
  "stock-updated": "Остаток обновлён",
};

export function ActionToast() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const shown = useRef<string | null>(null);

  useEffect(() => {
    const code = params.get("ok");
    if (!code || shown.current === code) return;

    const message = MESSAGES[code];
    if (message) toast.success(message);
    shown.current = code;

    // Убираем ?ok= из адреса, сохраняя остальные параметры
    const rest = new URLSearchParams(params.toString());
    rest.delete("ok");
    const query = rest.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [params, pathname, router]);

  return null;
}

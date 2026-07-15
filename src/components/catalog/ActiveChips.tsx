"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { removeValue } from "@/components/catalog/catalogUrl";

// Отображает выбранные фильтры чипсами и «сбросить всё»
export function ActiveChips() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  // Собираем выбранные значения из всех групп в порядке групп
  const groups = ["kind", "form", "size", "stock"];
  const chips: { key: string; value: string; label: string }[] = [];
  for (const key of groups) {
    for (const value of params.getAll(key)) {
      chips.push({ key, value, label: key === "stock" ? "В наличии" : value });
    }
  }

  if (chips.length === 0) {
    return <span className="oz-nochips">Фильтры не выбраны</span>;
  }

  function remove(key: string, value: string) {
    const qs = removeValue(params, key, value);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clearAll() {
    router.replace(pathname, { scroll: false });
  }

  return (
    <div className="oz-chips">
      {chips.map((c) => (
        <span className="oz-chip" key={`${c.key}:${c.value}`}>
          {c.label}
          <button type="button" onClick={() => remove(c.key, c.value)} aria-label={`Убрать ${c.label}`}>
            ×
          </button>
        </span>
      ))}
      <button type="button" className="oz-clear" onClick={clearAll}>
        Сбросить всё
      </button>
    </div>
  );
}

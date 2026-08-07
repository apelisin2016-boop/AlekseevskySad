"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  queryToSearch,
  toggleValue,
  type CatalogQuery,
  type FilterGroup,
} from "@/lib/catalog-filters";

// Настоящие <input type="checkbox">, визуально скрытые (ТЗ §10): фильтры
// обязаны работать с клавиатуры и читаться скринридером, а не быть div'ами.
// Обновление 2026: круглые чекбоксы с песочной заливкой.
function Check() {
  return (
    <span className="grid h-[16px] w-[16px] shrink-0 place-items-center rounded-full border border-hair transition-all duration-[.4s] ease-expo peer-checked:border-jade peer-checked:bg-jade peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-jade">
      <svg
        viewBox="0 0 12 12"
        aria-hidden="true"
        className="h-[9px] w-[9px] fill-none stroke-jade-ink stroke-[2.4] opacity-0 transition-opacity duration-300 ease-expo peer-checked:opacity-100"
      >
        <path d="M2 6.4 4.6 9 10 3" />
      </svg>
    </span>
  );
}

function Option({
  checked,
  count,
  label,
  onToggle,
}: {
  checked: boolean;
  count: number;
  label: string;
  onToggle: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-[11px] py-[7px] text-sm text-fg transition-colors duration-[.4s] ease-expo hover:text-jade">
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="peer absolute h-0 w-0 opacity-0"
      />
      <Check />
      {label}
      <span className="num ml-auto text-xs text-dim">{count}</span>
    </label>
  );
}

export function FilterRail({
  groups,
  query,
  counts,
}: {
  groups: FilterGroup[];
  query: CatalogQuery;
  counts: Record<string, number>;
}) {
  const router = useRouter();
  const pathname = usePathname();

  function apply(next: CatalogQuery) {
    // scroll:false — переключение фильтра не должно швырять страницу наверх.
    router.replace(`${pathname}${queryToSearch(next)}`, { scroll: false });
  }

  return (
    <aside className="sticky top-[100px] wide:max-show:static wide:max-show:rounded-[12px]">
      {groups.map((group, i) => (
        <div key={group.key} className={i === 0 ? "pb-[22px]" : "border-t border-hair-soft py-[22px]"}>
          <h3 className="lab mb-3.5">{group.title}</h3>
          {group.options.map((value) => (
            <Option
              key={value}
              label={value}
              checked={query[group.key].includes(value)}
              count={counts[`${group.key}:${value}`] ?? 0}
              onToggle={() => apply(toggleValue(query, group.key, value))}
            />
          ))}
        </div>
      ))}
    </aside>
  );
}

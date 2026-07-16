"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  EMPTY_QUERY,
  isEmptyQuery,
  queryToSearch,
  toggleValue,
  type CatalogQuery,
  type FilterKey,
} from "@/lib/catalog-filters";

type Chip = { group: FilterKey; value: string };

function chipsOf(query: CatalogQuery): Chip[] {
  return (["kind", "form", "size"] as const).flatMap((group) =>
    query[group].map((value) => ({ group, value })),
  );
}

export function ActiveChips({ query }: { query: CatalogQuery }) {
  const router = useRouter();
  const pathname = usePathname();

  function apply(next: CatalogQuery) {
    router.replace(`${pathname}${queryToSearch(next)}`, { scroll: false });
  }

  if (isEmptyQuery(query)) {
    return <span className="text-[13px] text-dim">Фильтры не выбраны</span>;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chipsOf(query).map((chip) => (
        <span key={`${chip.group}:${chip.value}`} className="chip">
          {chip.value}
          <button
            type="button"
            aria-label={`Убрать «${chip.value}»`}
            onClick={() => apply(toggleValue(query, chip.group, chip.value))}
            className="leading-none text-mut transition-colors hover:text-jade"
          >
            ×
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={() => apply(EMPTY_QUERY)}
        className="text-[12px] text-dim underline underline-offset-[3px] transition-colors hover:text-fg"
      >
        Сбросить всё
      </button>
    </div>
  );
}

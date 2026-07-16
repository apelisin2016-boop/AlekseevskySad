// Фильтры каталога «Оранжереи» (§9).
//
// Источник правды — searchParams, а не состояние в памяти: ссылка на
// «пихты, шаровидные» должна шариться и индексироваться.
// Формат: ?kind=Пихты&kind=Ели&form=Шаровидная&size=до+1+м
//
// Между группами — И, внутри группы — ИЛИ.
//
// Фильтра по наличию здесь сознательно нет. Питомник не ведёт учёт остатков
// и не может за них поручиться, поэтому витрина не делает утверждений
// «в наличии» — вместо этого честное «наличие уточняйте по телефону».
// Когда учёт появится, вернуть группу — дело нескольких строк.

import {
  CROWN_FORMS,
  KINDS,
  SIZE_BUCKETS_10Y,
  kindFromCategorySlug,
  type Kind,
} from "@/lib/plant-facts";
import type { ProductListItem } from "@/lib/catalog";

export type CatalogItem = ProductListItem & { kind: Kind | null };

export function toCatalogItem(p: ProductListItem): CatalogItem {
  return { ...p, kind: kindFromCategorySlug(p.category.slug) };
}

export type FilterKey = "kind" | "form" | "size";
export type CatalogQuery = Record<FilterKey, string[]>;

export const EMPTY_QUERY: CatalogQuery = { kind: [], form: [], size: [] };

type RawParams = Record<string, string | string[] | undefined>;

function list(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export function parseCatalogQuery(sp: RawParams): CatalogQuery {
  // Значения, которых нет в словарях, отбрасываем: иначе кто угодно может
  // подсунуть в URL мусор и получить пустую выдачу вместо честного каталога.
  const allowed = (values: string[], dict: readonly string[]) =>
    values.filter((v) => dict.includes(v));

  return {
    kind: allowed(list(sp.kind), KINDS),
    form: allowed(list(sp.form), CROWN_FORMS),
    size: allowed(list(sp.size), SIZE_BUCKETS_10Y),
  };
}

export function isEmptyQuery(q: CatalogQuery): boolean {
  return !q.kind.length && !q.form.length && !q.size.length;
}

function valueOf(item: CatalogItem, key: FilterKey): string | null {
  if (key === "kind") return item.kind;
  if (key === "form") return item.crownForm || null;
  return item.sizeBucket || null;
}

export function matches(item: CatalogItem, q: CatalogQuery): boolean {
  return (["kind", "form", "size"] as const).every((key) => {
    if (!q[key].length) return true;
    const value = valueOf(item, key);
    return !!value && q[key].includes(value);
  });
}

export function applyQuery(items: CatalogItem[], q: CatalogQuery): CatalogItem[] {
  return items.filter((item) => matches(item, q));
}

// Счётчик у пункта фильтра показывает, сколько сортов даст этот пункт
// с учётом ОСТАЛЬНЫХ выбранных групп, но без учёта своей собственной.
// Иначе, выбрав «Пихты», вы увидите нули у всех прочих видов и решите,
// что фильтр сломан.
export function countFor(
  items: CatalogItem[],
  q: CatalogQuery,
  group: FilterKey,
  value: string,
): number {
  const probe: CatalogQuery = { ...q, [group]: [value] };
  return items.filter((item) => matches(item, probe)).length;
}

export type FilterGroup = {
  key: FilterKey;
  title: string;
  options: readonly string[];
};

// Группы фильтров. Показываем только те, где данные реально есть:
// «Размер через 10 лет» появится сам, когда питомник заполнит sizeBucket.
export function availableGroups(items: CatalogItem[]): FilterGroup[] {
  const groups: FilterGroup[] = [
    { key: "kind", title: "Вид", options: KINDS },
    { key: "form", title: "Форма кроны", options: CROWN_FORMS },
    { key: "size", title: "Размер через 10 лет", options: SIZE_BUCKETS_10Y },
  ];

  return groups
    .map((g) => ({
      ...g,
      options: g.options.filter((value) => items.some((item) => valueOf(item, g.key) === value)),
    }))
    .filter((g) => g.options.length > 0);
}

// Пустые группы в URL не пишем, чтобы ссылка оставалась короткой и читаемой.
export function queryToSearch(q: CatalogQuery): string {
  const sp = new URLSearchParams();
  for (const key of ["kind", "form", "size"] as const) {
    for (const value of q[key]) sp.append(key, value);
  }
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export function toggleValue(q: CatalogQuery, group: FilterKey, value: string): CatalogQuery {
  const current = q[group];
  const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
  return { ...q, [group]: next };
}

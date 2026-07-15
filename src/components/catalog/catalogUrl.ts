// Утилиты синхронизации фильтров каталога с URL (§9: фильтры в searchParams).

export const PARAM = {
  kind: "kind",
  form: "form",
  size: "size",
  stock: "stock",
} as const;

export type FilterKey = keyof typeof PARAM;

// Строит query-строку, переключая значение в группе (multi-select)
export function toggleParam(
  current: URLSearchParams,
  key: string,
  value: string
): string {
  const next = new URLSearchParams(current.toString());
  const existing = next.getAll(key);
  next.delete(key);
  if (existing.includes(value)) {
    existing.filter((v) => v !== value).forEach((v) => next.append(key, v));
  } else {
    existing.forEach((v) => next.append(key, v));
    next.append(key, value);
  }
  return next.toString();
}

export function removeValue(
  current: URLSearchParams,
  key: string,
  value: string
): string {
  const next = new URLSearchParams(current.toString());
  const existing = next.getAll(key).filter((v) => v !== value);
  next.delete(key);
  existing.forEach((v) => next.append(key, v));
  return next.toString();
}

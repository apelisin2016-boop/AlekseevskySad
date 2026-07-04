// Общие константы каталога, используемые и на сервере, и в клиентских
// компонентах (без импорта Prisma).

// Диапазоны высоты растения (см), парсим из label варианта («60–80 см, C5» → 60)
export const SIZE_BUCKETS = {
  sm: { label: "до 40 см", min: 0, max: 39 },
  md: { label: "40–80 см", min: 40, max: 80 },
  lg: { label: "80–120 см", min: 80, max: 120 },
  xl: { label: "выше 120 см", min: 120, max: Infinity },
} as const;
export type SizeBucket = keyof typeof SIZE_BUCKETS;

export function variantHeight(label: string): number | null {
  const m = label.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : null;
}

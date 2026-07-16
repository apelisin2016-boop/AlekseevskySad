// Факты о растении, которые дизайн-система («Оранжерея», §8) ожидает от сорта,
// но которых нет в исходных данных отдельными полями.
//
// Принцип: НИЧЕГО НЕ ВЫДУМЫВАЕМ. Всё здесь либо выводится из данных питомника
// (категория, название, описание, careInfo), либо остаётся пустым — и тогда
// соответствующий блок витрины просто не показывается.
//
// Размеры во времени (heightNow/height10y/height20y, size10y, growthPerYear)
// вывести неоткуда — это измеряемые факты, их заполняет питомник.

// ── Вид: крупная группа для фильтра каталога ──
// Категории в БД мельче (ели обыкновенные/колючие/сербские/чёрные), фильтру
// нужна крупная группировка.
export const KINDS = ["Пихты", "Ели", "Сосны", "Лиственницы", "Туи", "Клёны"] as const;
export type Kind = (typeof KINDS)[number];

const KIND_BY_CATEGORY: Record<string, Kind> = {
  pihty: "Пихты",
  "eli-obyknovennye": "Ели",
  "eli-kolyuchie": "Ели",
  "eli-serbskie": "Ели",
  "eli-chernye": "Ели",
  sosny: "Сосны",
  listvennicy: "Лиственницы",
  tui: "Туи",
  kleny: "Клёны",
};

export function kindFromCategorySlug(slug: string): Kind | null {
  return KIND_BY_CATEGORY[slug] ?? null;
}

// ── Форма кроны ──
export const CROWN_FORMS = [
  "Шаровидная",
  "Подушковидная",
  "Коническая",
  "Колонновидная",
  "Стелющаяся",
  "Плакучая на штамбе",
] as const;
export type CrownForm = (typeof CROWN_FORMS)[number];

// Порядок правил значим: «плакучая на штамбе» проверяется первой, иначе
// плакучий сорт на штамбе поймается более общим правилом (шаровидная и т.п.).
const CROWN_RULES: { form: CrownForm; test: RegExp }[] = [
  { form: "Плакучая на штамбе", test: /плакуч|пендул|pendula|weeper|повисл/i },
  { form: "Стелющаяся", test: /стелющ|почвопокров|распростёрт|распростерт|procumbens|repens|стланик/i },
  { form: "Колонновидная", test: /колонновид|колоновид|фастигиат|fastigiat|узкопирамидал/i },
  { form: "Подушковидная", test: /подушковид|подушк/i },
  { form: "Шаровидная", test: /шаровид|шарообраз|globos|округл(ая|ой) крон/i },
  { form: "Коническая", test: /конич|пирамидал|conica/i },
];

// Ищем форму в названии + описании: это данные питомника, а не наша выдумка.
// Не нашли — возвращаем null, сорт просто не попадёт в фильтр по форме.
export function deriveCrownForm(nameRu: string, description: string): CrownForm | null {
  const haystack = `${nameRu} ${description}`;
  for (const rule of CROWN_RULES) {
    if (rule.test.test(haystack)) return rule.form;
  }
  return null;
}

// ── Размер через 10 лет: корзины для фильтра каталога ──
// Вывести неоткуда: это измеряемый факт, его заполняет питомник в plants.ts.
// Пока ни у одного сорта не заполнено — группа фильтра не показывается.
export const SIZE_BUCKETS_10Y = ["до 1 м", "1–2 м", "выше 2 м"] as const;
export type SizeBucket10y = (typeof SIZE_BUCKETS_10Y)[number];

// ── Освещение и почва ──
// careInfo хранится плоским текстом вида:
//   «Освещение: ...\nПочва: ...\nПолив: ...\nЗимостойкость: ...»
// Вытаскиваем нужную секцию и подрезаем до первого предложения — в паспорт
// нужна строка, а не абзац.
function careSection(careInfo: string, label: string): string {
  const line = careInfo
    .split(/\n+/)
    .find((l) => l.trim().toLowerCase().startsWith(`${label.toLowerCase()}:`));
  if (!line) return "";

  const value = line.slice(line.indexOf(":") + 1).trim();
  const firstSentence = value.split(/(?<=\.)\s/)[0] ?? value;
  return firstSentence.replace(/\.$/, "").trim();
}

export function deriveLight(careInfo: string): string {
  return careSection(careInfo, "Освещение");
}

export function deriveSoil(careInfo: string): string {
  return careSection(careInfo, "Почва");
}

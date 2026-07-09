import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const PROJECT_ROOT = process.cwd();
const SOURCE_CANDIDATES = [
  process.argv[2],
  path.join(PROJECT_ROOT, "растения_с_19_48.txt"),
  path.join(PROJECT_ROOT, "растения с 19 48.txt"),
  path.join(PROJECT_ROOT, "..", "растения с 19 48.txt"),
].filter(Boolean);

const EXPECTED_GROUPS = [
  ["Пихты", "abies-koreana-brillant abies-koreana-kohouts-icebreaker abies-koreana-silver-show abies-koreana-tundra abies-alba-pyramidalis abies-lasiocarpa-compacta abies-concolor-compacta abies-balsamea-piccolo abies-koreana-luminetta abies-veitchii-pendula abies-koreana-starkers-dwarf abies-koreana-blue-magic abies-alba-mlada-boleslav abies-cephalonica-meyers-dwarf abies-alba"],
  ["Ели обыкновенные", "picea-abies-formanek picea-abies-procumbens picea-abies-frohburg picea-abies-goblin picea-abies-inversa picea-abies-pygmaea"],
  ["Ели колючие", "picea-pungens-iseli-fastigiate picea-pungens-bialobok picea-pungens-erich-frahm picea-pungens-glauca-pendula picea-pungens-la-junta picea-pungens-la-junta-shtamb picea-pungens-walbrun picea-pungens-scottie picea-pungens-nidiformis-kalous"],
  ["Ели сербские", "picea-omorika-pendula-bruns picea-omorika-peve-tijn"],
  ["Ели чёрные", "picea-mariana-nana"],
  ["Сосны", "pinus-mugo-winter-gold pinus-mugo-wintersonne pinus-mugo-litomysl pinus-strobus-radiata pinus-strobus-pendula"],
  ["Лиственницы", "larix-decidua-repens larix-decidua-kornik larix-kaempferi-diana larix-kaempferi-stiff-weeper"],
  ["Туи", "thuja-occidentalis-holmstrup thuja-occidentalis-stolwijk"],
  ["Клёны", "acer-platanoides-purple-globe acer-platanoides-globosum"],
];

const EXPECTED = EXPECTED_GROUPS.flatMap(([category, slugs]) =>
  slugs.split(/\s+/).map((slug) => ({ category, slug }))
);

const SOURCE_SLUG_BY_LATIN = new Map([
  ["Abies koreana 'Brilliant'", "abies-koreana-brillant"],
  ["Abies koreana 'Kohout's Icebreaker'", "abies-koreana-kohouts-icebreaker"],
  ["Abies koreana 'Silvershow'", "abies-koreana-silver-show"],
  ["Abies koreana 'Tundra'", "abies-koreana-tundra"],
  ["Abies alba 'Pyramidalis'", "abies-alba-pyramidalis"],
  ["Abies lasiocarpa 'Compacta'", "abies-lasiocarpa-compacta"],
  ["Abies concolor 'Compacta'", "abies-concolor-compacta"],
  ["Abies balsamea 'Piccolo'", "abies-balsamea-piccolo"],
  ["Abies koreana 'Luminetta'", "abies-koreana-luminetta"],
  ["Abies veitchii 'Pendula'", "abies-veitchii-pendula"],
  ["Abies koreana 'Starker's Dwarf'", "abies-koreana-starkers-dwarf"],
  ["Abies koreana 'Blue Magic'", "abies-koreana-blue-magic"],
  ["Abies alba 'Mladá Boleslav'", "abies-alba-mlada-boleslav"],
  ["Abies cephalonica 'Mayer's Dwarf'", "abies-cephalonica-meyers-dwarf"],
  ["Abies alba", "abies-alba"],
  ["Picea abies 'Formanek'", "picea-abies-formanek"],
  ["Picea abies 'Procumbens'", "picea-abies-procumbens"],
  ["Picea abies 'Frohburg'", "picea-abies-frohburg"],
  ["Picea abies 'Goblin'", "picea-abies-goblin"],
  ["Picea abies 'Inversa'", "picea-abies-inversa"],
  ["Picea abies 'Pygmaea'", "picea-abies-pygmaea"],
  ["Picea pungens 'Iseli Fastigiate'", "picea-pungens-iseli-fastigiate"],
  ["Picea pungens 'Iseli Fastigiata'", "picea-pungens-iseli-fastigiate"],
  ["Picea pungens 'Bialobok'", "picea-pungens-bialobok"],
  ["Picea pungens 'Erich Frahm'", "picea-pungens-erich-frahm"],
  ["Picea pungens 'Glauca Pendula'", "picea-pungens-glauca-pendula"],
  ["Picea pungens 'La Junta'", "picea-pungens-la-junta"],
  ["Picea pungens 'Waldbrunn'", "picea-pungens-walbrun"],
  ["Picea pungens 'Scottie'", "picea-pungens-scottie"],
  ["Picea pungens 'Nidiformis Kalous'", "picea-pungens-nidiformis-kalous"],
  ["Picea omorika 'Pendula Bruns'", "picea-omorika-pendula-bruns"],
  ["Picea omorika 'Peve Tijn'", "picea-omorika-peve-tijn"],
  ["Picea mariana 'Nana'", "picea-mariana-nana"],
  ["Pinus mugo 'Winter Gold'", "pinus-mugo-winter-gold"],
  ["Pinus mugo 'Wintersonne'", "pinus-mugo-wintersonne"],
  ["Pinus mugo 'Litomyšl'", "pinus-mugo-litomysl"],
  ["Pinus strobus 'Radiata'", "pinus-strobus-radiata"],
  ["Pinus strobus 'Pendula'", "pinus-strobus-pendula"],
  ["Larix decidua 'Repens'", "larix-decidua-repens"],
  ["Larix decidua 'Kórnik'", "larix-decidua-kornik"],
  ["Larix kaempferi 'Diana'", "larix-kaempferi-diana"],
  ["Larix kaempferi 'Stiff Weeper'", "larix-kaempferi-stiff-weeper"],
  ["Thuja occidentalis 'Holmstrup'", "thuja-occidentalis-holmstrup"],
  ["Thuja occidentalis 'Stolwijk'", "thuja-occidentalis-stolwijk"],
  ["Acer platanoides 'Purple Globe'", "acer-platanoides-purple-globe"],
  ["Acer platanoides 'Globosum'", "acer-platanoides-globosum"],
]);

const LATIN_TO_CHECK = [
  "Luminetta",
  "Starker's Dwarf",
  "Scottie",
  "Nidiformis Kalous",
  "Radiata",
  "Purple Globe",
  "Meyers/Mayer's Dwarf",
];

function loadEnv() {
  const envPath = path.join(PROJECT_ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    process.env[match[1]] = value;
  }
}

function findSourcePath() {
  const found = SOURCE_CANDIDATES.find((candidate) => candidate && fs.existsSync(candidate));
  if (!found) {
    throw new Error(`Не найден файл-источник. Проверенные пути: ${SOURCE_CANDIDATES.join(", ")}`);
  }
  return found;
}

function normalizeText(value) {
  return String(value ?? "")
    .replace(/\r/g, "")
    .replace(/ё/g, "е")
    .replace(/Ё/g, "Е")
    .replace(/[“”]/g, '"')
    .replace(/[«»]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function stripMarkdown(value) {
  return normalizeText(value)
    .replace(/-\s+\*\*([^*]+):\*\*/g, "$1:")
    .replace(/\*\*/g, "")
    .replace(/^\s*-\s+/gm, "")
    .trim();
}

function parseTitle(title) {
  const match = title.trim().match(/^(.*)\s+\(([^()]*)\)\s*$/);
  if (!match) return { ru: title.trim(), lat: "" };
  return { ru: match[1].trim(), lat: match[2].trim() };
}

function parseSourceBlock(block, fallbackCategory) {
  const entryBlock = block.replace(/\n---\s*\n[\s\S]*$/g, "");
  const mdRu = entryBlock.match(/\*\*Название \(RU\):\*\*\s*([^\n]+)/);
  const mdLat = entryBlock.match(/\*\*Название \(LAT\):\*\*\s*([^\n]+)/);
  const heading = entryBlock.match(/^(?:###\s*)?\d+\.\s+([^\n]+)/m)?.[1] ?? "";
  const title = mdRu
    ? { ru: mdRu[1].trim(), lat: mdLat?.[1]?.trim() ?? "" }
    : parseTitle(heading);

  const category =
    entryBlock.match(/(?:^|\n)Категория:\s*([^\n(]+)/)?.[1]?.trim() ??
    fallbackCategory?.replace(/^Категория:\s*/, "").trim() ??
    "";

  const description =
    entryBlock.match(/Описание:\s*([\s\S]*?)\n\s*Уход:/)?.[1] ??
    entryBlock.match(/\*\*Описание:\*\*\s*([\s\S]*?)(?=\n-\s+\*\*Уход:\*\*)/)?.[1] ??
    "";
  const care =
    entryBlock.match(/Уход:\s*([\s\S]*)/)?.[1] ??
    entryBlock.match(/\*\*Уход:\*\*\s*([\s\S]*)/)?.[1] ??
    "";

  let slug = SOURCE_SLUG_BY_LATIN.get(title.lat);
  if (title.lat === "Picea pungens 'La Junta'" && /на штамбе/i.test(title.ru)) {
    slug = "picea-pungens-la-junta-shtamb";
  }

  return {
    ru: title.ru,
    lat: title.lat,
    category,
    description: stripMarkdown(description),
    care: stripMarkdown(care),
    slug,
    block,
  };
}

function parseSource(source) {
  const normalized = source.replace(/\r\n/g, "\n");
  const headingPattern = /(?:^|\n)(?:###\s*)?(\d+)\.\s+[^\n]+/g;
  const headings = [...normalized.matchAll(headingPattern)];
  const entries = [];

  for (let index = 0; index < headings.length; index += 1) {
    const start = headings[index].index + (headings[index][0].startsWith("\n") ? 1 : 0);
    const end = index + 1 < headings.length ? headings[index + 1].index : normalized.length;
    const block = normalized.slice(start, end).trim();
    const before = normalized.slice(0, start);
    const categoryHeader = [...before.matchAll(/## Категория:\s*([^\n]+)/g)].at(-1)?.[1];
    const parsed = parseSourceBlock(block, categoryHeader);
    parsed.sourceNumber = headings[index][1];
    entries.push(parsed);
  }

  return entries;
}

function variantKey(label) {
  const value = normalizeText(label).replace(/С-/g, "C-");
  const parts = [];
  const container = value.match(/\bC-(5|10|15)\b/i)?.[0]?.toUpperCase();
  if (container) parts.push(container);
  if (/сумк|grow bag/i.test(value)) parts.push("В сумке");
  if (/штамб/i.test(value)) parts.push("Штамб");
  return parts.length ? parts.join(" + ") : value;
}

function sourceVariants(block) {
  return block
    .split(/\n/)
    .map((line) => line.trim())
    .filter((line) => /[—-]\s*[\d\s]+\s*₽/.test(line))
    .map((line) => {
      const price = Number(line.match(/[—-]\s*([\d\s]+)\s*₽/)?.[1]?.replace(/\s/g, "") ?? 0);
      const stock = /Наличие уточнять/i.test(line)
        ? 0
        : Number(line.match(/в наличии:\s*(\d+)\s*шт\./i)?.[1] ?? 0);
      const label = line.replace(/^\-\s*/, "").split(/[—-]\s*[\d\s]+\s*₽/)[0].trim();
      return { key: variantKey(label), price, stock };
    })
    .sort((a, b) => a.key.localeCompare(b.key) || a.price - b.price || a.stock - b.stock);
}

function dbVariants(product) {
  return product.variants
    .map((variant) => ({
      key: variantKey(variant.label),
      price: variant.price,
      stock: variant.stockQty,
    }))
    .sort((a, b) => a.key.localeCompare(b.key) || a.price - b.price || a.stock - b.stock);
}

function variantsEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function latinFormatIssue(latin) {
  if (!latin) return "латынь отсутствует";
  if (/[‘’“”]/.test(latin)) return "используются типографские кавычки вместо прямых";
  const firstQuote = latin.indexOf("'");
  if (firstQuote >= 0 && (!latin.endsWith("'") || firstQuote === latin.length - 1)) {
    return "культивар должен быть в прямых одиночных кавычках";
  }
  if (!/^[A-Z][a-z]+ [a-z][A-Za-záéíóúýÁÉÍÓÚÝšŠžŽřŘčČůŮäöüëï-]+/.test(latin)) {
    return "не распознан формат род + вид";
  }
  return "";
}

function sameText(current, source) {
  const left = stripMarkdown(current);
  const right = stripMarkdown(source);
  return left === right || left.includes(right) || right.includes(left);
}

function mdEscape(value) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
}

loadEnv();
const sourcePath = findSourcePath();
const source = fs.readFileSync(sourcePath, "utf8");
const sourceEntries = parseSource(source);
const sourceBySlug = new Map(sourceEntries.filter((entry) => entry.slug).map((entry) => [entry.slug, entry]));
const unmappedSource = sourceEntries.filter((entry) => !entry.slug);

const prisma = new PrismaClient();
const products = await prisma.product.findMany({
  include: {
    category: true,
    variants: { orderBy: { price: "asc" } },
    images: { orderBy: { sortOrder: "asc" } },
  },
});
await prisma.$disconnect();

const bySlug = new Map(products.map((product) => [product.slug, product]));
const expectedSlugs = new Set(EXPECTED.map((item) => item.slug));
const publishedExtra = products.filter((product) => product.published && !expectedSlugs.has(product.slug));
const duplicateSlugs = [...new Set(products.map((product) => product.slug).filter((slug, index, all) => all.indexOf(slug) !== index))];

const rows = EXPECTED.map((expected, index) => {
  const product = bySlug.get(expected.slug);
  const sourceEntry = sourceBySlug.get(expected.slug);
  const issues = [];

  if (!product) issues.push("нет товара в базе с этим slug");
  if (!sourceEntry) issues.push("не найден блок в файле-источнике");

  if (product) {
    if (!product.published) issues.push("published=false");
    if (product.slug !== expected.slug) issues.push(`slug отличается от эталона: ${product.slug}`);
    if (product.category.name !== expected.category) {
      issues.push(`категория не по эталону: база «${product.category.name}», ожидается «${expected.category}»`);
    }
  }

  if (product && sourceEntry) {
    if (normalizeText(product.nameRu) !== normalizeText(sourceEntry.ru)) {
      issues.push(`RU: база «${product.nameRu}», источник «${sourceEntry.ru}»`);
    }
    if (product.nameLat !== sourceEntry.lat) {
      issues.push(`LAT: база «${product.nameLat}», источник «${sourceEntry.lat}»`);
    }
    const latinIssue = latinFormatIssue(product.nameLat);
    if (latinIssue) issues.push(`формат латыни: ${latinIssue}`);
    if (sourceEntry.category && product.category.name !== sourceEntry.category) {
      issues.push(`категория от источника: база «${product.category.name}», источник «${sourceEntry.category}»`);
    }
    const fromSource = sourceVariants(sourceEntry.block);
    const fromDb = dbVariants(product);
    if (!variantsEqual(fromDb, fromSource)) {
      issues.push(`варианты/цены/остатки: база ${JSON.stringify(fromDb)}, источник ${JSON.stringify(fromSource)}`);
    }
    if (!product.description || !sameText(product.description, sourceEntry.description)) {
      issues.push("описание отличается от источника или отсутствует");
    }
    if (!product.careInfo || !sameText(product.careInfo, sourceEntry.care)) {
      issues.push("уход отличается от источника или отсутствует");
    }
  }

  return {
    number: index + 1,
    name: product?.nameRu ?? sourceEntry?.ru ?? "",
    slug: expected.slug,
    status: issues.length ? "расхождение" : "OK",
    comment: issues.length ? issues.join("; ") : "Совпадает с эталоном и источником",
  };
});

const okCount = rows.filter((row) => row.status === "OK").length;
const report = [
  "# Проверка каталога",
  "",
  `Источник: \`${sourcePath}\``,
  `Дата проверки: ${new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })}`,
  "",
  "## Итог",
  "",
  `- Строк в отчете: ${rows.length}`,
  `- OK: ${okCount}`,
  `- С расхождениями: ${rows.length - okCount}`,
  `- Опубликованных товаров вне эталонных 46: ${publishedExtra.length}${publishedExtra.length ? ` (${publishedExtra.map((product) => product.slug).join(", ")})` : ""}`,
  `- Дубли slug: ${duplicateSlugs.length ? duplicateSlugs.join(", ") : "нет"}`,
  `- Блоков источника без сопоставления по slug: ${unmappedSource.length ? unmappedSource.map((entry) => `${entry.sourceNumber}. ${entry.ru}`).join("; ") : "нет"}`,
  "",
  "## Таблица сверки",
  "",
  "| № | Название | slug | Статус | Комментарий |",
  "|---:|---|---|---|---|",
  ...rows.map((row) =>
    `| ${row.number} | ${mdEscape(row.name)} | \`${row.slug}\` | ${row.status} | ${mdEscape(row.comment)} |`
  ),
  "",
  "## Латынь под вопросом",
  "",
  ...LATIN_TO_CHECK.map((name) => `- ${name}: сверить вручную`),
  "",
  "## Примечания для фото",
  "",
  "- Галерея поддерживается моделью `ProductImage[]`: у товара может быть несколько изображений, сортировка идет по `sortOrder`.",
  "- Обложка карточки берется как первое изображение товара (`images[0]`).",
  "- Товары без изображений остаются опубликованными и показывают плейсхолдер «Фото скоро».",
  "- `picea-pungens-la-junta` и `picea-pungens-la-junta-shtamb` проверяются как разные slug-и.",
  "",
].join("\n");

await fsp.writeFile(path.join(PROJECT_ROOT, "catalog-check.md"), report, "utf8");
console.log(`catalog-check.md создан: ${rows.length} строк, OK ${okCount}, расхождения ${rows.length - okCount}`);

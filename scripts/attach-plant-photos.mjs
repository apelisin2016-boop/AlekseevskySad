import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const PROJECT_ROOT = process.cwd();
const PHOTO_ROOT = path.join(PROJECT_ROOT, "plant-photos");
const UPLOADS_DIR = path.join(PROJECT_ROOT, "uploads");
const REPORT_PATH = path.join(PROJECT_ROOT, "plant-photos-report.md");
const IMPORT_PREFIX = "catalog-";
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const DRY_RUN = process.argv.includes("--dry-run");
const SLUG_ALIASES = new Map([
  ["abies-cephalonica-mayers-dwarf", "abies-cephalonica-meyers-dwarf"],
  ["picea-pungens-iseli-fastigiata", "picea-pungens-iseli-fastigiate"],
]);

const EXPECTED_SLUGS = new Set(
  `abies-koreana-brillant abies-koreana-kohouts-icebreaker abies-koreana-silver-show abies-koreana-tundra abies-alba-pyramidalis abies-lasiocarpa-compacta abies-concolor-compacta abies-balsamea-piccolo abies-koreana-luminetta abies-veitchii-pendula abies-koreana-starkers-dwarf abies-koreana-blue-magic abies-alba-mlada-boleslav abies-cephalonica-meyers-dwarf abies-alba picea-abies-formanek picea-abies-procumbens picea-abies-frohburg picea-abies-goblin picea-abies-inversa picea-abies-pygmaea picea-pungens-iseli-fastigiate picea-pungens-bialobok picea-pungens-erich-frahm picea-pungens-glauca-pendula picea-pungens-la-junta picea-pungens-la-junta-shtamb picea-pungens-walbrun picea-pungens-scottie picea-pungens-nidiformis-kalous picea-omorika-pendula-bruns picea-omorika-peve-tijn picea-mariana-nana pinus-mugo-winter-gold pinus-mugo-wintersonne pinus-mugo-litomysl pinus-strobus-radiata pinus-strobus-pendula larix-decidua-repens larix-decidua-kornik larix-kaempferi-diana larix-kaempferi-stiff-weeper thuja-occidentalis-holmstrup thuja-occidentalis-stolwijk acer-platanoides-purple-globe acer-platanoides-globosum`.split(/\s+/)
);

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

async function walkFiles(dir) {
  const entries = await fsp.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walkFiles(full));
    else files.push(full);
  }
  return files;
}

function parsePhotoName(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const base = path.basename(filePath, ext);
  const numbered = base.match(/^(.*)-(\d+)$/);
  const rawSlug = numbered ? numbered[1] : base;
  const slug = SLUG_ALIASES.get(rawSlug) ?? rawSlug;
  return {
    ext,
    rawSlug,
    slug,
    order: numbered ? Number(numbered[2]) : 1,
  };
}

function uploadName(slug, order, ext) {
  const suffix = order === 1 ? "" : `-${order}`;
  return `${IMPORT_PREFIX}${slug}${suffix}${ext === ".jpeg" ? ".jpg" : ext}`;
}

function mdEscape(value) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
}

loadEnv();

if (!fs.existsSync(PHOTO_ROOT)) {
  throw new Error(`Папка с фото не найдена: ${PHOTO_ROOT}`);
}

const prisma = new PrismaClient();
const products = await prisma.product.findMany({
  where: { slug: { in: [...EXPECTED_SLUGS] } },
  include: { images: true },
});
const productBySlug = new Map(products.map((product) => [product.slug, product]));

const allFiles = (await walkFiles(PHOTO_ROOT)).filter((file) => ALLOWED_EXT.has(path.extname(file).toLowerCase()));
const filesBySlug = new Map();
const unmatchedFiles = [];
const aliasMatches = [];

for (const file of allFiles) {
  const parsed = parsePhotoName(file);
  if (!EXPECTED_SLUGS.has(parsed.slug) || !productBySlug.has(parsed.slug)) {
    unmatchedFiles.push({ file, reason: "нет товара с точным slug" });
    continue;
  }
  if (parsed.rawSlug !== parsed.slug) {
    aliasMatches.push({ file, from: parsed.rawSlug, to: parsed.slug });
  }
  if (!filesBySlug.has(parsed.slug)) filesBySlug.set(parsed.slug, []);
  filesBySlug.get(parsed.slug).push({ ...parsed, file });
}

for (const files of filesBySlug.values()) {
  files.sort((a, b) => a.order - b.order || a.file.localeCompare(b.file));
}

const attached = [];
const placeholders = [];

if (!DRY_RUN) {
  await fsp.mkdir(UPLOADS_DIR, { recursive: true });
}

for (const slug of EXPECTED_SLUGS) {
  const product = productBySlug.get(slug);
  const files = filesBySlug.get(slug) ?? [];
  if (!product || files.length === 0) {
    placeholders.push(slug);
    continue;
  }

  const previousImportImages = product.images.filter((image) =>
    image.url.startsWith(`/uploads/${IMPORT_PREFIX}${slug}`)
  );

  if (!DRY_RUN) {
    for (const image of previousImportImages) {
      await prisma.productImage.delete({ where: { id: image.id } });
      const localName = path.basename(image.url);
      await fsp.rm(path.join(UPLOADS_DIR, localName), { force: true });
    }

    for (const [index, file] of files.entries()) {
      const name = uploadName(slug, file.order, file.ext);
      await fsp.copyFile(file.file, path.join(UPLOADS_DIR, name));
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: `/uploads/${name}`,
          alt: product.nameRu,
          sortOrder: index,
        },
      });
    }
  }

  attached.push({
    slug,
    count: files.length,
    files: files.map((file) => path.relative(PROJECT_ROOT, file.file)),
  });
}

await prisma.$disconnect();

const report = [
  "# Отчет по привязке фото",
  "",
  `Режим: ${DRY_RUN ? "dry-run, без записи" : "запись в uploads/ и ProductImage"}`,
  `Папка: \`${PHOTO_ROOT}\``,
  `Дата: ${new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })}`,
  "",
  "## Получили фото",
  "",
  attached.length
    ? "| slug | Фото | Файлы |\n|---|---:|---|\n" + attached.map((item) =>
        `| \`${item.slug}\` | ${item.count} | ${mdEscape(item.files.join(", "))} |`
      ).join("\n")
    : "Нет совпавших фото.",
  "",
  "## Остались с плейсхолдером",
  "",
  placeholders.length ? placeholders.map((slug) => `- \`${slug}\``).join("\n") : "Нет.",
  "",
  "## Файлы без сопоставления",
  "",
  unmatchedFiles.length
    ? unmatchedFiles.map((item) => `- \`${path.relative(PROJECT_ROOT, item.file)}\` — ${item.reason}`).join("\n")
    : "Нет.",
  "",
  "## Файлы, сопоставленные по алиасу",
  "",
  aliasMatches.length
    ? aliasMatches.map((item) => `- \`${path.relative(PROJECT_ROOT, item.file)}\`: \`${item.from}\` → \`${item.to}\``).join("\n")
    : "Нет.",
  "",
  "## Правила",
  "",
  "- `{slug}.jpg/png/webp` или `{slug}-1`, `{slug}-2`, ... относятся к товару с точным slug.",
  "- `-1` или единственный файл получает `sortOrder=0` и становится обложкой карточки.",
  "- `picea-pungens-la-junta` и `picea-pungens-la-junta-shtamb` не смешиваются: совпадение только по полному имени файла.",
  "- Оптимизация/ресайз файлов отдельным пайплайном не реализованы; изображения копируются как есть, а Next/Image оптимизирует отдачу на странице.",
  "",
].join("\n");

await fsp.writeFile(REPORT_PATH, report, "utf8");
console.log(`${DRY_RUN ? "Проверка" : "Привязка"} завершена: фото получили ${attached.length}, плейсхолдер ${placeholders.length}, без сопоставления ${unmatchedFiles.length}`);

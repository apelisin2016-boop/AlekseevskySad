import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { plantsCatalog } from "./data/plants";
import { deriveCrownForm, deriveLight, deriveSoil } from "../src/lib/plant-facts";

const prisma = new PrismaClient();

// Реальные категории каталога (data-driven seeding — см. prisma/data/plants.ts)
const categoriesList = [
  { slug: "pihty", name: "Пихты", sortOrder: 1 },
  { slug: "eli-obyknovennye", name: "Ели обыкновенные", sortOrder: 2 },
  { slug: "eli-kolyuchie", name: "Ели колючие", sortOrder: 3 },
  { slug: "eli-serbskie", name: "Ели сербские", sortOrder: 4 },
  { slug: "eli-chernye", name: "Ели чёрные", sortOrder: 5 },
  { slug: "sosny", name: "Сосны", sortOrder: 6 },
  { slug: "listvennicy", name: "Лиственницы", sortOrder: 7 },
  { slug: "tui", name: "Туи", sortOrder: 8 },
  { slug: "kleny", name: "Клёны", sortOrder: 9 },
];

// Тестовые товары из первоначальной сборки — больше не пересеиваются,
// а помечаются черновиками (published: false), чтобы не путать с реальным
// каталогом, но не терять историю на случай, если на них уже есть заказы.
const LEGACY_TEST_PRODUCT_SLUGS = [
  "el-koljuchaja-glauca-globosa",
  "el-obyknovennaja-nidiformis",
  "sosna-gornaja-mops",
  "sosna-kedrovaja-sibirskaja",
  "mozhzhevelnik-kazackij-tamariscifolia",
  "mozhzhevelnik-skalnyj-blue-arrow",
  "tuja-zapadnaja-smaragd",
  "tuja-zapadnaja-danica",
  "pihta-korejskaja",
  "pihta-odnocvetnaja",
  "listvennitsa-evropejskaja-pendula",
  "listvennitsa-sibirskaja",
];

// Позиции старого каталога (48 сортов), которых нет в актуальном списке
// питомника на 46 позиций — не пересеиваются, снимаются с публикации по
// той же схеме, что и LEGACY_TEST_PRODUCT_SLUGS (история заказов не теряется).
const REMOVED_CATALOG_V2_SLUGS = [
  "abies-koreana-silberlocke",
  "abies-balsamea-nana",
  "picea-abies-nidiformis",
  "picea-abies-little-gem",
  "picea-abies-acrocona",
  "picea-abies-wills-zwerg",
  "picea-pungens-glauca-globosa",
  "picea-pungens-hoopsii",
  "picea-omorika-nana",
  "picea-omorika-pendula",
  "pinus-mugo-mughus",
  "pinus-mugo-pumilio",
  "pinus-mugo-gnom",
  "pinus-mugo-ophir",
  "pinus-mugo-carstenz-wintergold",
  "pinus-mugo-varella",
  "pinus-mugo-mops",
  "pinus-mugo-mini-mops",
  "pinus-mugo-benjamin",
  "pinus-mugo-humpa",
  "pinus-sylvestris-watereri",
  "pinus-nigra-nana",
  "picea-abies-karel",
  "picea-pungens-lucky-strike",
  "picea-pungens-blue-diamond",
  "pinus-mugo-golden-glow",
  "pinus-mugo-lemon-drop",
  "pinus-sylvestris-fastigiata",
  "pinus-cembra-glauca",
  "larix-kaempferi-blue-dwarf",
  "larix-decidua-puli",
  // старый slug пихты корейской «Айс Брейкер» — заменён на
  // abies-koreana-kohouts-icebreaker (то же растение, полное имя сорта)
  "abies-koreana-ice-breaker",
];

const blogPosts = [
  {
    slug: "kak-posadit-hvojnoe-osenju",
    title: "Как правильно посадить хвойное растение осенью",
    excerpt:
      "Осень — лучшее время для посадки хвойных с закрытой корневой системой. Разбираем сроки, подготовку ямы и типичные ошибки.",
    body: `Осень — лучшее время для посадки хвойных растений с закрытой корневой системой (в контейнере). Почва ещё тёплая, влаги достаточно, а растение успевает укорениться до морозов и весной сразу трогается в рост.

## Сроки

Для Вологодской области оптимально сажать с конца августа до начала октября. Позже — рискованно: корни не успеют закрепиться.

## Посадочная яма

Яма должна быть в 1,5–2 раза шире контейнера и такой же глубины. Главное правило: **корневая шейка остаётся на уровне земли**. Заглубление — самая частая причина гибели хвойных.

На дно тяжёлой глинистой почвы уложите дренаж 10–15 см (щебень, керамзит). Засыпайте смесью садовой земли с верховым торфом и песком (2:1:1).

## После посадки

1. Обильно полейте — 2–3 ведра даже в дождь, чтобы почва осела и обняла корневой ком.
2. Замульчируйте приствольный круг корой или щепой слоем 5–7 см.
3. До заморозков поливайте раз в неделю — хвойные уходят в зиму «напоённые».

## Частые ошибки

- Заглубление корневой шейки.
- Свежий навоз в яме — сожжёт корни.
- Посадка крупномеров без раскручивания кома.

Если сомневаетесь — привозите фото участка, подскажем, что и куда посадить. А при заказе доставки наши специалисты помогут с посадкой.`,
    draft: false,
    daysAgo: 12,
  },
  {
    slug: "zashchita-hvojnyh-ot-vesennego-solntsa",
    title: "Весенние ожоги хвойных: как защитить растения в феврале–марте",
    excerpt:
      "Побурение хвои весной — это не болезнь, а солнечный ожог. Рассказываем, какие растения в группе риска и как их уберечь.",
    body: `В конце зимы солнце становится активным, снег отражает свет, а корни в мёрзлой земле ещё «спят» и не подают воду. Хвоя испаряет влагу, но не получает её — и высыхает. Так появляются рыжие «подпалины», которые портят вид растения на год-два.

## Кто в группе риска

Сильнее всего горят молодые растения первых 2–3 лет после посадки, а также сорта: ель канадская «Коника», туи с южной стороны, можжевельники скальные и китайские, пихта корейская.

Практически не горят: сосна горная, можжевельник казацкий, лиственницы (они зимой без хвои), взрослые ели.

## Как защитить

1. **Притенение.** В феврале установите с южной стороны экран из мешковины или специальной сетки. Не заматывайте растение плотно — оно должно дышать.
2. **Влагозарядковый полив** осенью: 3–5 вёдер под растение в октябре.
3. **Пролив тёплой водой** в марте, когда снег начал таять — «будим» корни.

## Если ожог случился

Не спешите стричь. Подождите до июня: часто почки живы и обгоревшие ветви обрастают. Срезайте только явно мёртвые побеги. Помогает обработка стимуляторами по кроне.`,
    draft: false,
    daysAgo: 35,
  },
  {
    slug: "zhivaja-izgorod-iz-tui-smaragd",
    title: "Живая изгородь из туи «Смарагд»: пошаговый план",
    excerpt:
      "Сколько саженцев нужно, на каком расстоянии сажать и как ухаживать за изгородью в первые годы — полная инструкция.",
    body: `Туя западная «Смарагд» — самый популярный выбор для вечнозелёной изгороди на Северо-Западе: плотная, узкая, не буреет зимой и живёт десятилетиями.

## Расчёт количества

Для плотной изгороди сажайте через **60–80 см** (для быстрого результата — 50 см, но лет через десять станет тесно). Разделите длину изгороди в метрах на 0,7 — получите нужное число саженцев.

Оптимальный стартовый размер — 60–100 см: такие туи легко приживаются и догоняют крупномеры за пару лет.

## Посадка

Выкопайте траншею глубиной 60 см и шириной 50 см, заправьте смесью земли, торфа и песка. Корневая шейка — строго на уровне земли. Натяните шнур, чтобы ряд был ровным.

## Уход в первые два года

- Полив раз в неделю, 10 л под растение; в жару — дождевание вечером.
- Мульча корой слоем 5–7 см — держит влагу и глушит сорняки.
- Весной — удобрение для хвойных с магнием.
- На первую зиму свяжите кроны шпагатом от мокрого снега.

## Стрижка

«Смарагд» можно вообще не стричь. Если хотите строгую стену — лёгкая формировка в июне: срезайте не больше трети годового прироста.`,
    draft: false,
    daysAgo: 60,
  },
];

async function main() {
  console.log("🌱 Начинаем загрузку каталога «Алексеевский сад»...");

  // Реальные категории
  const categoriesMap: Record<string, string> = {};
  for (const cat of categoriesList) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, sortOrder: cat.sortOrder },
      create: cat,
    });
    categoriesMap[cat.slug] = created.id;
  }

  // Реальные товары и варианты (prisma/data/plants.ts)
  for (const item of plantsCatalog) {
    const categoryId = categoriesMap[item.categorySlug];

    // Паспорт сорта (§8). Явное значение из plants.ts всегда важнее
    // автоматики: деривация — лишь заготовка, чтобы не заполнять 46 сортов
    // руками. Измеряемые факты о росте остаются пустыми, пока их не даст
    // питомник, — витрина тогда просто не покажет соответствующий блок.
    const facts = {
      crownForm: item.crownForm ?? deriveCrownForm(item.nameRu, item.description) ?? "",
      light: item.light ?? deriveLight(item.careInfo),
      soil: item.soil ?? deriveSoil(item.careInfo),
      growthPerYear: item.growthPerYear ?? "",
      size10y: item.size10y ?? "",
      sizeBucket: item.sizeBucket ?? "",
      heightNow: item.heightNow ?? null,
      height10y: item.height10y ?? null,
      height20y: item.height20y ?? null,
      winterTemp: item.winterTemp ?? null,
      growerNote: item.growerNote ?? "",
    };

    const product = await prisma.product.upsert({
      where: { slug: item.slug },
      update: {
        nameRu: item.nameRu,
        nameLat: item.nameLat,
        description: item.description,
        careInfo: item.careInfo,
        categoryId,
        published: true,
        ...facts,
      },
      create: {
        slug: item.slug,
        nameRu: item.nameRu,
        nameLat: item.nameLat,
        description: item.description,
        careInfo: item.careInfo,
        categoryId,
        published: true,
        ...facts,
      },
    });
    for (const variant of item.variants) {
      // Схема хранит название варианта в поле `label` (не `variantName`)
      await prisma.productVariant.upsert({
        where: { sku: variant.sku },
        update: {
          label: variant.variantName,
          price: variant.price,
          stockQty: variant.stockQty,
          productId: product.id,
        },
        create: {
          sku: variant.sku,
          label: variant.variantName,
          price: variant.price,
          stockQty: variant.stockQty,
          productId: product.id,
        },
      });
    }
    // Удаляем варианты, которых больше нет в каталоге (например, старые C-5).
    const keepSkus = item.variants.map((v) => v.sku);
    await prisma.productVariant.deleteMany({
      where: { productId: product.id, sku: { notIn: keepSkus } },
    });
    console.log(`✅ Добавлено: ${item.nameRu}`);
  }

  // Тестовые растения из первоначальной сборки — снимаем с публикации,
  // не удаляя (на случай, если на них уже оформлены тестовые заказы).
  const legacy = await prisma.product.updateMany({
    where: { slug: { in: LEGACY_TEST_PRODUCT_SLUGS } },
    data: { published: false, featured: false },
  });
  if (legacy.count > 0) {
    console.log(`📦 Тестовые товары из первой сборки помечены черновиками: ${legacy.count}`);
  }

  // Старые позиции каталога (48 сортов), исключённые из актуального списка
  // на 46 позиций, — снимаем с публикации, не удаляя.
  const removedV2 = await prisma.product.updateMany({
    where: { slug: { in: REMOVED_CATALOG_V2_SLUGS } },
    data: { published: false, featured: false },
  });
  if (removedV2.count > 0) {
    console.log(`📦 Позиции старого каталога (не вошли в новый список) помечены черновиками: ${removedV2.count}`);
  }

  // Блог
  for (const post of blogPosts) {
    const { daysAgo, ...data } = post;
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        ...data,
        publishedAt: new Date(Date.now() - daysAgo * 24 * 3600 * 1000),
      },
    });
  }

  // Админ
  const email = process.env.ADMIN_EMAIL ?? "admin@alekseevsky-sad.ru";
  const password = process.env.ADMIN_PASSWORD ?? "admin12345";
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      passwordHash: await bcrypt.hash(password, 10),
      name: "Администратор",
      role: "admin",
    },
  });

  const counts = {
    категории: await prisma.category.count(),
    товары_всего: await prisma.product.count(),
    товары_опубликованы: await prisma.product.count({ where: { published: true } }),
    варианты: await prisma.productVariant.count(),
    статьи: await prisma.blogPost.count(),
  };
  console.log("🌲 Каталог успешно обновлён:", counts);
  console.log(`Админ: ${email} / пароль из ADMIN_PASSWORD`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

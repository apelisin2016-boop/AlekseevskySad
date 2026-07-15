import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  { slug: "pihty", name: "Пихты", sortOrder: 1, description: "Мягкая хвоя, фиолетовые шишки уже на молодых растениях. Самые декоративные хвойные для тихого места в саду." },
  { slug: "eli", name: "Ели", sortOrder: 2, description: "От карликовых подушек до голубых колонн. Классика северного сада, зимующая без укрытия." },
  { slug: "sosny", name: "Сосны", sortOrder: 3, description: "Светолюбивые и неприхотливые: горные, кедровые, веймутовы. Держат форму без стрижки." },
  { slug: "mozhzhevelniki", name: "Можжевельники", sortOrder: 4, description: "Стелющиеся ковры, голубые колонны и шаровидные подушки для склонов и переднего плана." },
  { slug: "tui", name: "Туи", sortOrder: 5, description: "Живые изгороди и солитеры. Западные туи проверенных сортов, не буреющие зимой." },
  { slug: "listvennitsy", name: "Лиственницы", sortOrder: 6, description: "Хвойные, что меняют наряд: весенняя нежная зелень и золотая осень. Плакучие формы на штамбе." },
];

// Свет и почва по умолчанию — по роду
const LIGHT: Record<string, string> = {
  pihty: "Полутень, защита от ветра",
  eli: "Солнце, лёгкая полутень",
  sosny: "Солнце",
  mozhzhevelniki: "Солнце",
  tui: "Солнце, полутень",
  listvennitsy: "Солнце",
};
const SOIL: Record<string, string> = {
  pihty: "Плодородная, влажная, слабокислая",
  eli: "Дренированная, слабокислая",
  sosny: "Лёгкая, песчаная, дренированная",
  mozhzhevelniki: "Любая дренированная, выносит известь",
  tui: "Плодородная, влажная",
  listvennitsy: "Любая садовая, без застоя воды",
};
const KIND_WORD: Record<string, string> = {
  pihty: "пихта",
  eli: "ель",
  sosny: "сосна",
  mozhzhevelniki: "можжевельник",
  tui: "туя",
  listvennitsy: "лиственница",
};

// Высота через 10 лет по «размеру через 10 лет»
const BASE_H: Record<string, number> = { "до 1 м": 70, "1–2 м": 150, "выше 2 м": 280 };
// Множитель фактической высоты растения (стелющиеся/подушки — низкие)
const H_FACTOR: Record<string, number> = {
  "Стелющаяся": 0.35,
  "Подушковидная": 0.55,
};
// Ширина кроны относительно базовой высоты
const W_FACTOR: Record<string, number> = {
  "Шаровидная": 1.05,
  "Подушковидная": 1.8,
  "Стелющаяся": 2.4,
  "Коническая": 0.55,
  "Колонновидная": 0.32,
  "Плакучая на штамбе": 0.55,
};
const GROWTH: Record<string, string> = {
  "до 1 м": "3–6 см",
  "1–2 м": "10–15 см",
  "выше 2 м": "25–40 см",
};

type Plant = {
  k: string; // категория (slug)
  ru: string;
  lat: string;
  form: string;
  bucket: string;
  note: string;
  stock: number;
  price: number;
  feat?: boolean;
  winter?: number;
  zone?: string;
  // штамбовый второй вариант
  штамб?: [string, number];
};

const plants: Plant[] = [
  // ── Пихты ──
  { k: "pihty", ru: "Пихта корейская «Бриллиант»", lat: "Abies koreana 'Brilliant'", form: "Шаровидная", bucket: "до 1 м", feat: true, winter: -31, stock: 4, price: 3500,
    note: "Медленная — за десять лет от силы шестьдесят-семьдесят сантиметров. Зато шишки даёт уже на третий год, фиолетовые, стоят вертикально. Весной не горит, укрывать не надо. Единственное: не сажать в низину, где стоит вода — корень этого не прощает." },
  { k: "pihty", ru: "Пихта корейская «Когоут Айсбрейкер»", lat: "Abies koreana 'Kohout's Icebreaker'", form: "Шаровидная", bucket: "до 1 м", stock: 2, price: 3500,
    note: "Хвоя завёрнута наизнанку — куст выглядит серебряным, будто в инее. Растёт медленно, особенно хорош сформированным на штамбе." },
  { k: "pihty", ru: "Пихта корейская «Сильберлокке»", lat: "Abies koreana 'Silberlocke'", form: "Коническая", bucket: "1–2 м", feat: true, winter: -30, stock: 0, price: 4200,
    note: "Хвоя закручена вверх и открывает серебристую изнанку — дерево будто присыпано снегом круглый год. Шишки крупные, тёмно-фиолетовые." },
  { k: "pihty", ru: "Пихта корейская «Молли»", lat: "Abies koreana 'Molli'", form: "Коническая", bucket: "1–2 м", stock: 3, price: 4600,
    note: "Ровная плотная пирамида с обильными сине-фиолетовыми шишками. Из тех сортов, что хороши сразу, без формировки." },
  { k: "pihty", ru: "Пихта корейская «Блауэр Эскимо»", lat: "Abies koreana 'Blauer Eskimo'", form: "Подушковидная", bucket: "до 1 м", stock: 2, price: 5200,
    note: "Плотная голубая подушка, почти не растёт вверх. Ценится в каменистых садах и на переднем плане." },
  { k: "pihty", ru: "Пихта одноцветная «Виолацея»", lat: "Abies concolor 'Violacea'", form: "Коническая", bucket: "выше 2 м", stock: 1, price: 5400,
    note: "Длинная мягкая хвоя серо-голубого тона, ароматная. Дымо- и засухоустойчива больше других пихт — хорошая замена голубой ели, только пушистее." },
  { k: "pihty", ru: "Пихта одноцветная «Компакта»", lat: "Abies concolor 'Compacta'", form: "Коническая", bucket: "1–2 м", stock: 2, price: 4900,
    note: "Карликовая форма одноцветной пихты с неравномерной, живописной кроной и той же голубой хвоей." },
  { k: "pihty", ru: "Пихта бальзамическая «Нана»", lat: "Abies balsamea 'Nana'", form: "Подушковидная", bucket: "до 1 м", stock: 5, price: 2900,
    note: "Аккуратная тёмно-зелёная подушка с бальзамическим ароматом хвои. Неприхотлива, зимостойка, растёт очень медленно." },
  { k: "pihty", ru: "Пихта субальпийская «Компакта»", lat: "Abies lasiocarpa 'Compacta'", form: "Коническая", bucket: "1–2 м", feat: true, winter: -34, stock: 2, price: 5900,
    note: "Строгий узкий конус стально-голубой хвои. Одна из самых холодостойких пихт — в нашей практике зимует при −34 °C без единого ожога." },

  // ── Ели ──
  { k: "eli", ru: "Ель колючая «Глаука Глобоза»", lat: "Picea pungens 'Glauca Globosa'", form: "Шаровидная", bucket: "1–2 м", feat: true, winter: -34, stock: 3, price: 4900,
    note: "Голубой шар, который со временем чуть вытягивается. Цвет держит весь год, солнце любит. Прирост небольшой — к десяти годам примерно по колено взрослому человеку." },
  { k: "eli", ru: "Ель колючая «Хупси»", lat: "Picea pungens 'Hoopsii'", form: "Коническая", bucket: "выше 2 м", stock: 2, price: 5600,
    note: "Одна из самых голубых елей вообще. Ровная пирамида, интенсивный серебристо-голубой налёт на хвое. Классический парадный солитер." },
  { k: "eli", ru: "Ель колючая «Биалобок»", lat: "Picea pungens 'Bialobok'", form: "Коническая", bucket: "1–2 м", stock: 4, price: 4300,
    note: "Весной молодой прирост кремово-белый и контрастирует с голубой старой хвоей. Требует формировки — тогда особенно хороша." },
  { k: "eli", ru: "Ель обыкновенная «Нидиформис»", lat: "Picea abies 'Nidiformis'", form: "Подушковидная", bucket: "до 1 м", stock: 6, price: 2200,
    note: "«Гнездовидная» ель с углублением в центре кроны. Светло-зелёная свежая хвоя весной. Безотказный сорт для рокария и бордюра." },
  { k: "eli", ru: "Ель обыкновенная «Форманек»", lat: "Picea abies 'Formanek'", form: "Стелющаяся", bucket: "до 1 м", stock: 5, price: 3500,
    note: "Без опоры растекается по земле ковром, на штамбе — плачет каскадом. Пластичный сорт: форму задаёте вы." },
  { k: "eli", ru: "Ель обыкновенная «Инверса»", lat: "Picea abies 'Inversa'", form: "Плакучая на штамбе", bucket: "выше 2 м", feat: true, stock: 1, price: 8900,
    note: "Плакучая форма, сформированная вручную. Готовый солитер для парадной зоны — такие вещи не производят серийно, каждый экземпляр единственный." },
  { k: "eli", ru: "Ель обыкновенная «Акрокона»", lat: "Picea abies 'Acrocona'", form: "Коническая", bucket: "1–2 м", stock: 3, price: 4700,
    note: "Весной на концах ветвей — обилие ярко-малиновых молодых шишек. Ради этого зрелища сорт и держат." },
  { k: "eli", ru: "Ель канадская «Коника»", lat: "Picea glauca 'Conica'", form: "Коническая", bucket: "1–2 м", stock: 0, price: 1900,
    note: "Идеальный плотный конус из мелкой хвои. Важно: весной притеняйте от солнца первые годы — сорт склонен подгорать. Мы отдаём его только с напоминанием об этом." },
  { k: "eli", ru: "Ель канадская «Дейзи Уайт»", lat: "Picea glauca 'Daisy's White'", form: "Коническая", bucket: "до 1 м", stock: 3, price: 2600,
    note: "Как «Коника», но молодой прирост кремово-белый, к лету зеленеет. Компактнее и наряднее исходного сорта." },
  { k: "eli", ru: "Ель сербская «Нана»", lat: "Picea omorika 'Nana'", form: "Коническая", bucket: "1–2 м", stock: 4, price: 4100,
    note: "Плотный широкий конус. Хвоя двухцветная: сверху зелёная, снизу голубоватая, крона мерцает на ветру. Дымоустойчива." },
  { k: "eli", ru: "Ель сербская «Пендула»", lat: "Picea omorika 'Pendula'", form: "Колонновидная", bucket: "выше 2 м", stock: 1, price: 7800,
    note: "Узкая плакучая колонна с прижатыми ветвями. Занимает мало места, а смотрится драматично — вертикаль для тесного участка." },
  { k: "eli", ru: "Ель восточная «Ауреа»", lat: "Picea orientalis 'Aurea'", form: "Коническая", bucket: "выше 2 м", stock: 2, price: 5200,
    note: "Весной молодая хвоя золотисто-жёлтая, потом темнеет до глянцево-зелёной. Самая мелкая хвоя среди елей — крона выглядит бархатной." },

  // ── Сосны ──
  { k: "sosny", ru: "Сосна горная «Пумилио»", lat: "Pinus mugo 'Pumilio'", form: "Стелющаяся", bucket: "до 1 м", stock: 6, price: 2600,
    note: "Раскидистая подушка тёмно-зелёной хвои. Абсолютно надёжна на Северо-Западе: не горит, держит снег, растёт на любой почве." },
  { k: "sosny", ru: "Сосна горная «Мопс»", lat: "Pinus mugo 'Mops'", form: "Шаровидная", bucket: "до 1 м", feat: true, stock: 7, price: 2800,
    note: "Плотный тёмно-зелёный шар без всякой стрижки. Прирост два-четыре сантиметра в год — форму держит десятилетиями. Только солнце, в остальном неубиваема." },
  { k: "sosny", ru: "Сосна горная «Гном»", lat: "Pinus mugo 'Gnom'", form: "Шаровидная", bucket: "до 1 м", stock: 5, price: 2900,
    note: "Более тёмная и плотная, чем «Мопс», с длинной блестящей хвоей. С возрастом слегка вытягивается в широкий купол." },
  { k: "sosny", ru: "Сосна горная «Винтер Голд»", lat: "Pinus mugo 'Winter Gold'", form: "Подушковидная", bucket: "до 1 м", stock: 4, price: 3200,
    note: "Летом светло-зелёная, а к зиме хвоя становится золотисто-жёлтой — яркое пятно в спящем саду. Осенняя смена цвета обратима." },
  { k: "sosny", ru: "Сосна веймутова «Радиата»", lat: "Pinus strobus 'Radiata'", form: "Шаровидная", bucket: "1–2 м", stock: 3, price: 4200,
    note: "Мягкая, почти шелковистая длинная хвоя голубоватого тона. Плотный шар, со временем — широкая подушка. Хвою приятно трогать." },
  { k: "sosny", ru: "Сосна чёрная «Нана»", lat: "Pinus nigra 'Nana'", form: "Шаровидная", bucket: "1–2 м", stock: 2, price: 4600,
    note: "Компактная форма чёрной сосны: жёсткая тёмная хвоя, плотная округлая крона. Устойчива к городским условиям и засухе." },
  { k: "sosny", ru: "Кедр сибирский", lat: "Pinus sibirica", form: "Коническая", bucket: "выше 2 м", zone: "2–3", winter: -45, stock: 8, price: 2900,
    note: "Дерево-долгожитель с мягкой длинной хвоей и, со временем, орехами. Растёт для поколений — сажайте с запасом места, вдали от дома и коммуникаций." },
  { k: "sosny", ru: "Сосна обыкновенная «Ватерери»", lat: "Pinus sylvestris 'Watereri'", form: "Шаровидная", bucket: "1–2 м", stock: 3, price: 4400,
    note: "Голубовато-серая хвоя, с возрастом — живописная многоствольная крона, как у японских садовых сосен. Медленная и очень зимостойкая." },

  // ── Можжевельники ──
  { k: "mozhzhevelniki", ru: "Можжевельник скальный «Блю Эрроу»", lat: "Juniperus scopulorum 'Blue Arrow'", form: "Колонновидная", bucket: "выше 2 м", feat: true, stock: 4, price: 3600,
    note: "«Голубая стрела» — узкая колонна шириной в ладонь. Вертикаль вместо кипариса в нашем климате. На зиму крону стоит стянуть шпагатом, чтобы снег не разломил." },
  { k: "mozhzhevelniki", ru: "Можжевельник казацкий «Тамарисцифолия»", lat: "Juniperus sabina 'Tamariscifolia'", form: "Стелющаяся", bucket: "до 1 м", stock: 9, price: 1500,
    note: "Плоский голубовато-зелёный ковёр, быстро закрывает склоны и подпорные стенки. Ядовит — сажайте вне доступа детей." },
  { k: "mozhzhevelniki", ru: "Можжевельник горизонтальный «Блю Чип»", lat: "Juniperus horizontalis 'Blue Chip'", form: "Стелющаяся", bucket: "до 1 м", stock: 7, price: 1700,
    note: "Один из самых голубых почвопокровных. Прижимается к земле, к зиме концы побегов чуть лиловеют. Любит солнце и сухость." },
  { k: "mozhzhevelniki", ru: "Можжевельник чешуйчатый «Блю Стар»", lat: "Juniperus squamata 'Blue Star'", form: "Подушковидная", bucket: "до 1 м", stock: 6, price: 2100,
    note: "Плотная серебристо-голубая подушка. Растёт медленно, форму держит сама. Классика переднего плана и контейнеров." },
  { k: "mozhzhevelniki", ru: "Можжевельник обыкновенный «Голд Кон»", lat: "Juniperus communis 'Gold Cone'", form: "Колонновидная", bucket: "1–2 м", stock: 4, price: 2400,
    note: "Узкая колонна, весной и летом золотистая на солнце, зимой — тёплого бронзового тона. Держит форму без стрижки." },
  { k: "mozhzhevelniki", ru: "Можжевельник средний «Олд Голд»", lat: "Juniperus × pfitzeriana 'Old Gold'", form: "Стелющаяся", bucket: "до 1 м", stock: 5, price: 1900,
    note: "Раскидистый золотисто-бронзовый куст, цвет ровный круглый год, не зеленеет в тени так сильно, как другие жёлтые сорта." },
  { k: "mozhzhevelniki", ru: "Можжевельник китайский «Стрикта»", lat: "Juniperus chinensis 'Stricta'", form: "Коническая", bucket: "1–2 м", stock: 3, price: 2600,
    note: "Ровный густой конус голубовато-зелёной колючей хвои. Аккуратный акцент; весной желательно лёгкое притенение." },

  // ── Туи ──
  { k: "tui", ru: "Туя западная «Смарагд»", lat: "Thuja occidentalis 'Smaragd'", form: "Колонновидная", bucket: "выше 2 м", stock: 12, price: 1800,
    note: "Эталон вечнозелёной изгороди: плотная изумрудная колонна, не буреющая зимой. Для стены сажайте через 60–80 см, на первую зиму крону свяжите." },
  { k: "tui", ru: "Туя западная «Даника»", lat: "Thuja occidentalis 'Danica'", form: "Шаровидная", bucket: "до 1 м", stock: 10, price: 1400,
    note: "Аккуратный шарик с мягкой вертикальной хвоей. Любимец бордюров и контейнеров у входа. Мульчируйте — не любит пересыхания." },
  { k: "tui", ru: "Туя западная «Брабант»", lat: "Thuja occidentalis 'Brabant'", form: "Колонновидная", bucket: "выше 2 м", stock: 14, price: 1600,
    note: "Быстрая изгородная туя: растёт до 30 см в год, легко стрижётся, быстро смыкается в стену. Чуть светлее «Смарагда» и зимой может слегка буреть." },
  { k: "tui", ru: "Туя западная «Голден Глоб»", lat: "Thuja occidentalis 'Golden Globe'", form: "Шаровидная", bucket: "до 1 м", stock: 6, price: 1900,
    note: "Золотистый шар, ярче всего на открытом солнце. Тёплое пятно в композиции из зелёных и голубых хвойных." },
  { k: "tui", ru: "Туя западная «Холмструп»", lat: "Thuja occidentalis 'Holmstrup'", form: "Колонновидная", bucket: "1–2 м", stock: 5, price: 2100,
    note: "Плотная узкая колонна, растёт медленнее «Смарагда» и потому дольше держит идеальную форму. Ровный зелёный тон весь год." },
  { k: "tui", ru: "Туя складчатая «Вип Кон»", lat: "Thuja plicata 'Whipcord'", form: "Подушковидная", bucket: "до 1 м", stock: 4, price: 2800,
    note: "Не похожа на тую вовсе: длинные шнуровидные повисающие побеги, зелёный «фонтан». Необычный акцент, к зиме бронзовеет." },

  // ── Лиственницы ──
  { k: "listvennitsy", ru: "Лиственница европейская «Пендула»", lat: "Larix decidua 'Pendula'", form: "Плакучая на штамбе", bucket: "выше 2 м", feat: true, stock: 3, price: 7900,
    note: "Каскад мягких ветвей: весной нежно-зелёный, осенью золотой, зимой сбрасывает хвою — это норма. Высоту задаёт прививка, крона стекает до земли." },
  { k: "listvennitsy", ru: "Лиственница европейская «Пули»", lat: "Larix decidua 'Puli'", form: "Плакучая на штамбе", bucket: "1–2 м", stock: 2, price: 7500,
    note: "Строго вертикальный «водопад» из прямых плакучих побегов вдоль штамба. Компактнее «Пендулы», хорош у входа и воды." },
  { k: "listvennitsy", ru: "Лиственница японская «Стифф Випер»", lat: "Larix kaempferi 'Stiff Weeper'", form: "Плакучая на штамбе", bucket: "1–2 м", stock: 2, price: 8200,
    note: "Голубоватая хвоя и жёсткие, широко расходящиеся плакучие ветви — форма скульптурная, каждое дерево неповторимо." },
  { k: "listvennitsy", ru: "Лиственница сибирская", lat: "Larix sibirica", form: "Коническая", bucket: "выше 2 м", zone: "2–3", winter: -50, stock: 9, price: 2600,
    note: "Быстрая, выносливая, ажурная. Самое надёжное крупное хвойное для области: прирост до полуметра в год, осенью — чистое золото." },
];

function slugFromLat(lat: string, ru: string): string {
  const base = lat
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || ru.toLowerCase().replace(/[^a-zа-я0-9]+/g, "-");
}

function derive(p: Plant) {
  const baseH = BASE_H[p.bucket] ?? 100;
  const hFactor = H_FACTOR[p.form] ?? 1;
  const wFactor = W_FACTOR[p.form] ?? 0.6;
  const height10y = Math.round(baseH * hFactor);
  const width10y = Math.round(baseH * wFactor);
  const heightNow = Math.max(20, Math.round(height10y * 0.5));
  const height20y = Math.round(height10y * 1.55);
  const size10y = `${height10y} × ${width10y} см`;
  const growthPerYear = GROWTH[p.bucket] ?? "10–15 см";
  return { heightNow, height10y, height20y, size10y, growthPerYear };
}

async function main() {
  console.log("Заполняю базу данных (Оранжерея)...");

  const catBySlug = new Map<string, string>();
  for (const c of categories) {
    const cat = await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, description: c.description, sortOrder: c.sortOrder },
      create: c,
    });
    catBySlug.set(c.slug, cat.id);
  }

  // Полностью пересобираем каталог под новую модель
  await prisma.orderItem.deleteMany({});
  await prisma.productImage.deleteMany({});
  await prisma.productVariant.deleteMany({});
  await prisma.product.deleteMany({});

  for (const p of plants) {
    const d = derive(p);
    const zone = p.zone ?? "3–4";
    const light = LIGHT[p.k];
    const soil = SOIL[p.k];
    const kindWord = KIND_WORD[p.k];
    const slug = slugFromLat(p.lat, p.ru);

    const description =
      `${p.ru} — ${p.form.toLowerCase()} ${kindWord}. ` +
      `Через десять лет около ${d.size10y}, годовой прирост ${d.growthPerYear}. ` +
      `Зона зимостойкости ${zone}${p.winter ? `, в нашей практике зимует при ${p.winter} °C` : ""}.`;
    const careInfo =
      `Свет: ${light}. Почва: ${soil}. ` +
      `Полив умеренный, в первый сезон регулярный. Зона ${zone} — зимует без укрытия. ` +
      `Приствольный круг желательно мульчировать корой.`;

    // Варианты: основной C-контейнер + для дорогих/штамбовых второй
    const isШтамб = p.form === "Плакучая на штамбе";
    const variants: { label: string; sku: string; price: number; stockQty: number }[] = [];
    variants.push({
      label: isШтамб
        ? `C15 · штамб ${Math.round(d.height10y * 0.5)} см`
        : `C5 · ${d.heightNow}–${d.heightNow + 15} см`,
      sku: `${slug}-c5`.slice(0, 60),
      price: p.price,
      stockQty: p.stock,
    });
    if (p.feat && !isШтамб) {
      variants.push({
        label: `C7 · ${d.heightNow + 15}–${d.heightNow + 30} см`,
        sku: `${slug}-c7`.slice(0, 60),
        price: Math.round(p.price * 1.55),
        stockQty: Math.max(0, Math.floor(p.stock / 2)),
      });
    }
    const inStock = variants.reduce((s, v) => s + v.stockQty, 0);

    await prisma.product.create({
      data: {
        slug,
        nameRu: p.ru,
        nameLat: p.lat,
        description,
        careInfo,
        featured: !!p.feat,
        published: true,
        categoryId: catBySlug.get(p.k)!,
        crownForm: p.form,
        sizeBucket: p.bucket,
        growthPerYear: d.growthPerYear,
        size10y: d.size10y,
        heightNow: d.heightNow,
        height10y: d.height10y,
        height20y: d.height20y,
        hardinessZone: zone,
        winterTemp: p.winter ?? null,
        light,
        soil,
        growerNote: p.note,
        inStock,
        variants: { create: variants },
      },
    });
  }

  const blogPosts = [
    {
      slug: "kak-posadit-hvojnoe-osenju",
      title: "Как правильно посадить хвойное растение осенью",
      excerpt: "Осень — лучшее время для посадки хвойных с закрытой корневой системой. Сроки, подготовка ямы, типичные ошибки.",
      body: `Осень — лучшее время для посадки хвойных растений с закрытой корневой системой. Почва ещё тёплая, влаги достаточно, и растение успевает укорениться до морозов.

## Сроки

Для Вологодской области оптимально сажать с конца августа до начала октября. Позже корни не успеют закрепиться.

## Посадочная яма

Яма шире контейнера в полтора-два раза. Главное правило: **корневая шейка остаётся на уровне земли**. Заглубление — самая частая причина гибели хвойных. На тяжёлой глине уложите дренаж 10–15 см.

## После посадки

Обильно полейте, замульчируйте приствольный круг корой слоем 5–7 см и поливайте раз в неделю до заморозков — хвойные уходят в зиму напоёнными.

Если сомневаетесь, что и куда сажать, пришлите фото участка — подскажем.`,
      daysAgo: 12,
    },
    {
      slug: "zashchita-hvojnyh-ot-vesennego-solntsa",
      title: "Весенние ожоги хвойных: как защитить растения в феврале–марте",
      excerpt: "Побурение хвои весной — не болезнь, а солнечный ожог. Кто в группе риска и как уберечь.",
      body: `В конце зимы солнце активно, снег отражает свет, а корни в мёрзлой земле ещё спят. Хвоя испаряет влагу, но не получает её — и высыхает.

## Кто в группе риска

Сильнее горят молодые растения и сорта: ель канадская «Коника», туи и можжевельники с южной стороны, пихта корейская. Почти не горят сосна горная, можжевельник казацкий и лиственницы.

## Как защитить

Притенение экраном из мешковины с южной стороны в феврале, влагозарядковый полив осенью и пролив тёплой водой в марте, когда начал таять снег.

## Если ожог случился

Не спешите стричь. Подождите до июня — часто почки живы и ветви обрастают.`,
      daysAgo: 35,
    },
    {
      slug: "zhivaja-izgorod-iz-tui-smaragd",
      title: "Живая изгородь из туи «Смарагд»: пошаговый план",
      excerpt: "Сколько саженцев, на каком расстоянии сажать и как ухаживать в первые годы.",
      body: `Туя западная «Смарагд» — самый популярный выбор для вечнозелёной изгороди на Северо-Западе: плотная, узкая, не буреет зимой.

## Расчёт количества

Сажайте через **60–80 см**. Разделите длину изгороди в метрах на 0,7 — получите число саженцев. Оптимальный стартовый размер — 60–100 см.

## Посадка

Траншея глубиной 60 см, заправка смесью земли, торфа и песка. Корневая шейка строго на уровне земли, ряд по натянутому шнуру.

## Уход

Полив раз в неделю, мульча корой, весной удобрение для хвойных с магнием. На первую зиму кроны свяжите шпагатом от мокрого снега.`,
      daysAgo: 60,
    },
  ];

  for (const post of blogPosts) {
    const { daysAgo, ...data } = post;
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: { ...data, draft: false, publishedAt: new Date(Date.now() - daysAgo * 864e5) },
    });
  }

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
    сорта: await prisma.product.count(),
    варианты: await prisma.productVariant.count(),
    "в наличии": await prisma.product.count({ where: { inStock: { gt: 0 } } }),
    статьи: await prisma.blogPost.count(),
  };
  console.log("Готово:", counts);
  console.log(`Админ: ${email} / пароль из ADMIN_PASSWORD`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

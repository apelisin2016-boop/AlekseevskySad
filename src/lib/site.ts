// Единый источник правды по бизнес-данным и контактам питомника.
// Ничего из этого не хардкодится в компонентах — только импорт отсюда.
// Значения, которые имеет смысл менять в проде без пересборки (телефон,
// ВКонтакте, адрес, часы работы, домен), читаются из переменных окружения
// с безопасными фолбэками на реальные данные.
//
// Каналов связи два: телефон (звонок) и ВКонтакте (сообщения). Telegram не
// используется — владелец им не пользуется, поддержку убрали полностью.

export const SITE_CONFIG = {
  name: "Алексеевский сад",
  descriptor: "Семейный питомник декоративных растений",
  foundedYear: 2006,
  region: "Вологодская область",
  city: "Череповец",
  // Падежные формы. Подставлять `region`/`city` в предложные конструкции
  // напрямую нельзя: получается «в Вологодская область» и «под Череповецом»
  // (у Череповца выпадает беглая «е»). Русский язык не склеивается конкатенацией.
  cases: {
    cityInstrumental: "Череповцом", // под Череповцом
    cityPrepositional: "Череповце", // в Череповце
    cityDative: "Череповцу", // по Череповцу
    regionPrepositional: "Вологодской области", // в Вологодской области
    regionDative: "Вологодской области", // по Вологодской области
  },
  // TODO: [УТОЧНЯЕТСЯ] точный формат публикации адреса (д. Борисово или закрытый формат)
  addressDisplay:
    process.env.NEXT_PUBLIC_ADDRESS ?? "Череповец, самовывоз — адрес уточняется по телефону",
  workingHours: process.env.NEXT_PUBLIC_WORK_HOURS ?? "Ежедневно 08:00–20:00",
  workingHoursSchema: "Mo-Su 08:00-20:00",
  // TODO: [УТОЧНЯЕТСЯ] минимальная температура, при которой коллекция зимовала
  // без укрытия. Значение взято из макета «Оранжерея» — подтвердите факт:
  // это публичное утверждение о питомнике, на нём строится вся аргументация
  // «зона 3–4 по факту, а не по каталогу поставщика».
  winterMinTemp: 34,
  avitoRating: "5,0",
  avitoReviewsCount: 65,
  contacts: {
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE ?? "+7 963 731-40-91",
    phoneRaw: "+79637314091",
    vkUrl: process.env.NEXT_PUBLIC_VK_URL ?? "https://vk.com/club98146806",
  },
} as const;

// --- Ниже — обратно совместимые алиасы для уже существующих компонентов ---
// (Header, Footer, страницы каталога/корзины/контактов,
// LocalBusinessJsonLd и т.д. импортируют именно их).
// Новый код используйте через SITE_CONFIG напрямую.

export const site = {
  name: SITE_CONFIG.name,
  shortName: SITE_CONFIG.name,
  description: `Семейный питомник декоративных растений в ${SITE_CONFIG.cases.cityPrepositional}: ели, пихты, сосны, лиственницы, туи и клёны с доставкой по ${SITE_CONFIG.cases.regionDative}. С ${SITE_CONFIG.foundedYear} года.`,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001",
  phone: SITE_CONFIG.contacts.phoneDisplay,
  vkUrl: SITE_CONFIG.contacts.vkUrl,
  address: SITE_CONFIG.addressDisplay,
  workHours: SITE_CONFIG.workingHours,
  city: SITE_CONFIG.city,
  region: SITE_CONFIG.region,
  foundedYear: SITE_CONFIG.foundedYear,
};

export function telHref(): string {
  return `tel:${SITE_CONFIG.contacts.phoneRaw}`;
}

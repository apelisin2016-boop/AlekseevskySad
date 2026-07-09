// Общие данные сайта. Контакты берутся из переменных окружения,
// чтобы их можно было менять без правки кода.

export const site = {
  name: "Алексеевский сад",
  shortName: "Алексеевский сад",
  description:
    "Семейный питомник декоративных хвойных растений в Череповце с 2006 года: ели, сосны, можжевельники, туи, пихты и лиственницы с доставкой по Вологодской области.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+7 963 731-40-91",
  // Telegram — основной канал быстрой связи
  telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/+79637314091",
  // Группа ВКонтакте
  vkUrl: process.env.NEXT_PUBLIC_VK_URL ?? "https://vk.com/club98146806",
  // TODO [УТОЧНЯЕТСЯ]: публиковать ли точный адрес (д. Борисово) или оставить «по телефону».
  // Пока — самовывоз, адрес по телефону; в Schema.org указываем только город.
  address:
    process.env.NEXT_PUBLIC_ADDRESS ??
    "Череповец, самовывоз — адрес уточняется по телефону",
  workHours: process.env.NEXT_PUBLIC_WORK_HOURS ?? "Ежедневно 07:00–21:00",
  city: "Череповец",
  region: "Вологодская область",
  foundedYear: 2006,
};

export function telHref(): string {
  return `tel:${site.phone.replace(/[^\d+]/g, "")}`;
}

// Ссылка на чат в Telegram. Прямые ссылки t.me на аккаунт не поддерживают
// предзаполненный текст, поэтому параметр text сейчас не используется —
// оставлен для совместимости вызовов и на случай перехода на бота с deep-link.
export function telegramHref(_text?: string): string {
  return site.telegramUrl;
}

export function vkHref(): string {
  return site.vkUrl;
}

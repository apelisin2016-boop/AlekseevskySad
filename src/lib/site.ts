// Общие данные сайта. Контакты берутся из переменных окружения,
// чтобы их можно было менять без правки кода.

export const site = {
  name: "Алексеевский сад",
  shortName: "Алексеевский сад",
  description:
    "Семейный питомник декоративных хвойных растений в Череповце: ели, сосны, можжевельники, туи, пихты и лиственницы с доставкой по Вологодской области. С 2006 года.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001",
  // Единственный номер для звонков и Telegram.
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+7 963 731-40-91",
  // Основной канал быстрой связи — Telegram (тот же номер).
  telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/+79637314091",
  vkUrl: process.env.NEXT_PUBLIC_VK_URL ?? "https://vk.com/club98146806",
  // TODO [УТОЧНЯЕТСЯ]: публиковать ли точный адрес (Череповецкий р-н, д. Борисово)
  // или оставить только «по телефону». Пока — второй вариант.
  address: process.env.NEXT_PUBLIC_ADDRESS ?? "Череповец, самовывоз — адрес уточняется по телефону",
  workHours: process.env.NEXT_PUBLIC_WORK_HOURS ?? "Ежедневно 07:00–21:00",
  city: "Череповец",
  region: "Вологодская область",
  // Год основания питомника — используется в текстах доверия («с 2006 года»).
  foundedYear: 2006,
};

export function telHref(): string {
  return `tel:${site.phone.replace(/[^\d+]/g, "")}`;
}

// Ссылка на чат с питомником в Telegram. Обратите внимание: ссылки вида
// t.me/+<телефон> НЕ поддерживают предзаполненный текст (?text=) — Telegram
// даёт такую возможность только для ссылок вида t.me/<username>.
// Параметр оставлен для единообразия вызовов и на случай перехода на @username.
export function telegramHref(_prefillText?: string): string {
  return site.telegramUrl;
}

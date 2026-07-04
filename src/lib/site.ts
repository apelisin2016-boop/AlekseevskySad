// Общие данные сайта. Контакты берутся из переменных окружения,
// чтобы их можно было менять без правки кода.

export const site = {
  name: "Алексеевский сад",
  shortName: "Алексеевский сад",
  description:
    "Семейный питомник декоративных хвойных растений в Череповце: ели, сосны, можжевельники, туи, пихты и лиственницы с доставкой по Вологодской области.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+7 (921) 000-00-00",
  whatsappPhone: process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "79210000000",
  address: process.env.NEXT_PUBLIC_ADDRESS ?? "г. Череповец, Вологодская область",
  workHours: process.env.NEXT_PUBLIC_WORK_HOURS ?? "Ежедневно 9:00–19:00",
  city: "Череповец",
  region: "Вологодская область",
};

export function telHref(): string {
  return `tel:${site.phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(text?: string): string {
  const base = `https://wa.me/${site.whatsappPhone}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

import Link from "next/link";
import { site, telHref } from "@/lib/site";

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.5 3.5 2.7 10.9c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.9 5.7c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.7l3-14.1c.3-1.2-.4-1.7-1.1-1.9ZM8.6 14.3l-1.9-.6 9.9-6.2c.3-.2.6-.1.4.2L8.9 15c-.1.1-.2.1-.3-.1Zm.5 4.3-.4-3 1.5-1.3 2.4 1.8Z" />
    </svg>
  );
}

function VkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.9 18.2c-6.5 0-10.2-4.4-10.3-11.8h3.3c.1 5.4 2.5 7.7 4.3 8.1V6.4h3.1v4.7c1.8-.2 3.7-2.3 4.4-4.7h3.1c-.5 3-2.7 5.1-4.3 6 1.6.7 4.1 2.5 5 5.8h-3.4c-.7-2.3-2.5-4-4.8-4.3v4.3h-.4Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-pine-800/20 bg-pine-900 text-cream-100">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl font-bold text-cream-50">Алексеевский сад</p>
          <p className="mt-3 text-sm leading-relaxed text-cream-200/80">
            Семейный питомник декоративных хвойных растений с {site.foundedYear} года.
            Выращиваем ели, сосны, можжевельники, туи, пихты и лиственницы,
            адаптированные к климату Вологодской области.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <a
              href={site.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/10 text-cream-100 transition-colors hover:bg-cream-50/20 hover:text-[#5fc4f3]"
            >
              <TelegramIcon />
            </a>
            <a
              href={site.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ВКонтакте"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/10 text-cream-100 transition-colors hover:bg-cream-50/20 hover:text-[#5aa8ff]"
            >
              <VkIcon />
            </a>
          </div>
        </div>
        <nav aria-label="Разделы сайта">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold-300">Разделы</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/catalog" className="hover:text-gold-300">Каталог растений</Link></li>
            <li><Link href="/blog" className="hover:text-gold-300">Блог о хвойных</Link></li>
            <li><Link href="/contacts" className="hover:text-gold-300">Контакты и проезд</Link></li>
            <li><Link href="/cart" className="hover:text-gold-300">Корзина</Link></li>
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold-300">Контакты</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={telHref()} className="font-semibold text-cream-50 hover:text-gold-300">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                Написать в Telegram
              </a>
            </li>
            <li>
              <a href={site.vkUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                Написать в ВК
              </a>
            </li>
            <li className="text-cream-200/80">{site.address}</li>
            <li className="text-cream-200/80">{site.workHours}</li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold-300">Покупателям</p>
          <ul className="space-y-2 text-sm text-cream-200/80">
            <li>Самовывоз из питомника</li>
            <li>Доставка по Череповцу</li>
            <li>Доставка по Вологодской области</li>
            <li>Помощь с посадкой</li>
          </ul>
          {/* TODO [УТОЧНЯЕТСЯ]: статус «Самозанятый» и реквизиты — добавить сюда,
              когда владелец подтвердит формулировку. */}
        </div>
      </div>
      <div className="border-t border-cream-100/10 py-5">
        <p className="container-page text-xs text-cream-200/60">
          © {new Date().getFullYear()} Питомник «Алексеевский сад», {site.city} · с {site.foundedYear} года
        </p>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { TelegramIcon, VkIcon } from "@/components/layout/SocialIcons";
import { site, telHref, telegramHref, vkHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-pine-800/20 bg-pine-900 text-cream-100">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl font-bold text-cream-50">Алексеевский сад</p>
          <p className="mt-3 text-sm leading-relaxed text-cream-200/80">
            Семейный питомник декоративных хвойных растений. Выращиваем ели, сосны,
            можжевельники, туи, пихты и лиственницы, адаптированные к климату
            Вологодской области.
          </p>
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
            <li className="text-cream-200/80">{site.address}</li>
            <li className="text-cream-200/80">{site.workHours}</li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href={telegramHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-100/10 text-cream-50 transition-colors hover:bg-cream-100/20"
            >
              <TelegramIcon size={20} />
            </a>
            <a
              href={vkHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ВКонтакте"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-100/10 text-cream-50 transition-colors hover:bg-cream-100/20"
            >
              <VkIcon size={20} />
            </a>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold-300">Покупателям</p>
          <ul className="space-y-2 text-sm text-cream-200/80">
            <li>Самовывоз из питомника</li>
            <li>Доставка по Череповцу</li>
            <li>Доставка по Вологодской области</li>
            <li>Помощь с посадкой</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream-100/10 py-5">
        <p className="container-page text-xs text-cream-200/60">
          © {new Date().getFullYear()} Питомник «Алексеевский сад», {site.city}
        </p>
      </div>
    </footer>
  );
}

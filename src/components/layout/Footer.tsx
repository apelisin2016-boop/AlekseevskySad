import Link from "next/link";
import { TelegramIcon, VkIcon } from "@/components/layout/SocialIcons";
import { site, telHref, telegramHref, vkHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="oz-foot">
      <div className="o-wrap oz-foot-top">
        <div>
          <p className="oz-logo" style={{ fontSize: "15px" }}>
            Алексеевский сад
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mut">
            Питомник декоративных хвойных под Череповцом. С {site.foundedYear} года
            выращиваем ели, пихты, сосны и лиственницы, зимующие в зоне 3–4 без
            укрытия.
          </p>
          <div className="oz-social">
            <a href={telegramHref()} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <TelegramIcon size={20} />
            </a>
            <a href={vkHref()} target="_blank" rel="noopener noreferrer" aria-label="ВКонтакте">
              <VkIcon size={20} />
            </a>
          </div>
        </div>

        <nav aria-label="Разделы сайта">
          <h4>Каталог</h4>
          <ul>
            <li><Link href="/catalog">Все сорта</Link></li>
            <li><Link href="/catalog?stock=1">В наличии</Link></li>
            <li><Link href="/blog">Питомник и уход</Link></li>
            <li><Link href="/contacts">Контакты</Link></li>
          </ul>
        </nav>

        <div>
          <h4>Связь</h4>
          <ul>
            <li><a href={telHref()}>{site.phone}</a></li>
            <li><a href={telegramHref()} target="_blank" rel="noopener noreferrer">Telegram</a></li>
            <li><a href={vkHref()} target="_blank" rel="noopener noreferrer">ВКонтакте</a></li>
            <li className="text-mut">{site.workHours}</li>
          </ul>
        </div>
      </div>
      <div className="o-wrap oz-foot-bottom">
        <span>© Алексеевский сад, {site.foundedYear}–{new Date().getFullYear()} · {site.city}, {site.region}</span>
        <span>СДЭК по России · Самовывоз · Авито 5,0</span>
      </div>
    </footer>
  );
}

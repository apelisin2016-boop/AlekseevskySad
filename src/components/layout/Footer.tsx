import Link from "next/link";
import { site, telHref, SITE_CONFIG } from "@/lib/site";

const sections = [
  { href: "/catalog", label: "Каталог" },
  { href: "/catalog?form=Плакучая+на+штамбе", label: "Штамбовые формы" },
  { href: "/about", label: "О питомнике" },
  { href: "/blog", label: "Журнал" },
  { href: "/contacts", label: "Контакты" },
];

const linkClass = "transition-colors duration-500 ease-expo hover:text-fg";

export function Footer() {
  return (
    <footer className="border-t border-hair-soft bg-night-950 text-[13px] text-mut">
      <div className="container-page grid gap-10 py-[42px] sm:grid-cols-2 wide:grid-cols-4">
        <div>
          <p className="font-serif text-[21px] font-medium tracking-wide text-fg">{SITE_CONFIG.name}</p>
          <p className="mt-4 max-w-[38ch] leading-relaxed">
            Питомник декоративных растений в {SITE_CONFIG.cases.regionPrepositional}. Ели, пихты, сосны,
            лиственницы, туи и клёны, отобранные по факту зимовки на нашей площадке.
          </p>
        </div>

        <nav aria-label="Разделы сайта">
          <p className="lab">Разделы</p>
          <ul className="mt-4 space-y-2.5">
            {sections.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="lab">Связь</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={telHref()} className={`num whitespace-nowrap text-fg ${linkClass}`}>
                {SITE_CONFIG.contacts.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.contacts.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                ВКонтакте
              </a>
            </li>
            <li>{site.address}</li>
            <li>{site.workHours}</li>
          </ul>
        </div>

        <div>
          <p className="lab">Доставка</p>
          <ul className="mt-4 space-y-2.5">
            <li>СДЭК по России</li>
            <li>Самовывоз из питомника</li>
            <li>Фото и видео перед отправкой</li>
          </ul>
          {/* TODO [УТОЧНЯЕТСЯ]: статус «Самозанятый» и реквизиты — добавить сюда,
              когда владелец подтвердит формулировку. */}
        </div>
      </div>

      <div className="border-t border-hair-soft">
        <div className="container-page flex flex-wrap justify-between gap-6 py-[26px] text-[13px]">
          <span className="num">
            © {SITE_CONFIG.name}, {SITE_CONFIG.foundedYear}—{new Date().getFullYear()} ·{" "}
            {SITE_CONFIG.city}, {SITE_CONFIG.region}
          </span>
          <span className="num">
            СДЭК по России · Самовывоз · ВКонтакте · Авито {SITE_CONFIG.avitoRating}
          </span>
        </div>
      </div>
    </footer>
  );
}

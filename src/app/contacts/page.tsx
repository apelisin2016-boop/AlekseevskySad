import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { TelegramIcon, VkIcon } from "@/components/layout/SocialIcons";
import { Reveal } from "@/components/ui/Reveal";
import { site, telHref, telegramHref, vkHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: `Питомник «Алексеевский сад»: ${site.address}. ${site.workHours}. Телефон ${site.phone}, Telegram, ВКонтакте.`,
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <>
      <section className="oz-ph">
        <div className="o-wrap">
          <Reveal>
            <span className="lab">Череповец · зона 3–4</span>
            <h1 className="oz-ph-h1">Контакты</h1>
            <p className="oz-ph-p">
              Приезжайте выбирать растения вживую или напишите — Telegram самый
              быстрый способ, отвечаем ежедневно.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="oz-sec" style={{ borderTop: 0 }}>
        <div className="o-wrap oz-contacts" style={{ paddingTop: 0 }}>
          <Reveal className="oz-contacts-card">
            <h2 className="oz-sec-h2" style={{ margin: "0 0 20px" }}>Как нас найти</h2>
            <dl className="oz-cinfo">
              <div><dt className="lab">Адрес</dt><dd>{site.address}</dd></div>
              <div><dt className="lab">Часы</dt><dd>{site.workHours}</dd></div>
              <div><dt className="lab">Телефон</dt><dd><a href={telHref()} className="oz-clink">{site.phone}</a></dd></div>
            </dl>
            <div className="oz-cbtns">
              <a href={telHref()} className="o-btn">Позвонить</a>
              <a href={telegramHref()} target="_blank" rel="noopener noreferrer" className="o-btn o-btn--jade">
                <TelegramIcon size={17} /> Telegram
              </a>
              <a href={vkHref()} target="_blank" rel="noopener noreferrer" className="o-btn">
                <VkIcon size={17} /> ВКонтакте
              </a>
            </div>
            {/* TODO [УТОЧНЯЕТСЯ]: карта проезда — вставьте iframe Яндекс.Карт с точкой питомника */}
            <div className="oz-map">
              <span className="lab">Здесь будет карта проезда</span>
            </div>
          </Reveal>

          <Reveal className="oz-contacts-card" delayIndex={1}>
            <h2 className="oz-sec-h2" style={{ margin: "0 0 8px" }}>Обратный звонок</h2>
            <p className="oz-ph-p" style={{ marginBottom: "22px", fontSize: "14px" }}>
              Оставьте номер — перезвоним, проконсультируем и посчитаем доставку.
            </p>
            <LeadForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

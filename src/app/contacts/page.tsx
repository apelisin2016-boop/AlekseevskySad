import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { SITE_CONFIG, site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты питомника",
  description: `Питомник «${SITE_CONFIG.name}»: ${site.address}. ${site.workHours}. Телефон ${site.phone}, ВКонтакте.`,
  alternates: { canonical: "/contacts" },
};

function Line({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="mt-[3px] h-[18px] w-[18px] shrink-0 fill-none stroke-jade stroke-[1.3]"
      >
        {icon}
      </svg>
      <span>{children}</span>
    </li>
  );
}

export default function ContactsPage() {
  return (
    <div className="container-page pb-[110px] pt-16">
      <Label>Связь</Label>
      <h1 className="h1 mt-[18px]">Контакты</h1>
      <p className="mt-5 max-w-[48ch] text-mut">
        Приезжайте выбирать растения вживую — покажем всё, что растёт в питомнике, и поможем
        с выбором. Самовывоз: точный адрес и время уточним по телефону или в сообщениях
        ВКонтакте.
      </p>

      <div className="mt-10 grid gap-6 show:grid-cols-2 show:items-start">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="h3">Как с нами связаться</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <Line
                icon={
                  <>
                    <path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </>
                }
              >
                {site.address}
              </Line>
              <Line
                icon={
                  <>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" />
                  </>
                }
              >
                <span className="num">{site.workHours}</span>
              </Line>
              <Line
                icon={
                  <path
                    d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                    strokeLinejoin="round"
                  />
                }
              >
                <a
                  href={telHref()}
                  className="num whitespace-nowrap text-fg transition-colors duration-500 ease-expo hover:text-jade"
                >
                  {site.phone}
                </a>
              </Line>
            </ul>

            <p className="mt-5 text-sm text-mut">
              Напишите в ВК или позвоните — отвечаем быстро. Заказ можно оформить и прямо на
              сайте через корзину.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Button variant="jade" href={telHref()} className="flex-1">
                Позвонить
              </Button>
              <Button
                href={site.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                Написать в ВК
              </Button>
            </div>
          </div>

          {/* TODO [УТОЧНЯЕТСЯ]: вставить iframe Яндекс.Карт с точкой питомника,
              когда будет решено, публиковать ли точный адрес (см. src/lib/site.ts). */}
          <div className="card overflow-hidden">
            <div className="flex aspect-[16/9] items-center justify-center bg-night-900 text-center">
              <div className="px-6">
                <p className="text-sm text-mut">Здесь будет карта проезда</p>
                <p className="mt-1 text-xs text-dim">
                  Появится, когда решим, публиковать ли точный адрес
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card h-fit p-6">
          <h2 className="h3">Обратный звонок</h2>
          <p className="mt-2 text-sm text-mut">
            Оставьте номер — перезвоним, проконсультируем и посчитаем доставку.
          </p>
          <div className="mt-6">
            <LeadForm />
          </div>
        </div>
      </div>
    </div>
  );
}

import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { telegramHref } from "@/lib/site";

export function ClosingCTA() {
  return (
    <section className="oz-end">
      <div className="oz-hero-glow" aria-hidden="true" />
      <div className="o-wrap oz-end-in">
        <Reveal>
          <span className="lab">Бесплатная консультация</span>
          <h2 className="oz-end-h2">Расскажите про участок — подберём коллекцию</h2>
          <p className="oz-end-p">
            Место, солнце, метры. Предложим сорта, нарисуем схему посадки и честно
            скажем, если что-то у вас не приживётся.
          </p>
          <div className="oz-end-cta">
            <ButtonLink href={telegramHref()} variant="jade">Написать в Telegram</ButtonLink>
            <ButtonLink href="/contacts">Контакты и проезд</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site";

// Финальный блок со свечением (ТЗ §5).
// Обновление 2026: заголовок антиквой, свечение в тёплом песочном тоне.
export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden border-t border-hair-soft text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] left-1/2 h-full w-[110vw] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(50% 44% at 50% 42%, rgba(236,214,170,.10) 0%, rgba(150,140,110,.05) 38%, rgba(13,18,15,0) 72%)",
        }}
      />
      <div className="container-page relative z-[2] pb-32 pt-[120px]">
        <Reveal>
          <Label>Бесплатная консультация</Label>
          <h2 className="mx-auto mb-[22px] mt-[22px] max-w-[20ch] font-serif text-[clamp(30px,4.2vw,56px)] font-medium leading-[1.12]">
            Расскажите про участок — подберём коллекцию
          </h2>
          <p className="mx-auto mb-[34px] max-w-[50ch] text-base text-mut">
            Место, солнце, метры. Предложим сорта, подскажем схему посадки и честно скажем,
            если что-то у вас не приживётся.
          </p>
          <Button variant="jade" href={SITE_CONFIG.contacts.vkUrl} target="_blank" rel="noopener noreferrer">
            Написать нам
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

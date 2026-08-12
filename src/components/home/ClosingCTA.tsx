import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site";

// Финальный блок со свечением (ТЗ §5).
export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden border-t border-hair-soft text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] left-1/2 h-full w-[110vw] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(50% 44% at 50% 42%, rgba(255,255,255,.85) 0%, rgba(228,235,222,.45) 38%, rgba(241,243,238,0) 72%)",
        }}
      />
      <div className="container-page relative z-[2] pb-32 pt-[120px]">
        <Reveal>
          <Label>Бесплатная консультация</Label>
          <h2 className="mx-auto mb-[22px] mt-[22px] max-w-[20ch] text-[clamp(28px,4.2vw,54px)] font-extralight leading-[1.1] tracking-[-.035em]">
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

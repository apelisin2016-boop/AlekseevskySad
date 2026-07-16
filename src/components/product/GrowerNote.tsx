import { Label } from "@/components/ui/Label";
import { SITE_CONFIG } from "@/lib/site";

// Заметка о сорте — от лица питомника, а не человека (ТЗ: голос только «мы»
// или безлично, никаких подписей именем и должностью).
export function GrowerNote({ note }: { note: string }) {
  if (!note) return null;

  return (
    <div className="card-glass max-w-[760px] border-l-2 border-l-jade px-[34px] pb-8 pt-[30px] backdrop-blur-lg">
      <Label>О сорте</Label>
      <p className="mt-3.5 text-[16.5px] leading-[1.65] whitespace-pre-line">{note}</p>
      <div className="mt-[18px] text-[13px] text-mut">
        Наблюдения с площадки в {SITE_CONFIG.cases.regionPrepositional}, сезоны {SITE_CONFIG.foundedYear}—
        {new Date().getFullYear()}
      </div>
    </div>
  );
}

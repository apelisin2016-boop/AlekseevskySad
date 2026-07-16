import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site";

// Пустое состояние ведёт к живому человеку, а не в тупик.
// Формулировка важна: «это честный ответ, а не поломка фильтра» — иначе
// покупатель решает, что сайт сломан, и уходит.
export function EmptyState() {
  return (
    <div className="rounded-[3px] border border-dashed border-hair px-[30px] py-14 text-center">
      <h3 className="text-xl font-light">Под такой набор у нас ничего нет</h3>
      <p className="mx-auto mt-2.5 max-w-[44ch] text-[15px] text-mut">
        Это честный ответ, а не поломка фильтра. Напишите нам — подберём замену вручную
        или скажем, когда сорт появится.
      </p>
      <Button
        variant="jade"
        href={SITE_CONFIG.contacts.vkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-[22px]"
      >
        Написать нам
      </Button>
    </div>
  );
}

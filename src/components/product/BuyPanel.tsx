"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { LatinName } from "@/components/ui/LatinName";
import { formatPrice } from "@/lib/format";
import { SITE_CONFIG, telHref } from "@/lib/site";

type Variant = { id: string; label: string; price: number; stockQty: number };

function Assurance({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <div className="flex gap-[11px] text-[13.5px] text-mut">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="mt-[3px] h-4 w-4 shrink-0 fill-none stroke-jade stroke-[1.3]"
      >
        {icon}
      </svg>
      <span>{children}</span>
    </div>
  );
}

// Панель покупки (обновление 2026): название и цена антиквой, варианты —
// пилюли. Логика выбора варианта и корзины не изменилась.
export function BuyPanel({
  productSlug,
  productName,
  nameLat,
  kind,
  image,
  variants,
  winterTemp,
}: {
  productSlug: string;
  productName: string;
  nameLat: string;
  kind: string;
  image: string;
  variants: Variant[];
  winterTemp: number | null;
}) {
  const { addItem, items } = useCart();
  const first = variants.find((v) => v.stockQty > 0) ?? variants[0];
  const [selectedId, setSelectedId] = useState<string | undefined>(first?.id);
  const [added, setAdded] = useState(false);

  const selected = variants.find((v) => v.id === selectedId) ?? first;
  const inCartQty = items.find((i) => i.variantId === selected?.id)?.qty ?? 0;
  const canAdd = !!selected && selected.stockQty > 0 && inCartQty < selected.stockQty;

  function handleAdd() {
    if (!selected || !canAdd) return;
    addItem({
      variantId: selected.id,
      productSlug,
      productName,
      variantLabel: selected.label,
      price: selected.price,
      image,
      maxQty: selected.stockQty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="show:sticky show:top-[100px]">
      <Label>{kind}</Label>
      <h1 className="mb-1.5 mt-3 font-serif text-[clamp(30px,3.2vw,42px)] font-medium leading-[1.12]">
        {productName}
      </h1>
      {nameLat && <LatinName className="mb-[26px] block text-lg">{nameLat}</LatinName>}

      <div className="flex flex-wrap items-baseline gap-3.5">
        <span className="num font-serif text-[36px] font-medium leading-none text-jade">
          {selected ? formatPrice(selected.price) : formatPrice(0)}
        </span>
        {/* Утверждений «в наличии — N шт.» здесь нет: питомник не ведёт учёт
            остатков. Единственное честное сообщение — уточнить по телефону. */}
        <a
          href={telHref()}
          className="text-[12.5px] text-mut transition-colors duration-500 ease-expo hover:text-jade"
        >
          Наличие уточняйте по телефону
        </a>
      </div>

      {variants.length > 1 && (
        <div className="mb-[22px] mt-[26px]">
          <h2 className="lab mb-[11px]">Размер и контейнер</h2>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => {
              const activeOpt = selected?.id === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={activeOpt}
                  onClick={() => setSelectedId(v.id)}
                  className={`rounded-full border px-5 py-[11px] text-left text-[13px] transition-all duration-500 ease-expo ${
                    activeOpt
                      ? "border-jade bg-jade text-jade-ink"
                      : "border-hair bg-surface-1 text-fg hover:border-jade/50"
                  }`}
                >
                  {v.label}
                  <small className="num mt-px block text-[11px] opacity-70">
                    {formatPrice(v.price)}
                  </small>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mb-5 mt-6 grid grid-cols-[1fr_auto] gap-2.5 max-[640px]:grid-cols-1">
        <Button variant="jade" wide onClick={handleAdd} disabled={!canAdd}>
          {added ? "Добавлено" : "В корзину"}
        </Button>
        <Button href={SITE_CONFIG.contacts.vkUrl} target="_blank" rel="noopener noreferrer">
          Спросить
        </Button>
      </div>

      <div className="grid gap-2.5 border-t border-hair-soft pt-[18px]">
        <Assurance
          icon={
            <>
              <rect x="3" y="6" width="18" height="13" rx="2" />
              <circle cx="12" cy="12.5" r="3.4" />
              <path d="M8 6l1.2-2h5.6L16 6" />
            </>
          }
        >
          Перед отправкой пришлём фото и видео именно вашего экземпляра
        </Assurance>
        <Assurance
          icon={
            <>
              <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
              <circle cx="7" cy="17" r="1.7" />
              <circle cx="17" cy="17" r="1.7" />
            </>
          }
        >
          СДЭК по России. Самовывоз из питомника — бесплатно
        </Assurance>
        {/* Строка про зимовку появится, только если питомник указал реальную
            температуру: выдумывать «−31 °C» нельзя. */}
        {winterTemp != null && (
          <Assurance icon={<path d="M12 2v20M4 6l16 12M20 6 4 18" />}>
            Зимовала на площадке при{" "}
            <span className="num">&minus;{Math.abs(winterTemp)}&nbsp;°C</span> без укрытия
          </Assurance>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { PlantShot } from "@/components/catalog/PlantShot";
import { Label } from "@/components/ui/Label";

type GalleryImage = { id: string; url: string; alt: string };

// Галерея: вертикальные превью + главный кадр, всё в пропорции 4:5 (ТЗ §3).
// Превью — настоящие <button> с aria-pressed: работают с клавиатуры (§10).
// Нет фото — PlantShot сам отдаст SVG-силуэт, отдельная ветка не нужна.
// Обновление 2026: мягкие углы кадров.
export function ProductGallery({ images, name }: { images: GalleryImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  const hasThumbs = images.length > 1;

  return (
    <div
      className={`grid gap-3.5 ${hasThumbs ? "min-[641px]:grid-cols-[72px_1fr]" : "grid-cols-1"}`}
    >
      {hasThumbs && (
        <div className="flex gap-2.5 max-[640px]:order-2 max-[640px]:flex-row min-[641px]:flex-col">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              aria-pressed={i === active}
              aria-label={`Кадр ${i + 1}`}
              onClick={() => setActive(i)}
              className={`overflow-hidden rounded-[8px] border transition-colors duration-500 ease-expo max-[640px]:w-16 max-[640px]:shrink-0 ${
                i === active ? "border-jade" : "border-hair-soft hover:border-hair"
              }`}
            >
              <PlantShot src={img.url} alt="" sizes="72px" className="aspect-[4/5]" />
            </button>
          ))}
        </div>
      )}

      <div>
        <figure className="overflow-hidden rounded-[12px] border border-hair">
          <PlantShot
            src={current?.url}
            alt={current?.alt || name}
            sizes="(max-width: 1080px) 100vw, 640px"
            priority
            className="aspect-[4/5]"
          />
        </figure>
        <figcaption className="mt-3 flex justify-between gap-4">
          <Label>Экземпляр с площадки</Label>
          <Label>Фото до отправки</Label>
        </figcaption>
      </div>
    </div>
  );
}

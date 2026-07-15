"use client";

import { useState } from "react";
import { PlantFrame } from "@/components/art/PlantFrame";

type GalleryImage = { id: string; url: string; alt: string };

export function Gallery({ images, name }: { images: GalleryImage[]; name: string }) {
  const [active, setActive] = useState(0);

  // Нет фото — один фирменный плейсхолдер без превью
  if (images.length === 0) {
    return (
      <div className="oz-gal oz-gal--solo">
        <figure className="oz-gal-main">
          <PlantFrame alt={name} priority />
        </figure>
        <figcaption className="oz-gal-cap">
          <span className="lab">Фото до отправки</span>
          <span className="lab">Экземпляр с площадки</span>
        </figcaption>
      </div>
    );
  }

  const current = images[Math.min(active, images.length - 1)];

  return (
    <div className="oz-gal">
      <div className="oz-thumbs" role="group" aria-label="Кадры">
        {images.map((img, i) => (
          <button
            key={img.id}
            type="button"
            className="oz-th"
            aria-pressed={i === active}
            aria-label={`Кадр ${i + 1}`}
            onClick={() => setActive(i)}
          >
            <PlantFrame src={img.url} alt="" sizes="72px" />
          </button>
        ))}
      </div>
      <figure className="oz-gal-main">
        <PlantFrame src={current.url} alt={current.alt || name} priority sizes="(max-width: 1080px) 100vw, 55vw" />
      </figure>
      <figcaption className="oz-gal-cap">
        <span className="lab">Экземпляр с площадки</span>
        <span className="lab">Фото до отправки</span>
      </figcaption>
    </div>
  );
}

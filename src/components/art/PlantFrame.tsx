import Image from "next/image";
import { PlantShot } from "@/components/art/PlantDefs";

// Кадр растения 4:5: реальное фото (next/image) или фирменный SVG-плейсхолдер.
// Поверх — зерно (.grain) и лёгкий градиент снизу для читаемости бейджей.
export function PlantFrame({
  src,
  alt,
  priority,
  sizes = "(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 400px",
  className = "",
}: {
  src?: string | null;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`oz-frame grain ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="oz-frame-img" />
      ) : (
        <PlantShot label={alt} />
      )}
      <span className="oz-frame-grad" aria-hidden="true" />
    </div>
  );
}

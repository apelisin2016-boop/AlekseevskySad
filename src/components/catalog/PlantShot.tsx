import Image from "next/image";
import { cn } from "@/components/ui/cn";

// Кадр растения в единственно допустимой пропорции 4:5 (ТЗ §3).
// Есть фото — отдаём через next/image (AVIF/WebP, нужный размер под сетку).
// Нет фото — показываем SVG-силуэт из спрайта: он в цветах системы и не рушит
// тёмную тему, в отличие от пустого прямоугольника.
export function PlantShot({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: {
  src?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grain relative overflow-hidden bg-night-950", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 800 1000"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={alt}
          className="h-full w-full"
        >
          <use href="#shot" />
        </svg>
      )}
    </div>
  );
}

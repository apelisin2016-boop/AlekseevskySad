import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";

export const metadata: Metadata = {
  title: "Нет соединения",
  robots: { index: false },
};

export default function OfflinePage() {
  return (
    <div className="container-page flex justify-center pb-[110px] pt-24">
      <div className="card-glass max-w-md p-8 text-center sm:p-10">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="mx-auto h-8 w-8 fill-none stroke-jade stroke-[1.2]"
        >
          <path d="M12 20v-7M12 13 8 9h8l-4 4ZM12 13 9 6h6l-3 7ZM10 20h4" strokeLinejoin="round" />
        </svg>
        <Label className="mt-5 block">Офлайн</Label>
        <h1 className="h2 mt-3">Нет соединения с интернетом</h1>
        <p className="mt-4 leading-relaxed text-mut">
          Страницы каталога, которые вы уже открывали, доступны без сети — попробуйте вернуться
          в каталог.
        </p>
        <Button variant="jade" href="/catalog" className="mt-7">
          Открыть каталог
        </Button>
      </div>
    </div>
  );
}

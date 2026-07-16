import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { SITE_CONFIG, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Заказ оформлен",
  robots: { index: false },
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ number?: string }>;
}) {
  const { number } = await searchParams;

  return (
    <div className="container-page flex justify-center pb-[110px] pt-24">
      <div className="card-glass max-w-lg p-8 text-center sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-jade/35 text-jade">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        <Label className="mt-6 block">Заказ принят</Label>
        <h1 className="h2 mt-3">Спасибо за заказ</h1>

        {number && (
          <p className="mt-4 text-mut">
            Номер заказа: <strong className="num font-normal text-fg">{number}</strong>
          </p>
        )}

        <p className="mt-4 leading-relaxed text-mut">
          Свяжемся с вами, чтобы подтвердить состав и договориться о получении. Если удобнее —
          позвоните:{" "}
          <a
            href={telHref()}
            className="num whitespace-nowrap text-jade underline underline-offset-[3px]"
          >
            {SITE_CONFIG.contacts.phoneDisplay}
          </a>
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="jade" href="/catalog">
            Вернуться в каталог
          </Button>
          <Button href="/">На главную</Button>
        </div>
      </div>
    </div>
  );
}

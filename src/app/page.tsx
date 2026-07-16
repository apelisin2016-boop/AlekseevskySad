import { ClosingCTA } from "@/components/home/ClosingCTA";
import { GlassFeatures } from "@/components/home/GlassFeatures";
import { Hero } from "@/components/home/Hero";
import { StickyShowcase, type ShowcaseItem } from "@/components/home/StickyShowcase";
import { getCatalogProducts } from "@/lib/catalog";

// Состав главной задан ТЗ §0/§9: Hero → StickyShowcase → GlassFeatures → ClosingCTA.
// Header и Footer подключены глобально в layout.tsx — здесь не дублируем.

// Витрина: три сорта, показывающие разные грани коллекции — карликовый шар,
// редкая селекция и штамбовая форма.
const SHOWCASE_SLUGS = [
  "abies-koreana-brillant",
  "abies-koreana-kohouts-icebreaker",
  "picea-abies-inversa",
];

// Лид — первые предложения описания питомника. Свой рекламный текст не
// сочиняем: на витрине говорит питомник, а не копирайтер.
function lead(description: string): string {
  return description.split(/(?<=\.)\s/).slice(0, 2).join(" ") || description;
}

export default async function HomePage() {
  const all = await getCatalogProducts({});

  const items: ShowcaseItem[] = SHOWCASE_SLUGS.map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => ({
      slug: p.slug,
      nameRu: p.nameRu,
      nameLat: p.nameLat,
      image: p.images[0]?.url,
      lead: lead(p.description),
      crownForm: p.crownForm,
      size10y: p.size10y,
      container: p.variants[0]?.label ?? "",
      price: p.priceFrom,
    }));

  return (
    <>
      <Hero sortCount={all.length} />
      <StickyShowcase items={items} />
      <GlassFeatures />
      <ClosingCTA />
    </>
  );
}

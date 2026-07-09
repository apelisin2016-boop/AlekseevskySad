import { CatalogShowcase } from "@/components/home/CatalogShowcase";
import { Hero } from "@/components/home/Hero";
import { MixbordersSection } from "@/components/home/MixbordersSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

// Header уже подключён глобально в src/app/layout.tsx и выводится на всех
// страницах — здесь его не дублируем, чтобы не получить два хедера подряд.

export default function HomePage() {
  return (
    <>
      <Hero />
      <CatalogShowcase />
      <TestimonialsSection />
      <MixbordersSection />
    </>
  );
}

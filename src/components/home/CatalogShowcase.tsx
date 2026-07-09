import Link from "next/link";
import { ProductCard } from "@/components/catalog/ProductCard";
import { getCatalogProducts, type ProductListItem } from "@/lib/catalog";

// Явно перечисленные трафик-генераторы (см. ТЗ): проверенные хиты продаж,
// а не поле `featured` в базе — оно пока не проставлено на реальном каталоге.
const HITS_SLUGS = [
  "abies-koreana-brillant", // Пихта корейская «Бриллиант»
  "abies-koreana-kohouts-icebreaker", // Пихта корейская «Когоут Айсбрейкер»
  "picea-abies-formanek", // Ель обыкновенная «Форманек» на штамбе
  "picea-pungens-bialobok", // Ель колючая «Белобок»
  "pinus-mugo-winter-gold", // Сосна горная «Винтер Голд»
  "picea-pungens-iseli-fastigiate", // Ель колючая «Изели Фастигиата»
];

// Обязательные позиции премиум-эшелона + добор всеми товарами со словом
// «штамб» в названии (до 8 карточек).
const PREMIUM_EXPLICIT_SLUGS = [
  "picea-abies-inversa", // Ель обыкновенная «Инверса»
  "picea-pungens-la-junta", // Ель колючая «Ла Хунта»
  "larix-decidua-repens", // Лиственница европейская «Репенс» на штамбе
  "larix-kaempferi-stiff-weeper", // Лиственница японская «Стифф Виппер» на штамбе
];

function pickHits(products: ProductListItem[]): ProductListItem[] {
  return HITS_SLUGS.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is ProductListItem => Boolean(p)
  );
}

function pickPremium(products: ProductListItem[]): ProductListItem[] {
  const explicit = products.filter((p) => PREMIUM_EXPLICIT_SLUGS.includes(p.slug));
  const shtamb = products.filter(
    (p) => !PREMIUM_EXPLICIT_SLUGS.includes(p.slug) && p.nameRu.toLowerCase().includes("штамб")
  );
  return [...explicit, ...shtamb].slice(0, 8);
}

export async function CatalogShowcase() {
  const products = await getCatalogProducts({ sort: "popular" });
  const hits = pickHits(products);
  const premium = pickPremium(products);

  return (
    <>
      {/* Секция 1: хиты продаж */}
      {/* scroll-mt-[108px] = высота шапки (см. src/lib/layout-constants.ts), чтобы
          переход по ссылке /#catalog не прятал заголовок под fixed-шапкой на главной. */}
      <section
        id="catalog"
        className="container-page scroll-mt-[108px] py-16 sm:py-20"
        aria-labelledby="hits-heading"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="hits-heading" className="font-serif text-3xl font-bold text-pine-900 sm:text-4xl">
            🔥 Хиты продаж и популярные сорта
          </h2>
          <p className="mt-3 text-pine-700">
            Самые востребованные хвойные для средней полосы России. Идеальная
            приживаемость, контейнеры С-5.
          </p>
        </div>
        {hits.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {hits.map((p) => (
              <ProductCard key={p.id} product={p} badgeOverride="ХИТ" />
            ))}
          </div>
        )}
      </section>

      {/* Секция 2: крупномеры, штамбы и эксклюзивная селекция */}
      <section
        id="premium"
        className="scroll-mt-[108px] bg-cream-200/60 py-16 sm:py-20"
        aria-labelledby="premium-heading"
      >
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="premium-heading" className="font-serif text-3xl font-bold text-pine-900 sm:text-4xl">
              👑 Крупномеры и архитектурные штамбовые формы
            </h2>
            <p className="mt-3 text-pine-700">
              Взрослые сформированные деревья и редкие коллекционные прививки
              (контейнеры С-15 и штамбы). Готовые солитеры для вашего
              ландшафта.
            </p>
          </div>
          {premium.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {premium.map((p) => (
                <ProductCard key={p.id} product={p} badgeOverride="ПРЕМИУМ" />
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="container-page pb-16 text-center sm:pb-20">
        <Link
          href="/catalog"
          className="btn-primary inline-flex w-full max-w-md justify-center py-4 text-base sm:w-auto sm:px-10"
        >
          Смотреть все 46 сортов в каталоге →
        </Link>
      </div>
    </>
  );
}

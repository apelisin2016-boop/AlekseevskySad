import { SITE_CONFIG, site } from "@/lib/site";

// Schema.org GardenStore (подтип LocalBusiness) — выводится на всех страницах.
// Точный адрес пока не публикуется (см. TODO в src/lib/site.ts), поэтому в
// адресе указан только город. Координаты — приблизительный центр Череповца;
// уточните под реальное расположение питомника, когда адрес будет решён.
export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GardenStore",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    foundingDate: String(site.foundedYear),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 59.1269,
      longitude: 37.9092,
    },
    openingHours: SITE_CONFIG.workingHoursSchema,
    priceRange: "₽₽",
    image: `${site.url}/icons/icon-512.png`,
    sameAs: [site.vkUrl],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE_CONFIG.avitoRating.replace(",", "."),
      reviewCount: SITE_CONFIG.avitoReviewsCount,
      bestRating: "5",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

import { site } from "@/lib/site";

// Schema.org GardenStore (подтип LocalBusiness) — выводится на всех страницах.
// TODO [УТОЧНЯЕТСЯ]: точный адрес (д. Борисово) пока не публикуем —
// указываем только город; координаты приблизительные (центр Череповца).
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
    openingHours: "Mo-Su 07:00-21:00",
    priceRange: "₽₽",
    image: `${site.url}/icons/icon-512.png`,
    sameAs: [site.telegramUrl, site.vkUrl],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "65",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

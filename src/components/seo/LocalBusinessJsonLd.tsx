import { site } from "@/lib/site";

// Schema.org GardenStore (подтип LocalBusiness) — выводится на всех страницах.
// Координаты и точный адрес уточните под реальное расположение питомника.
export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GardenStore",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "RU",
      streetAddress: site.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 59.1269,
      longitude: 37.9092,
    },
    openingHours: "Mo-Su 09:00-19:00",
    priceRange: "₽₽",
    image: `${site.url}/icons/icon-512.png`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

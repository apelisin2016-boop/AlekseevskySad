import type { Metadata, Viewport } from "next";
import { Inter_Tight, Spectral } from "next/font/google";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { CursorSpot } from "@/components/layout/CursorSpot";
import { CartProvider } from "@/components/cart/CartContext";
import { InstallBanner } from "@/components/pwa/InstallBanner";
import { PwaRegister } from "@/components/pwa/PwaRegister";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { PlantSprite } from "@/components/catalog/PlantSprite";
import "./globals.css";

// Два шрифта, больше не нужно (ТЗ §2).
// Inter Tight — весь интерфейс, базовый вес 300.
const sans = Inter_Tight({
  subsets: ["cyrillic", "latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

// Spectral — только латинские названия сортов, italic (компонент LatinName).
const lat = Spectral({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["italic"],
  variable: "--font-lat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — семейный питомник декоративных растений в Череповце`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.name,
  },
  appleWebApp: {
    capable: true,
    title: site.shortName,
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  // В тон корневому фону — адресная строка мобильного браузера сливается с сайтом
  themeColor: "#070A09",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${sans.variable} ${lat.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        {/* Определения SVG-плейсхолдера — один раз на документ (см. PlantSprite) */}
        <PlantSprite />
        {/* Пятно света за курсором — на всём публичном сайте (ТЗ §4) */}
        <CursorSpot />
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingContact />
          <InstallBanner />
        </CartProvider>
        <PwaRegister />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}

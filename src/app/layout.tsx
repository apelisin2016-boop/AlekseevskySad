import type { Metadata, Viewport } from "next";
import { Manrope, Cormorant } from "next/font/google";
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

// Шрифтовая пара «Оранжереи» (обновление 2026):
// Manrope — весь интерфейс и текст; Cormorant — заголовки и латинские
// названия сортов (класс .lat). Два шрифта, больше не нужно.
const sans = Manrope({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Cormorant({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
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
  themeColor: "#0D120F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${sans.variable} ${serif.variable}`}>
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

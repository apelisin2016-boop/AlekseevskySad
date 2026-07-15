import type { Metadata, Viewport } from "next";
import { Inter_Tight, Spectral } from "next/font/google";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TelegramFloat } from "@/components/layout/TelegramFloat";
import { CartProvider } from "@/components/cart/CartContext";
import { InstallBanner } from "@/components/pwa/InstallBanner";
import { PwaRegister } from "@/components/pwa/PwaRegister";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { PlantDefs } from "@/components/art/PlantDefs";
import "./globals.css";

// Inter Tight — весь интерфейс. Базовый вес 300 (light) = «дорого» на тёмном.
const sans = Inter_Tight({
  subsets: ["cyrillic", "latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

// Spectral — только латинские названия сортов, italic 300/400.
const serif = Spectral({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: "italic",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — питомник декоративных хвойных в Череповце`,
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
  themeColor: "#070A09",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${sans.variable} ${serif.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <PlantDefs />
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <TelegramFloat />
          <InstallBanner />
        </CartProvider>
        <PwaRegister />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}

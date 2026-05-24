import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { NoiseOverlay } from "@/components/NoiseOverlay";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { MobileNav } from "@/components/MobileNav";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TERRA INCOGNITA — Гид по местам, где заканчиваются карты",
  description:
    "Исландия, Патагония, Намибия. Премиальные авторские маршруты от редакции, которая возит вас туда, где земля ещё помнит своё имя.",
  metadataBase: new URL("https://terraincognita.travel"),
  openGraph: {
    title: "TERRA INCOGNITA",
    description: "Три стихии. Одна редакция. Ноль массового туризма.",
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080A10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen">
        <SmoothScrollProvider>
          <MobileNav />
          {children}
        </SmoothScrollProvider>
        <NoiseOverlay />
        <CustomCursor />
      </body>
    </html>
  );
}

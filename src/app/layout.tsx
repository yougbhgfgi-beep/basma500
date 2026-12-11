import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cairo, Playfair_Display, Great_Vibes, Amiri } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", weight: ["400", "500", "600", "700", "800"], display: "swap" });
const amiri = Amiri({ subsets: ["arabic", "latin"], variable: "--font-amiri", weight: ["400", "700"], display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["500", "600", "700"], style: ["normal", "italic"], display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], variable: "--font-script", weight: ["400"], display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://basma-design.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "BASMA DESIGN — Every Memory Has Its Own Signature | هدايا رقمية فاخرة",
  description: "حوّل ذكرياتكم ورسائلكم وأجمل لحظاتكم إلى موقع خاص بيكم، مليان مفاجآت وتفاصيل معمولة مخصوص. مواقع حب وأعياد ميلاد وصداقة وذكريات.",
  keywords: ["هدية رقمية", "موقع حب", "هدية عيد ميلاد", "BASMA DESIGN", "بصمة ديزاين", "رسائل حب", "ذكريات"],
  applicationName: "BASMA DESIGN",
  authors: [{ name: "BASMA DESIGN" }],
  category: "gifts",
  creator: "BASMA DESIGN",
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
    shortcut: "/icons/icon-192.png",
  },
  appleWebApp: { capable: true, title: "BASMA DESIGN", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    title: "BASMA DESIGN — Every Memory Has Its Own Signature",
    description: "مش مجرد هدية… دي حكاية بتتحكي بطريقتكم",
    type: "website",
    locale: "ar_EG",
    siteName: "BASMA DESIGN",
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BASMA DESIGN — هدايا رقمية فاخرة" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BASMA DESIGN — Every Memory Has Its Own Signature",
    description: "مش مجرد هدية… دي حكاية بتتحكي بطريقتكم",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#06201a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${amiri.variable} ${playfair.variable} ${script.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

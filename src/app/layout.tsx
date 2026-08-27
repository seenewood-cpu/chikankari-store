import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteImages } from "@/lib/images";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://noorchikankari.com"
  ),
  title: {
    default: "Noor — Authentic Lucknowi Chikankari",
    template: "%s | Noor",
  },
  description:
    "Discover hand-embroidered Lucknowi Chikankari dresses. Centuries-old artisan craft, reimagined for the modern woman. Worldwide shipping.",
  keywords: [
    "chikankari",
    "lucknowi",
    "hand embroidery",
    "indian fashion",
    "luxury dresses",
    "artisan clothing",
  ],
  openGraph: {
    title: "Noor — Authentic Lucknowi Chikankari",
    description:
      "Hand-embroidered garments preserving a centuries-old craft from Lucknow, India.",
    type: "website",
    locale: "en_US",
    images: [siteImages.ui.ogImage.src],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${cormorant.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-body">
        <Navbar />
        <main className="flex-1 pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

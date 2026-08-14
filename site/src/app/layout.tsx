import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";

import "./globals.css";
import { Nav } from "@/components/navigation/Nav";
import { MobileBottomBar } from "@/components/navigation/MobileBottomBar";
import { Footer } from "@/components/ui/Footer";
import { LocalBusinessSchema } from "@/components/StructuredData";
import { site } from "@/data/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Coffee, Matcha & Wine in Kearny Mesa, San Diego`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "coffee San Diego",
    "coffee shop Kearny Mesa",
    "matcha San Diego",
    "cafe Kearny Mesa",
    "San Diego coffee shop",
    "coffee and wine San Diego",
    "event space San Diego",
    "events Kearny Mesa",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Sip Slow, Stay Awhile.`,
    description: site.description,
    images: [
      {
        url: "/images/interior-day.jpg",
        width: 2000,
        height: 1500,
        alt: "The bar at Easy Does It in Kearny Mesa, San Diego",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Sip Slow, Stay Awhile.`,
    description: site.description,
    images: ["/images/interior-day.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: "/images/frog.png", type: "image/png" }],
    apple: [{ url: "/images/frog.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f2e7",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <LocalBusinessSchema />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}

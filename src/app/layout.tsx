import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GOOGLE_ADS_ID } from "@/lib/gtag";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Monarch Housing Partners",
  description:
    "Monarch Housing Partners works to ensure that low- to moderate-income individuals and families throughout Maryland have access to safe, stable, and affordable housing.",
  openGraph: {
    title: "Monarch Housing Partners",
    description:
      "Expanding and preserving affordable housing in Maryland through acquisition, rehabilitation, development, and partnership.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#2F2F2F]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Google tag (gtag.js) for Google Ads */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>

        {/* Vercel Web Analytics */}
        <Analytics />
      </body>
    </html>
  );
}

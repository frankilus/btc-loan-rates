import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/compares";
import { SITE_NAME } from "@/lib/lenders";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "9tORGYiEX2iqEdbe1s6BacBEZU9-t-XEKmHAOZlHkc0" },
  title: "BTC Loan Rates — True All-In Cost of a US Bitcoin-Backed Loan (2026)",
  description:
    "Compare the true all-in cost of a $10,000, 12-month Bitcoin-backed loan across US lenders: APR, origination, custody, and liquidation risk. Official sources linked, estimates labeled, no affiliate links.",
  openGraph: {
    title: "BTC Loan Rates — The real all-in cost of a Bitcoin-backed loan",
    description:
      "APR plus mandatory fees, with a custody and liquidation-risk column, for US Bitcoin-backed lenders. Official sources, labeled estimates.",
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTC Loan Rates — True all-in cost of a Bitcoin-backed loan",
    description:
      "Compare US Bitcoin-backed lenders on all-in first-year cost, custody, and liquidation risk.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: "Independent true-cost comparison of US Bitcoin-backed loans. A PYMTW project.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" >
      <body
        className="min-h-screen antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteNav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

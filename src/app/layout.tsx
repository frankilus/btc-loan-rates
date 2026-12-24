import Script from "next/script";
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
        <main id="main"><details className="ny-check"><summary>Comparing from New York? <span>Check availability</span></summary><p>US comparisons show estimated costs. A low cost does not establish eligibility or guarantee a quote.</p><p><a href="https://help.unchained.com/is-my-state-eligible-for-a-loan">Unchained</a> excludes New York. <a href="https://help.coinbase.com/en/coinbase/trading-and-funding/loan/loan-intro">Coinbase</a> lists BTC collateral for eligible NY customers. Individual access and terms can vary. Other providers marked “Check” have no confirmed status here.</p><p><b>Ask the provider</b> · Is this loan available for my purpose and state? Ask about minimums, collateral control, liquidation thresholds and the total repayment in dollars.</p><small>Eligibility notes reviewed December 18, 2026 · <a href="https://www.dfs.ny.gov/virtual_currency_businesses">NY DFS resources</a></small></details>{children}</main>
        <Footer />
        <Script src="/assets/brand/feedback-tab.js?v=3d5e919083ed" strategy="afterInteractive" />
      </body>
    </html>
  );
}

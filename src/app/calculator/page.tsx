import type { Metadata } from "next";

import { Disclaimer } from "@/components/Disclaimer";
import { SITE_URL } from "@/lib/compares";
import { LAST_UPDATED, SCENARIO } from "@/lib/lenders";
import { CalculatorClient } from "./CalculatorClient";

export const metadata: Metadata = {
  title: "Bitcoin-backed loan calculator — BTC Loan Rates",
  description:
    "Enter a loan amount, term, and LTV to rank US Bitcoin-backed lenders by true all-in first-year cost. Official sources, labeled estimates.",
  alternates: { canonical: `${SITE_URL}/calculator` },
};

export default function CalculatorPage() {
  return (
    <>
    <header className="vista calc-intro"><div className="inner">
      <p className="rubric">BTC Loan Rates · Calculator</p>
      <h1>What could a loan <em>cost you?</em></h1>
      <p className="deck">Enter the loan amount, term and the share of your collateral you want to borrow. Compare interest and required fees below.</p>
    </div></header>
    <article className="inner calculator">
      <CalculatorClient />
      <details className="notes"><summary>Assumptions and disclosures · Reviewed {LAST_UPDATED} (ET)</summary>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
        Set a loan amount, term, and starting LTV. Lenders that publish a matching rate are
        ranked by all-in cost (interest + mandatory fees). Lenders that cannot serve the
        combination — wrong size, term, or LTV — appear below with the reason. Rates last
        reviewed {LAST_UPDATED} (America/New_York). Default is the homepage scenario:{" "}
        {SCENARIO.label}.
      </p>
      <div className="mt-6">
        <Disclaimer compact />
      </div>

      </details>
    </article>
    </>
  );
}

import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/seo";
import { NavbarServer } from "@/components/landing/NavbarServer";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { RefundClient } from "../../refund/RefundClient";

export const metadata: Metadata = {
  title: "Terugbetalingsbeleid",
  description: "Onze niet-goed-geld-terug-garantie van 14 dagen en hoe Paddle, onze Merchant of Record, terugbetalingen verwerkt.",
  alternates: {
    canonical: "https://www.cvixeo.com/nl/refund",
    languages: {
      en: "https://www.cvixeo.com/refund",
      fr: "https://www.cvixeo.com/fr/refund",
      nl: "https://www.cvixeo.com/nl/refund",
      "x-default": "https://www.cvixeo.com/refund",
    },
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Terugbetalingsbeleid — CVixeo",
    description: "Onze niet-goed-geld-terug-garantie van 14 dagen en hoe Paddle, onze Merchant of Record, terugbetalingen verwerkt.",
    url: "https://www.cvixeo.com/nl/refund",
    locale: "nl_BE",
  },
};

export default function RefundPageNl() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavbarServer />
      <main className="flex-1 bg-slate-50">
        <RefundClient />
      </main>
      <LandingFooter />
    </div>
  );
}

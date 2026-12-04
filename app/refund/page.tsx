import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/seo";
import { NavbarServer } from "@/components/landing/NavbarServer";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { RefundClient } from "./RefundClient";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Our 14-day money-back guarantee and how refunds are processed by Paddle, our Merchant of Record.",
  alternates: {
    canonical: "https://www.cvixeo.com/refund",
    languages: {
      en: "https://www.cvixeo.com/refund",
      fr: "https://www.cvixeo.com/fr/refund",
      nl: "https://www.cvixeo.com/nl/refund",
      "x-default": "https://www.cvixeo.com/refund",
    },
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Refund Policy — CVixeo",
    description: "Our 14-day money-back guarantee and how refunds are processed by Paddle, our Merchant of Record.",
    url: "https://www.cvixeo.com/refund",
    locale: "en_US",
  },
};

export default function RefundPage() {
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

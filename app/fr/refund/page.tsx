import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/seo";
import { NavbarServer } from "@/components/landing/NavbarServer";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { RefundClient } from "../../refund/RefundClient";

export const metadata: Metadata = {
  title: "Politique de remboursement",
  description: "Notre garantie satisfait ou remboursé de 14 jours et le traitement des remboursements par Paddle, notre vendeur officiel.",
  alternates: {
    canonical: "https://www.cvixeo.com/fr/refund",
    languages: {
      en: "https://www.cvixeo.com/refund",
      fr: "https://www.cvixeo.com/fr/refund",
      nl: "https://www.cvixeo.com/nl/refund",
      "x-default": "https://www.cvixeo.com/refund",
    },
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Politique de remboursement — CVixeo",
    description: "Notre garantie satisfait ou remboursé de 14 jours et le traitement des remboursements par Paddle, notre vendeur officiel.",
    url: "https://www.cvixeo.com/fr/refund",
    locale: "fr_FR",
  },
};

export default function RefundPageFr() {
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

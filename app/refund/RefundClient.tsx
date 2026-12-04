"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage, translations } from "@/components/landing/LanguageContext";
import { localePath } from "@/lib/seo";

const L = "text-green-700 underline";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="mb-3 text-base font-bold text-slate-900">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-slate-600">{children}</div>
    </section>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={L} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const Mail = () => <a href="mailto:info@cvixeo.com" className={L}>info@cvixeo.com</a>;

export function RefundClient() {
  const { lang } = useLanguage();
  const U = translations[lang].ui;
  return (
    <>
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-3xl px-6 py-10">
          <Link
            href={localePath(lang, "/")}
            className="mb-6 inline-flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-slate-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {U.backToHome}
          </Link>
          <h1 className="text-page-title font-extrabold tracking-tight text-slate-900">
            {lang === "fr" ? "Politique de remboursement" : lang === "nl" ? "Terugbetalingsbeleid" : "Refund Policy"}
          </h1>
          <p className="mt-2 text-xs text-slate-400">
            {lang === "fr" ? "Dernière mise à jour : décembre 2026 · S'applique à cvixeo.com" : lang === "nl" ? "Laatst bijgewerkt: december 2026 · Van toepassing op cvixeo.com" : "Last updated: December 2026 · Applies to cvixeo.com"}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="space-y-8 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
          {lang === "fr" ? <RefundFR /> : lang === "nl" ? <RefundNL /> : <RefundEN />}
        </div>
      </div>
    </>
  );
}

function RefundEN() {
  return (
    <>
      <Section id="guarantee" title="1. 14-Day Money-Back Guarantee">
        <p>Every paid CVixeo plan comes with a <strong>14-day money-back guarantee</strong>. If you are not satisfied for any reason, you can request a <strong>full refund within 14 days</strong> of your purchase, no questions asked.</p>
        <p>This applies to all paid plans:</p>
        <ul className="ml-4 list-disc space-y-1">
          <li>7-Day Premium Pass (€3.99, one-time payment)</li>
          <li>Monthly Premium Subscription (€12/month)</li>
          <li>Annual Premium Subscription (€108/year)</li>
        </ul>
      </Section>

      <Section id="merchant" title="2. Who Processes Your Refund">
        <p>Our order process is conducted by our online reseller <strong>Paddle.com</strong>, which is the Merchant of Record for all our orders. Paddle handles payments, invoices, returns and refunds. Refunds are issued to the original payment method, and the time for the money to appear depends on your bank or card provider (usually 5 to 10 business days).</p>
      </Section>

      <Section id="how" title="3. How to Request a Refund">
        <p>Email <Mail /> with the email address used for your purchase, or contact Paddle directly at <Ext href="https://paddle.net">paddle.net</Ext>, where you can also find your receipt and order details.</p>
      </Section>

      <Section id="cancellation" title="4. Cancelling a Subscription">
        <p>You can cancel a subscription at any time from your account settings. Cancelling stops future renewals; you keep Premium access until the end of the current paid period. The 7-Day Pass never renews.</p>
      </Section>

      <Section id="more" title="5. More Information">
        <p>See our <Link href="/terms" className={L}>Terms of Use</Link> and <Ext href="https://www.paddle.com/legal/checkout-buyer-terms">Paddle&apos;s Buyer Terms</Ext>. This policy does not limit any rights you have under applicable consumer law.</p>
      </Section>
    </>
  );
}

function RefundFR() {
  return (
    <>
      <Section id="guarantee" title="1. Garantie satisfait ou remboursé de 14 jours">
        <p>Toutes les offres payantes de CVixeo bénéficient d&apos;une <strong>garantie de remboursement de 14 jours</strong>. Si vous n&apos;êtes pas satisfait pour quelque raison que ce soit, vous pouvez demander un <strong>remboursement intégral dans les 14 jours</strong> suivant votre achat, sans justification à fournir.</p>
        <p>Cette garantie s&apos;applique à toutes les offres payantes :</p>
        <ul className="ml-4 list-disc space-y-1">
          <li>Pass Premium 7 jours (3,99 €, paiement unique)</li>
          <li>Abonnement Premium mensuel (12 €/mois)</li>
          <li>Abonnement Premium annuel (108 €/an)</li>
        </ul>
      </Section>

      <Section id="merchant" title="2. Qui effectue le remboursement">
        <p>Le processus de commande est assuré par notre revendeur en ligne <strong>Paddle.com</strong>, vendeur officiel (« Merchant of Record ») de toutes nos commandes. Paddle gère les paiements, les factures, les retours et les remboursements. Les remboursements sont versés sur le moyen de paiement d&apos;origine ; le délai d&apos;apparition dépend de votre banque (en général 5 à 10 jours ouvrés).</p>
      </Section>

      <Section id="how" title="3. Comment demander un remboursement">
        <p>Écrivez à <Mail /> en indiquant l&apos;adresse e-mail utilisée pour l&apos;achat, ou contactez directement Paddle sur <Ext href="https://paddle.net">paddle.net</Ext>, où vous trouverez aussi votre reçu et le détail de votre commande.</p>
      </Section>

      <Section id="cancellation" title="4. Résilier un abonnement">
        <p>Vous pouvez résilier un abonnement à tout moment depuis les paramètres de votre compte. La résiliation arrête les renouvellements ; vous gardez l&apos;accès Premium jusqu&apos;à la fin de la période payée. Le Pass 7 jours ne se renouvelle jamais.</p>
      </Section>

      <Section id="more" title="5. Plus d'informations">
        <p>Consultez nos <Link href="/fr/terms" className={L}>Conditions d&apos;utilisation</Link> et les <Ext href="https://www.paddle.com/legal/checkout-buyer-terms">conditions acheteur de Paddle</Ext>. Cette politique ne limite aucun des droits que vous accorde le droit de la consommation applicable.</p>
      </Section>
    </>
  );
}

function RefundNL() {
  return (
    <>
      <Section id="guarantee" title="1. Niet-goed-geld-terug-garantie van 14 dagen">
        <p>Alle betaalde formules van CVixeo hebben een <strong>niet-goed-geld-terug-garantie van 14 dagen</strong>. Ben je om welke reden dan ook niet tevreden, dan kun je <strong>binnen 14 dagen</strong> na je aankoop een <strong>volledige terugbetaling</strong> aanvragen, zonder vragen.</p>
        <p>Dit geldt voor alle betaalde formules:</p>
        <ul className="ml-4 list-disc space-y-1">
          <li>7-dagen Premium Pas (€3,99, eenmalige betaling)</li>
          <li>Maandelijks Premium-abonnement (€12/maand)</li>
          <li>Jaarlijks Premium-abonnement (€108/jaar)</li>
        </ul>
      </Section>

      <Section id="merchant" title="2. Wie de terugbetaling uitvoert">
        <p>Ons bestelproces wordt uitgevoerd door onze online wederverkoper <strong>Paddle.com</strong>, de Merchant of Record (officiële verkoper) voor al onze bestellingen. Paddle verzorgt betalingen, facturen, retouren en terugbetalingen. Terugbetalingen gaan naar het oorspronkelijke betaalmiddel; hoe snel het bedrag verschijnt, hangt af van je bank (meestal 5 tot 10 werkdagen).</p>
      </Section>

      <Section id="how" title="3. Een terugbetaling aanvragen">
        <p>Mail naar <Mail /> met het e-mailadres van je aankoop, of neem rechtstreeks contact op met Paddle via <Ext href="https://paddle.net">paddle.net</Ext>, waar je ook je ontvangstbewijs en bestelgegevens vindt.</p>
      </Section>

      <Section id="cancellation" title="4. Een abonnement opzeggen">
        <p>Je kunt een abonnement op elk moment opzeggen via je accountinstellingen. Opzeggen stopt toekomstige verlengingen; je behoudt Premium-toegang tot het einde van de betaalde periode. De 7-dagenpas wordt nooit verlengd.</p>
      </Section>

      <Section id="more" title="5. Meer informatie">
        <p>Zie onze <Link href="/nl/terms" className={L}>Gebruiksvoorwaarden</Link> en de <Ext href="https://www.paddle.com/legal/checkout-buyer-terms">kopersvoorwaarden van Paddle</Ext>. Dit beleid beperkt geen rechten die je hebt op grond van het toepasselijke consumentenrecht.</p>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { countries } from "@/lib/data";
import PageShell from "@/components/PageShell";
import { ContactCTA, CountriesSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "دول الاستقدام",
  description: `اطلب السير الذاتية المتاحة للاستقدام من ${countries.map(c => c.name).join("، ")} عبر واتساب شركة المنصة الذهبية للاستقدام.`
};

type SearchParams = Record<string, string | string[] | undefined>;

// Classify only this landing request. Never forward ad identifiers to WhatsApp.
function fromGoogleAds(params: SearchParams) {
  const taggedClick = ["gclid", "gbraid", "wbraid"].some(key => {
    const value = params[key];
    return typeof value === "string" && /^[A-Za-z0-9_-]{6,512}$/.test(value);
  });
  const { utm_source: source, utm_medium: medium } = params;
  return taggedClick || (typeof source === "string" && /^google$/i.test(source)
    && typeof medium === "string" && /^(cpc|ppc|paidsearch|paid_search)$/i.test(medium));
}

export default function CountriesPage({ searchParams }: { searchParams: SearchParams }) {
  const adLanding = fromGoogleAds(searchParams);
  return (
    <PageShell adLanding={adLanding}>
      <section className="relative bg-gradient-to-b from-ink-900 to-ink-950 pb-6 pt-32 text-center md:pb-10 md:pt-40">
        <div className="absolute inset-0 bg-gold-radial" />
        <div className="relative px-4">
          <h1 className="arabic-heading text-3xl font-black text-white md:text-5xl">دول الاستقدام</h1>
          <p className="mt-3 text-sm font-semibold text-gold-100 sm:text-lg">اختر الدولة لطلب السير الذاتية المتاحة عبر واتساب</p>
        </div>
      </section>
      <CountriesSection compact adLanding={adLanding} />
      <ContactCTA />
    </PageShell>
  );
}

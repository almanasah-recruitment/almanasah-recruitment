import type { Metadata } from "next";
import { countries } from "@/lib/data";
import PageShell from "@/components/PageShell";
import { ContactCTA, CountriesSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "دول الاستقدام",
  description: `اطلب السير الذاتية المتاحة للاستقدام من ${countries.map(c => c.name).join("، ")} عبر واتساب شركة المنصة الذهبية للاستقدام.`
};

export default function CountriesPage() {
  return (
    <PageShell countryPage>
      <section className="relative bg-gradient-to-b from-ink-900 to-ink-950 pb-6 pt-32 text-center md:pb-10 md:pt-40">
        <div className="absolute inset-0 bg-gold-radial" />
        <div className="relative px-4">
          <h1 className="arabic-heading text-3xl font-black text-white md:text-5xl">دول الاستقدام</h1>
          <p className="mt-3 text-sm font-semibold text-gold-100 sm:text-lg">اختر الدولة لطلب السير الذاتية المتاحة عبر واتساب</p>
        </div>
      </section>
      <CountriesSection compact />
      <ContactCTA />
    </PageShell>
  );
}

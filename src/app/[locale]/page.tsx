import { Sparkles } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SITE_URL } from "@/lib/site";
import { BreakdownCard } from "@/modules/overtime/components/BreakdownCard";
import { MonthlySummaryCard } from "@/modules/overtime/components/MonthlySummaryCard";
import { OvertimeClientShell } from "@/modules/overtime/components/OvertimeClientShell";
import { SalaryCard } from "@/modules/overtime/components/SalaryCard";
import { TurnsCard } from "@/modules/overtime/components/TurnsCard";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  setRequestLocale(locale);
  const t = await getTranslations("home");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: t("meta.title"),
        description: t("meta.description"),
        url: `${SITE_URL}/${locale}`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        inLanguage: locale,
      },
      {
        "@type": "Organization",
        name: "Overtime Calculator",
        url: SITE_URL,
        sameAs: [
          "https://github.com/anomalyco/overtime-calculator",
          "https://github.com/diegoquinfa/overtime-calculator",
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data is safe static content
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen pt-14">
        <section className="container mx-auto mb-8 px-4 md:mb-10">
          <div className="inline-flex items-center gap-2 bg-brand-tint border border-border px-3 py-1 mb-4">
            <Sparkles className="h-3 w-3 text-brand-soft" strokeWidth={1.5} />
            <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-brand-soft">
              {t("hero.badge")} <span className="fi fi-co"></span>
            </span>
          </div>
          <h1 className="text-display text-balance">{t("hero.heading")}</h1>
          <p className="text-body mt-3  text-pretty">{t("hero.description")}</p>
        </section>

        <section className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-start">
          <OvertimeClientShell>
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              <SalaryCard />
              <TurnsCard />
              <BreakdownCard />
            </div>

            <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
              <MonthlySummaryCard />
              <p className="mt-4 text-[12px] text-text-tertiary leading-relaxed px-1">
                {t("disclaimer")}
              </p>
            </aside>
          </OvertimeClientShell>
        </section>
      </main>
    </>
  );
}

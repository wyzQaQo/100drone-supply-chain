import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getMessages } from "next-intl/server";
import { MANUFACTURING_HUBS, SITE } from "@/lib/constants";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Headline } from "@/components/ui/Headline";
import { localizedProduct } from "@/lib/products-l10n";
import productsData from "@/data/products.json";
import { StructuredData } from "@/components/seo/StructuredData";
import { breadcrumbSchema, itemListSchema } from "@/lib/structured-data";
import { siteCopy } from "@/lib/site-l10n";

type Prod = {
  slug: string; model: string; series: string; name: string; subtitle: string;
  image: string; imageAlt: string; imageW: number; imageH: number;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // The `seo` namespace in src/i18n/messages/*.json already held translated
  // titles and descriptions, but this page passed English literals, so all six
  // locales rendered the same English metadata.
  const t = (await getMessages({ locale })) as { seo: Record<string, string> };
  return constructMetadata({
    locale,
    title: t.seo.supplyChainTitle,
    description: t.seo.supplyChainDesc,
    path: "/supply-chain",
  });
}

export default async function SupplyChainPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "supplyChain" });
  const pt = await getTranslations({ locale, namespace: "products" });
  const sc = siteCopy(locale);
  const products = productsData.products as Prod[];
  const cards = products.map((p) => localizedProduct(p, locale));

  return (
    <div className="pt-24 pb-16">
      {/* Each manufacturing hub is a real place with a distinct capability, so
          the page enumerates them as Place nodes. Without this the four cities
          were only prose, and an answer engine asked "where in China are drone
          carbon-fibre parts made" had no structured entity to quote. */}
      <StructuredData
        data={[
          itemListSchema({
            locale,
            path: "/supply-chain",
            name: sc.itemLists.manufacturingHubs,
            items: MANUFACTURING_HUBS.map((hub) => {
              const ck = hub.city.toLowerCase();
              return {
                "@type": "Place",
                "@id": `${SITE.url}/${locale === "en" ? "" : locale + "/"}supply-chain#${ck}`,
                name: `${hub.city}, ${sc.itemLists.china}`,
                description: t(`hubs.${ck}.description`),
                address: {
                  "@type": "PostalAddress",
                  addressLocality: hub.city,
                  addressCountry: "CN",
                },
                additionalProperty: {
                  "@type": "PropertyValue",
                  name: sc.itemLists.manufacturingSpecialty,
                  value: t(`hubs.${ck}.specialty`),
                },
              };
            }),
          }),
          breadcrumbSchema(locale, [
            { name: sc.crumbs.home, path: "" },
            { name: sc.crumbs.supplyChain, path: "/supply-chain" },
          ]),
        ]}
      />
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
            {t("eyebrow")}
          </span>
          <h1 className="mt-4 font-black text-3xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.02em] uppercase max-w-4xl">
            <Headline text={t("headline")} />
          </h1>
          <p className="mt-6 text-white/40 max-w-2xl text-lg leading-relaxed">
            {t("subtext")}
          </p>
        </div>

        {/* Hub cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {MANUFACTURING_HUBS.map((hub) => (
            <div
              key={hub.city}
              className="p-8 md:p-10 border border-white/[0.06] bg-white/[0.01] hover:border-[#00D4FF]/15 transition-all duration-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]" />
                <h2 className="font-bold text-2xl text-white/80">{hub.city}</h2>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#00D4FF]/40 mb-4">
                {t(`hubs.${hub.city.toLowerCase()}.specialty`)}
              </p>
              <p className="text-white/30 text-base leading-relaxed">
                {t(`hubs.${hub.city.toLowerCase()}.description`)}
              </p>
            </div>
          ))}
        </div>

        {/* Advantage summary */}
        <div className="border border-white/[0.06] bg-white/[0.01] p-8 md:p-12">
          <h2 className="font-bold text-xl text-white/70 mb-4">
            {t("advantage")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(["advantage1", "advantage2", "advantage3"] as const).map((key) => (
              <div key={key}>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/50 mb-2">
                  {t(`${key}.title`)}
                </h3>
                <p className="text-white/35 text-sm leading-relaxed">
                  {t(`${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Platforms grid. The supply-chain network sources these UAV platforms;
            linking them here restores the product listing on this page and gives
            each product route a second on-page entry point. */}
        <div className="cv-auto mt-24">
          <div className="mb-12">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
              {pt("eyebrow")}
            </span>
            <h2 className="mt-3 font-black text-2xl md:text-3xl lg:text-4xl leading-[1.05] tracking-[-0.02em] uppercase max-w-4xl">
              <Headline text={pt("headline")} />
            </h2>
            <p className="mt-5 text-white/40 max-w-2xl text-lg leading-relaxed">
              {pt("subtext")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="uav-card-container group border border-white/[0.06] bg-white/[0.01] hover:border-[#00D4FF]/25 hover:bg-white/[0.03] transition-all duration-300 flex flex-col"
              >
                <div className="relative bg-white/[0.02] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    width={p.imageW}
                    height={p.imageH}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[16/10] object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex flex-col gap-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/50">
                    {pt(`series.${p.series}`)} · {p.model}
                  </p>
                  <h3 className="font-bold text-lg text-white/80 group-hover:text-white transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-white/35 text-sm leading-snug">{p.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-16 border border-white/[0.06] bg-white/[0.01] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-bold text-xl text-white/70 mb-2">{pt("ctaTitle")}</h2>
              <p className="text-white/35 text-sm leading-relaxed max-w-xl">{pt("ctaBody")}</p>
            </div>
            <Link
              href="/contact"
              className="font-mono text-[11px] uppercase tracking-[0.15em] px-6 py-3 border border-[#00D4FF]/40 text-[#00D4FF] hover:bg-[#00D4FF]/10 transition-all whitespace-nowrap"
            >
              {pt("ctaButton")}
            </Link>
          </div>
        </div>

        {/* Sourcing sequence. The hub cards say where the factories are; this
            says what a buyer actually does with that, in the order they do it.
            It is also the section that lifts the page past the 300-word floor
            every locale sat below. */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-bold text-2xl text-white/70 mb-6">
              {t("sourcingTitle")}
            </h2>
            <p className="text-white/35 leading-relaxed mb-6">
              {t("sourcingLead")}
            </p>
            <ol className="space-y-4 text-white/35 leading-relaxed list-decimal list-inside">
              {[1, 2, 3, 4].map((n) => (
                <li key={n}>
                  <span className="text-white/60">{t(`sourcingStep${n}Title`)}</span>{" "}
                  {t(`sourcingStep${n}Body`)}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-bold text-2xl text-white/70 mb-6">
              {t("verifyTitle")}
            </h2>
            <p className="text-white/35 leading-relaxed mb-6">
              {t("verifyLead")}
            </p>
            <ul className="space-y-4 text-white/35 leading-relaxed list-disc list-inside">
              {[1, 2, 3, 4].map((n) => (
                <li key={n}>
                  <span className="text-white/60">{t(`verify${n}Title`)}</span>{" "}
                  {t(`verify${n}Body`)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

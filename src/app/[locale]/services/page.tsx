import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getMessages } from "next-intl/server";
import { SERVICES } from "@/lib/constants";
import { ServiceDetailClient } from "./ServiceDetailClient";
import { getTranslations } from "next-intl/server";
import { Headline } from "@/components/ui/Headline";
import { InlineLinkText } from "@/components/ui/InlineLinkText";
import { StructuredData } from "@/components/seo/StructuredData";
import {
  breadcrumbSchema,
  itemListSchema,
  serviceNodes,
} from "@/lib/structured-data";
import { siteCopy } from "@/lib/site-l10n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // The `seo` namespace in src/i18n/messages/*.json already held translated
  // titles and descriptions, but this page passed English literals, so all six
  // locales rendered the same English metadata.
  const t = (await getMessages({ locale })) as { seo: Record<string, string> };
  return constructMetadata({
    locale,
    title: t.seo.servicesTitle,
    description: t.seo.servicesDesc,
    path: "/services",
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  const sc = siteCopy(locale);

  return (
    <div className="pt-24 pb-16">
      <StructuredData
        data={[
          itemListSchema({
            locale,
            path: "/services",
            name: sc.itemLists.supplyChainServices,
            items: serviceNodes(locale),
          }),
          breadcrumbSchema(locale, [
            { name: sc.crumbs.home, path: "" },
            { name: sc.crumbs.services, path: "/services" },
          ]),
        ]}
      />
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
            {t("eyebrow")}
          </span>
          {/* H1 comes from the locale's message bundle: it used to be hard-coded
              English, so /es, /ru, /ar, /fr and /pt all served an English H1. */}
          <h1 className="mt-4 font-black text-3xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.02em] uppercase max-w-4xl">
            <Headline text={t("headline")} />
          </h1>
          <p className="mt-6 text-white/40 max-w-2xl text-lg leading-relaxed">
            <InlineLinkText text={t("subtext")} />
          </p>
        </div>

        {/* Service sections */}
        <div className="space-y-20">
          {SERVICES.map((service) => (
            <ServiceDetailClient key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
}

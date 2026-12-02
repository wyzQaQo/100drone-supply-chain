import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getMessages, getTranslations } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = (await getMessages({ locale })) as { legal: Record<string, string> };
  return constructMetadata({
    locale,
    title: m.legal.termsTitle,
    description: m.legal.termsMetaDesc,
    path: "/terms",
    noIndex: true,
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
          {t("eyebrow")}
        </span>
        <h1 className="mt-4 font-black text-3xl md:text-4xl leading-[1.05] tracking-[-0.02em] uppercase mb-8">
          {t("termsTitle")}
        </h1>
        <div className="prose prose-invert prose-p:text-white/40 prose-li:text-white/40 max-w-none space-y-4">
          <p>{t("termsIntro")}</p>
          <h2 className="font-bold text-lg text-white/70 mt-8">{t("termsUseTitle")}</h2>
          <p>{t("termsUseBody")}</p>
          <h2 className="font-bold text-lg text-white/70 mt-8">{t("termsIpTitle")}</h2>
          <p>{t("termsIpBody")}</p>
          <h2 className="font-bold text-lg text-white/70 mt-8">{t("termsLiabilityTitle")}</h2>
          <p>{t("termsLiabilityBody")}</p>
          <h2 className="font-bold text-lg text-white/70 mt-8">{t("termsContactTitle")}</h2>
          <p>{t("termsContactBody")}</p>
        </div>
      </div>
    </div>
  );
}

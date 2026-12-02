import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getMessages, getTranslations } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = (await getMessages({ locale })) as { legal: Record<string, string> };
  return constructMetadata({
    locale,
    title: m.legal.privacyTitle,
    description: m.legal.privacyMetaDesc,
    path: "/privacy-policy",
    noIndex: true,
  });
}

export default async function PrivacyPage({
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
          {t("privacyTitle")}
        </h1>
        <div className="prose prose-invert prose-p:text-white/40 prose-li:text-white/40 max-w-none space-y-4">
          <p>{t("privacyIntro")}</p>
          <h2 className="font-bold text-lg text-white/70 mt-8">{t("privacyCollectTitle")}</h2>
          <p>{t("privacyCollectBody")}</p>
          <h2 className="font-bold text-lg text-white/70 mt-8">{t("privacyUseTitle")}</h2>
          <p>{t("privacyUseBody")}</p>
          <h2 className="font-bold text-lg text-white/70 mt-8">{t("privacyContactTitle")}</h2>
          <p>{t("privacyContactBody")}</p>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getMessages } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { WhyChina } from "@/components/home/WhyChina";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SupplyChainProcess } from "@/components/home/SupplyChainProcess";
import { ClientTypes } from "@/components/home/ClientTypes";
import { OneContactCTA } from "@/components/home/OneContactCTA";
import { ContactCTA } from "@/components/home/ContactCTA";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  // Passing only the path fell back to the English SITE defaults on all six
  // locales. The translated homepage pair is already in the `seo` namespace.
  const t = (await getMessages({ locale })) as { seo: Record<string, string> };
  return constructMetadata({
    locale,
    title: t.seo.homeTitle,
    description: t.seo.homeDesc,
    path: "",
  });
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChina />
      <ServicesSection />
      <SupplyChainProcess />
      <ClientTypes />
      <OneContactCTA />
      <ContactCTA />
    </>
  );
}

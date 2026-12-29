import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getMessages } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { WhyChina } from "@/components/home/WhyChina";
import { FeaturedSystems } from "@/components/home/FeaturedSystems";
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
  const t = (await getMessages({ locale })) as { seo: Record<string, string> };
  return constructMetadata({
    locale,
    title: t.seo.homeTitle,
    description: t.seo.homeDesc,
    path: "",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Hero />
      <FeaturedSystems locale={locale} />
      <WhyChina />
      <ServicesSection />
      <SupplyChainProcess />
      <ClientTypes />
      <OneContactCTA />
      <ContactCTA />
    </>
  );
}

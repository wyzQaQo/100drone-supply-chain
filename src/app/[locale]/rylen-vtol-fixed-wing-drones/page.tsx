import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { ProductLanding } from "@/components/landing/ProductLanding";
import { LANDING_PAGES } from "@/data/landing";

const data = LANDING_PAGES["rylen-vtol-fixed-wing-drones"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return constructMetadata({
    locale,
    title: data.metaTitle,
    description: data.metaDescription,
    path: data.path,
  });
}

export default async function RylenLandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ProductLanding locale={locale} data={data} />;
}

import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { getMessages } from "next-intl/server";
import { ContactClient } from "./ContactClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // The `seo` namespace in src/i18n/messages/*.json already held translated
  // titles and descriptions, but this page passed English literals, so all six
  // locales rendered the same English metadata.
  const t = (await getMessages({ locale })) as { seo: Record<string, string> };
  return constructMetadata({
    locale,
    title: t.seo.contactTitle,
    description: t.seo.contactDesc,
    path: "/contact",
  });
}

export default function ContactPage() {
  return (
    <div className="pt-24 pb-16">
      <ContactClient />
    </div>
  );
}

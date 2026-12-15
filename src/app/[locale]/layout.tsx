import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { SITE } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StructuredData } from "@/components/seo/StructuredData";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import {
  organizationSchema,
  webSiteSchema,
  serviceCatalogSchema,
} from "@/lib/structured-data";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const LOCALE_NAMES: Record<string, string> = {
  en: "en_US",
  ru: "ru_RU",
  ar: "ar_SA",
  es: "es_ES",
  fr: "fr_FR",
  pt: "pt_BR",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const localeName = LOCALE_NAMES[locale] || "en_US";

  // No canonical here on purpose: a layout-level canonical is inherited by
  // every descendant route, which would make the whole site declare itself a
  // duplicate of one URL. Each page states its own canonical; this only sets
  // the base used to resolve relative URLs and the og:locale.
  return {
    metadataBase: new URL(SITE.url),
    openGraph: {
      locale: localeName,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ru" | "ar" | "es" | "fr" | "pt")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  // The document element belongs here, not in the root layout: only this
  // layout knows the locale, and <html lang> / dir have to change per locale.
  // Arabic previously rendered as lang="en" dir="ltr".
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-[#EAEAEA]">
        <div className="noise-overlay" />
        <NextIntlClientProvider messages={messages} locale={locale}>
          {/* Site-wide entity graph: Organization + WebSite + Service catalogue. */}
          <StructuredData
            data={[
              organizationSchema(locale),
              webSiteSchema(locale),
              serviceCatalogSchema(locale),
            ]}
          />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

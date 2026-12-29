import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { SITE } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StructuredData } from "@/components/seo/StructuredData";
import { QuickInquiryPopover } from "@/components/ui/QuickInquiryPopover";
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
  de: "de_DE",
  es: "es_ES",
  fr: "fr_FR",
  pt: "pt_BR",
  ar: "ar_SA",
  ru: "ru_RU",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const localeName = LOCALE_NAMES[locale] || "en_US";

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

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-[#EAEAEA]">
        {/* 纯 CSS 滚动进度指示条（Modern Web Guidance） */}
        <div className="scroll-progress-bar" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />
        <NextIntlClientProvider messages={messages} locale={locale}>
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
          <QuickInquiryPopover />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

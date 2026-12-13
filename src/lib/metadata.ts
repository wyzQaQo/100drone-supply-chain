import { Metadata } from "next";
import { SITE, SEO_KEYWORDS } from "./constants";
import { routing } from "@/i18n/routing";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  /** Current locale. Non-default locales are prefixed onto the canonical. */
  locale?: string;
}

/**
 * `localePrefix: "as-needed"` means English lives at `/services` while every
 * other locale lives at `/ru/services`, `/ar/services`, … A canonical that
 * drops the locale segment therefore points at a *different* document, and
 * every translated page declares itself a duplicate of the English one. The
 * prefix is rebuilt here from the routing config so it cannot drift.
 */
function localePath(locale: string | undefined, path: string): string {
  const loc = locale && routing.locales.includes(locale as never) ? locale : routing.defaultLocale;
  const prefix = loc === routing.defaultLocale ? "" : `/${loc}`;
  return `${prefix}${path}` || "/";
}

/** hreflang set for a path that is identical across locales, plus x-default -> English. */
function languageAlternates(path: string): Record<string, string> {
  const alts: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [l, `${SITE.url}${localePath(l, path)}`])
  );
  alts["x-default"] = `${SITE.url}${localePath(routing.defaultLocale, path)}`;
  return alts;
}

/**
 * Open Graph locale codes. `og:locale` was hardcoded to `en_US`, so a Russian
 * page told every social and AI crawler that read the OG block that it was the
 * English version — the one signal those crawlers trust over `<html lang>`.
 */
const OG_LOCALES: Record<string, string> = {
  en: "en_US",
  ru: "ru_RU",
  ar: "ar_AR",
  es: "es_ES",
  fr: "fr_FR",
  pt: "pt_PT",
};

/** Trim at a word boundary; Google truncates mid-word otherwise. */
function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s|,–—-]+$/, "");
}

const TITLE_MAX = 65;
const DESC_MAX = 165;

export function constructMetadata({
  title,
  description,
  path = "",
  ogImage = "/images/og-default.jpg",
  noIndex = false,
  locale,
}: SEOProps = {}): Metadata {
  // The `seo` strings in every catalog already end with "| 100UAV", and the
  // brand was appended again here, so 48 of 66 URLs ran to 67-100 characters
  // with the name twice. Append only when the title does not already carry it,
  // then clamp — the brand suffix is the first thing Google drops anyway.
  const fullTitle = !title
    ? `${SITE.name} — ${SITE.tagline}`
    : clamp(
        title.includes(SITE.name) ? title : `${title} | ${SITE.name}`,
        TITLE_MAX
      );
  const fullDescription = clamp(description || SITE.description, DESC_MAX);
  const url = `${SITE.url}${localePath(locale, path)}`;

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: SEO_KEYWORDS.join(", "),
    metadataBase: new URL(SITE.url),
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url,
      siteName: SITE.name,
      locale: OG_LOCALES[locale ?? routing.defaultLocale] ?? "en_US",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

/**
 * Metadata for a route that exists only under a slug (a blog article): the
 * canonical is the article itself, in its own locale, not the blog index.
 */
export function constructSlugMetadata({
  locale,
  prefix,
  slug,
  title,
  description,
  type = "website",
  publishedTime,
  ogImage,
}: {
  locale: string;
  prefix: string;
  slug: string;
  title: string;
  description: string;
  type?: "website" | "article";
  publishedTime?: string;
  ogImage?: string;
}): Metadata {
  const path = `${prefix}/${slug}`;
  const base = constructMetadata({ title, description, path, locale, ogImage });
  return {
    ...base,
    alternates: {
      canonical: `${SITE.url}${localePath(locale, path)}`,
      languages: languageAlternates(path),
    },
    openGraph: {
      ...base.openGraph,
      type,
      url: `${SITE.url}${localePath(locale, path)}`,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
  };
}

import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { BLOG_POSTS } from "@/data/blog";
import productsData from "@/data/products.json";
import { LANDING_PAGES } from "@/data/landing";

/**
 * Root sitemap for https://100uav.com (served at /sitemap.xml, the path
 * advertised by robots.txt).
 *
 * `localePrefix: "as-needed"` puts English at the bare path (`/services`) and
 * every other locale behind a prefix (`/ru/services`), so English entries are
 * unprefixed. Every entry carries the full hreflang set so crawlers merge the
 * six language variants of each URL.
 */
const LOCALES = ["en", "ru", "ar", "es", "fr", "pt"] as const;

const STATIC_PATHS: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/supply-chain", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
];

const BLOG_SLUGS = Object.keys(BLOG_POSTS);
const PRODUCT_SLUGS = (productsData.products as Array<{ slug: string }>).map((p) => p.slug);

/**
 * Keyword → page landing routes (see src/data/landing.ts). Each is a
 * standalone App Router route with its own canonical + hreflang set, so it
 * belongs in the sitemap exactly like a static page.
 */
const LANDING_PATHS = Object.values(LANDING_PAGES).map((p) => p.path);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const baseUrl = SITE.url;
  const entries: MetadataRoute.Sitemap = [];

  const href = (locale: string, path: string) =>
    `${baseUrl}${locale === "en" ? "" : `/${locale}`}${path}`;
  const alts = (path: string) =>
    Object.fromEntries(LOCALES.map((l) => [l, href(l, path)]));

  for (const locale of LOCALES) {
    for (const { path, changeFrequency, priority } of STATIC_PATHS) {
      entries.push({ url: href(locale, path), lastModified, changeFrequency, priority, alternates: { languages: alts(path) } });
    }
    for (const slug of BLOG_SLUGS) {
      const path = `/blog/${slug}`;
      entries.push({ url: href(locale, path), lastModified, changeFrequency: "monthly", priority: 0.7, alternates: { languages: alts(path) } });
    }
    for (const slug of PRODUCT_SLUGS) {
      const path = `/products/${slug}`;
      entries.push({ url: href(locale, path), lastModified, changeFrequency: "monthly", priority: 0.8, alternates: { languages: alts(path) } });
    }
    for (const path of LANDING_PATHS) {
      entries.push({ url: href(locale, path), lastModified, changeFrequency: "monthly", priority: 0.9, alternates: { languages: alts(path) } });
    }
  }

  return entries;
}

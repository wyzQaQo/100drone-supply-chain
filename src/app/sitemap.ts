import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import { BLOG_POSTS } from "@/lib/blog-posts";
import productsData from "@/data/products.json";

/**
 * 根级站点地图（/sitemap.xml），自动覆盖全部语种（en/de/es/fr/pt/ar/ru，不含 zh）、
 * 静态页、博客文章页及全部 UAV 平台/蓝海系留电源与风电光伏 NDT 载荷详情页，
 * 每条 URL 均附带完整双向 hreflang 与指向英文基准页的 x-default。
 */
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

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const baseUrl = SITE.url;
  const entries: MetadataRoute.Sitemap = [];

  const href = (locale: string, path: string) =>
    `${baseUrl}${locale === routing.defaultLocale ? "" : `/${locale}`}${path}` || `${baseUrl}/`;

  const alts = (path: string): Record<string, string> => {
    const map: Record<string, string> = Object.fromEntries(
      routing.locales.map((l) => [l, href(l, path)])
    );
    map["x-default"] = href(routing.defaultLocale, path);
    return map;
  };

  for (const locale of routing.locales) {
    for (const { path, changeFrequency, priority } of STATIC_PATHS) {
      entries.push({
        url: href(locale, path),
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages: alts(path) },
      });
    }
    for (const slug of BLOG_SLUGS) {
      const path = `/blog/${slug}`;
      entries.push({
        url: href(locale, path),
        lastModified: new Date(BLOG_POSTS[slug].date),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: alts(path) },
      });
    }
    for (const slug of PRODUCT_SLUGS) {
      const path = `/products/${slug}`;
      entries.push({
        url: href(locale, path),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages: alts(path) },
      });
    }
  }

  return entries;
}

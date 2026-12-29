import { Metadata } from "next";
import { SITE, SEO_KEYWORDS } from "./constants";
import { routing } from "@/i18n/routing";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  /** 当前语种；非默认语种将拼接为绝对路径前缀 */
  locale?: string;
}

/**
 * 基于 localePrefix: "as-needed" 构建规范路径：
 * 英文主站保持无前缀兼容（如 /products），其余语种带 /<locale> 前缀。
 */
function localePath(locale: string | undefined, path: string): string {
  const loc = locale && routing.locales.includes(locale as never) ? locale : routing.defaultLocale;
  const prefix = loc === routing.defaultLocale ? "" : `/${loc}`;
  return `${prefix}${path}` || "/";
}

/** 生成全语种双向 hreflang 绝对 HTTPS 链接集合，并附带指向英文基准页的 x-default */
function languageAlternates(path: string): Record<string, string> {
  const alts: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [l, `${SITE.url}${localePath(l, path)}`])
  );
  alts["x-default"] = `${SITE.url}${localePath(routing.defaultLocale, path)}`;
  return alts;
}

const OG_LOCALES: Record<string, string> = {
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
  fr: "fr_FR",
  pt: "pt_BR",
  ar: "ar_SA",
  ru: "ru_RU",
};

/** 严格对照 everyinfra/seo-skills markets.json 阈值 */
export const TITLE_LIMITS: Record<string, number> = {
  en: 60,
  de: 65,
  es: 60,
  fr: 60,
  pt: 60,
  ar: 60,
  ru: 55,
};

export const DESC_LIMITS: Record<string, number> = {
  en: 155,
  de: 150,
  es: 155,
  fr: 155,
  pt: 155,
  ar: 155,
  ru: 160,
};

/** 避免在词边界截断后留下悬空介词、冠词或未闭合括号 */
const DANGLING_TAIL_RE =
  /\s+(?:de|del|la|el|en|para|por|con|y|au|aux|du|des|le|les|pour|à|et|of|for|to|in|with|and|on|the|a|an|für|und|mit|der|die|das|in|im|zu|zum|zur|com|em|e|para|и|в|для|с|на)$/i;

/** 在词边界处安全截断，防止搜索引擎在词中或悬空介词处截断摘要 */
function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  let out = (space > max * 0.55 ? cut.slice(0, space) : cut).replace(/[\s|,–—:-]+$/, "");
  // 移除未闭合的左括号尾巴，例如 "(15 kg"
  const openIdx = out.lastIndexOf("(");
  if (openIdx !== -1 && out.indexOf(")", openIdx) === -1) {
    out = out.slice(0, openIdx).replace(/[\s|,–—:-]+$/, "");
  }
  while (DANGLING_TAIL_RE.test(out)) {
    out = out.replace(DANGLING_TAIL_RE, "").replace(/[\s|,–—:-]+$/, "");
  }
  return out;
}

/**
 * 从多个完整候选标题中按优先级挑选第一条严格满足当前语种 markets.json 字符上限的标题，
 * 避免长产品/文章标题被硬截成半句话或丢失品牌词。
 */
export function pickMetadataTitle(candidates: string[], locale?: string): string {
  const loc = locale && routing.locales.includes(locale as never) ? locale : routing.defaultLocale;
  const limit = TITLE_LIMITS[loc] ?? 60;
  for (const cand of candidates) {
    const trimmed = cand.trim();
    if (trimmed && trimmed.length <= limit) return trimmed;
  }
  return clamp(candidates[candidates.length - 1] ?? `${SITE.name} — ${SITE.tagline}`, limit);
}

export function constructMetadata({
  title,
  description,
  path = "",
  ogImage = "/images/og-default.jpg",
  noIndex = false,
  locale,
}: SEOProps = {}): Metadata {
  const loc = locale && routing.locales.includes(locale as never) ? locale : routing.defaultLocale;
  const titleMax = TITLE_LIMITS[loc] ?? 60;
  const descMax = DESC_LIMITS[loc] ?? 155;

  const fullTitle = !title
    ? clamp(`${SITE.name} — ${SITE.tagline}`, titleMax)
    : clamp(
        title.includes(SITE.name) ? title : `${title} | ${SITE.name}`,
        titleMax
      );
  const fullDescription = clamp(description || SITE.description, descMax);
  const url = `${SITE.url}${localePath(loc, path)}`;
  const ogUrl = ogImage.startsWith("http") ? ogImage : `${SITE.url}${ogImage}`;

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
      locale: OG_LOCALES[loc] ?? "en_US",
      type: "website",
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: [ogUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

/**
 * 详情页（产品/文章）元数据构造器：确保自引用规范链接与双向 hreflang 指向当前语种下的详情页本身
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

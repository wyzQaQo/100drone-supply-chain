import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

/**
 * Root-level robots.txt.
 *
 * The locale-scoped copy at app/[locale]/robots.ts only resolves under
 * /en/robots.txt, which crawlers never request. robots.txt is a root-only
 * file, so the declaration has to live at app/robots.ts. The locale copy is
 * removed to avoid two competing sources.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Bytespider",
  "Amazonbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/_next/"] },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}

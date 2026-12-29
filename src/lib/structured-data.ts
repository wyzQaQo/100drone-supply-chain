import { SITE, NAV_ITEMS } from "@/lib/constants";
import { siteCopy } from "@/lib/site-l10n";
import { routing } from "@/i18n/routing";

/**
 * JSON-LD builders for 100UAV.
 *
 * The site shipped with no structured data at all, so answer engines had to
 * infer the business model from prose. These builders describe the entity
 * (Organization + WebSite), the service catalogue (Service + OfferCatalog),
 * and the page-level breadcrumbs, which is the minimum for an AI system to
 * answer "who is this company and what do they sell" without guessing.
 */

const BASE_URL = SITE.url;

/**
 * Absolute URL for a locale + path under `localePrefix: "as-needed"`.
 *
 * English lives at `/services`, not `/en/services` — the latter 307-redirects.
 * Every @id and url below was built as `${BASE_URL}/${locale}${path}`, so the
 * entire JSON-LD graph on English pages pointed at redirecting URLs. A graph
 * whose node identities are redirects is a graph an answer engine has to
 * resolve before it can merge, so the prefix is rebuilt here instead.
 */
function localeUrl(locale: string, path = ""): string {
  const prefix = locale === "en" ? "" : `/${locale}`;
  return `${BASE_URL}${prefix}${path}` || BASE_URL;
}

export interface Crumb {
  name: string;
  path: string;
}

export function organizationSchema(locale = "en"): object {
  const o = siteCopy(locale).org;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: SITE.name,
    alternateName: "100 UAV",
    url: BASE_URL,
    description: o.description,
    foundingDate: String(SITE.foundingYear),
    email: SITE.email,
    telephone: SITE.whatsappDisplay,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.email,
        telephone: SITE.whatsappDisplay,
        url: `${BASE_URL}/contact`,
        availableLanguage: [...routing.locales],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Shenzhen",
      addressRegion: "Guangdong",
      addressCountry: "CN",
    },
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
    knowsAbout: o.knowsAbout,
    slogan: o.slogan,
  };
}

export function webSiteSchema(locale: string): object {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    // Locale-scoped: url and inLanguage differ per locale, so a single shared
    // @id would declare four different documents to be the same entity.
    "@id": `${localeUrl(locale)}#website`,
    url: localeUrl(locale),
    name: SITE.name,
    description: siteCopy(locale).org.description,
    inLanguage: locale,
    publisher: { "@id": `${BASE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${localeUrl(locale, "/blog")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export interface ServiceOffering {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}

/**
 * The five supply-chain services. Kept here rather than in constants.ts
 * because the copy is tuned for machine extraction (each description is a
 * standalone sentence stating what the service does and who it is for).
 */
export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    name: "Drone Component Sourcing",
    description:
      "Sourcing of UAV components — flight controllers, ESCs, motors, propellers, batteries, and connectors — from vetted Shenzhen and Guangdong factories, with consolidated shipping and pre-shipment inspection.",
    path: "/services",
    serviceType: "UAV component sourcing",
  },
  {
    name: "UAV Engineering Support",
    description:
      "Engineering support for drone programs including airframe design review, bill-of-materials rationalisation, component substitution, and prototype iteration with Chinese manufacturing partners.",
    path: "/services",
    serviceType: "UAV engineering support",
  },
  {
    name: "Supply Chain Management",
    description:
      "End-to-end UAV supply chain management covering supplier qualification, purchase order consolidation, production scheduling, and export documentation for drone manufacturers outside China.",
    path: "/supply-chain",
    serviceType: "UAV supply chain management",
  },
  {
    name: "Quality Control and Inspection",
    description:
      "Pre-shipment quality control for drone components, including incoming inspection, functional testing, and defect reporting before goods leave China.",
    path: "/services",
    serviceType: "UAV quality control",
  },
  {
    name: "China Sourcing Representation",
    description:
      "Acting as a single on-the-ground contact in China for international drone companies that need factory visits, price negotiation, and supplier relationship management without opening a local office.",
    path: "/services",
    serviceType: "China sourcing representation",
  },
];

export function serviceCatalogSchema(locale: string): object {
  const sc = siteCopy(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${localeUrl(locale, "/services")}#service`,
    name: sc.serviceCatalog.name,
    description: sc.serviceCatalog.description,
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: { "@type": "Place", name: "Worldwide" },
    serviceType: sc.serviceOfferings[0]?.serviceType ?? "UAV supply chain services",
    url: localeUrl(locale, "/services"),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: sc.serviceCatalog.catalogName,
      itemListElement: SERVICE_OFFERINGS.map((service, i) => {
        const so = sc.serviceOfferings[i];
        return {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: so?.name ?? service.name,
            description: so?.description ?? service.description,
            serviceType: so?.serviceType ?? service.serviceType,
            url: localeUrl(locale, service.path),
            provider: { "@id": `${BASE_URL}/#organization` },
          },
        };
      }),
    },
  };
}

export function breadcrumbSchema(locale: string, crumbs: Crumb[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: localeUrl(locale, crumb.path),
    })),
  };
}

/**
 * BlogPosting for the blog article routes. Author is the organization rather
 * than a fabricated person — Google's guidance requires the author to be a
 * real, verifiable entity.
 */
export function blogPostingSchema(input: {
  locale: string;
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}): object {
  const url = localeUrl(input.locale, `/blog/${input.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: input.locale,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@id": `${BASE_URL}/#organization` },
    publisher: { "@id": `${BASE_URL}/#organization` },
    ...(input.image ? { image: `${BASE_URL}${input.image}` } : {}),
  };
}

/**
 * Product node for a platform detail page. Price is intentionally absent:
 * every platform is quoted on enquiry, so the offer states availability and a
 * free-text price note rather than a fabricated number.
 */
export function productSchema(input: {
  locale: string;
  slug: string;
  name: string;
  model: string;
  category: string;
  description: string;
  image?: string;
}): object {
  const url = localeUrl(input.locale, `/products/${input.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: `${input.name} (${input.model})`,
    sku: input.model,
    description: input.description,
    category: input.category,
    brand: { "@type": "Brand", name: SITE.name },
    url,
    ...(input.image ? { image: `${BASE_URL}${input.image}` } : {}),
    offers: {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      seller: { "@id": `${BASE_URL}/#organization` },
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        description: siteCopy(input.locale).serviceCatalog.priceNote,
      },
    },
  };
}

/**
 * ItemList for a hub page.
 *
 * The site-wide Service graph in the layout names the five offerings once, on
 * every page, which tells an answer engine what the company does but not which
 * of those things *this* page is about. An ItemList on /services and
 * /supply-chain makes the page's own contents enumerable and gives each child
 * a stable @id the article and breadcrumb graphs can point at.
 *
 * `items` are already-built schema nodes (Service, Place, …) so the list does
 * not have to know what kind of thing it is listing.
 */
export function itemListSchema(input: {
  locale: string;
  path: string;
  name: string;
  items: object[];
}): object {
  const url = localeUrl(input.locale, input.path);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#itemlist`,
    name: input.name,
    url,
    numberOfItems: input.items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: input.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item,
    })),
  };
}

/** The five offerings as standalone Service nodes, for use inside an ItemList. */
export function serviceNodes(locale: string): object[] {
  const sc = siteCopy(locale);
  return SERVICE_OFFERINGS.map((service, i) => {
    const so = sc.serviceOfferings[i];
    return {
      "@type": "Service",
      "@id": `${localeUrl(locale, service.path)}#${service.serviceType.replace(/\s+/g, "-")}`,
      name: so?.name ?? service.name,
      description: so?.description ?? service.description,
      serviceType: so?.serviceType ?? service.serviceType,
      url: localeUrl(locale, service.path),
      provider: { "@id": `${BASE_URL}/#organization` },
      areaServed: { "@type": "Place", name: "Worldwide" },
    };
  });
}

export function faqSchema(
  items: Array<{ question: string; answer: string }>
): object | null {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Convenience list of nav paths, used by the llms.txt generator and sitemap. */
export const SITE_PATHS = NAV_ITEMS.map((item) => item.href);

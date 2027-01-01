import { SITE, NAV_ITEMS } from "@/lib/constants";
import { siteCopy } from "@/lib/site-l10n";
import { routing } from "@/i18n/routing";

/**
 * JSON-LD builders for 100UAV — positioned as a vertically integrated
 * direct OEM/ODM industrial UAV and payload manufacturer.
 */

const BASE_URL = SITE.url;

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
 * The five direct in-house manufacturing capabilities of 100UAV.
 */
export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    name: "Avionics, Power & Harness Production",
    description:
      "In-house SMT PCBA assembly, custom aerospace PTFE/silicone wire harnesses, 400–800 V DC tethered power electronics, and high-discharge battery pack integration with 100% AOI and burn-in testing.",
    path: "/services",
    serviceType: "UAV avionics and power manufacturing",
  },
  {
    name: "5-Axis CNC & Composite Airframes",
    description:
      "Direct factory 5-axis CNC machining of 7075-T6 aluminum and titanium hardware alongside autoclave-cured carbon-fiber and epoxy-foam industrial UAV airframes verified by CMM.",
    path: "/services",
    serviceType: "UAV CNC and composite airframe manufacturing",
  },
  {
    name: "Payload & NDT System Integration",
    description:
      "In-house mechanical, electrical, and firmware integration of radiometric 640×512 thermal gimbals, airborne ultrasonic thickness (UT) NDT probes, and stabilized mission payloads.",
    path: "/services",
    serviceType: "UAV payload and NDT integration",
  },
  {
    name: "Ground Support & Tether Stations",
    description:
      "In-house fabrication of 6 kW to 40 kW DC tethered UAV ground power stations, automated fiber-optic tether reels, rugged ground control consoles, and launch rails.",
    path: "/supply-chain",
    serviceType: "UAV ground support equipment manufacturing",
  },
  {
    name: "OEM/ODM Engineering & Flight QA",
    description:
      "End-to-end OEM/ODM drone manufacturing from DFM drawing review and EVT prototyping through ISO 9001 serial production, full-load burn-in, acceptance flight testing, and direct export dispatch.",
    path: "/services",
    serviceType: "OEM ODM UAV manufacturing",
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
    serviceType:
      sc.serviceOfferings[0]?.serviceType ?? "Industrial UAV OEM manufacturing",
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
    manufacturer: { "@id": `${BASE_URL}/#organization` },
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

export const SITE_PATHS = NAV_ITEMS.map((item) => item.href);

import en from "@/content/site/en.json";
import ar from "@/content/site/ar.json";
import es from "@/content/site/es.json";
import fr from "@/content/site/fr.json";
import pt from "@/content/site/pt.json";
import ru from "@/content/site/ru.json";

/**
 * Localized site copy for the strings that live in code rather than in the
 * next-intl bundles: breadcrumb labels, category labels/descriptions, the
 * JSON-LD Organization/Service catalogue, and manufacturing-hub JSON-LD.
 *
 * English is the reference shape (imported from the same file the translator
 * consumed), and every missing locale key falls back to it, so the build can
 * never break on a sparse translation.
 */
export interface SiteCategory {
  name?: string;
  label: string;
  desc: string;
}

export interface SiteCopy {
  crumbs: Record<string, string>;
  categories: Record<string, SiteCategory>;
  serviceOfferings: Array<{ name: string; description: string; serviceType: string }>;
  org: { description: string; slogan: string; knowsAbout: string[] };
  serviceCatalog: { name: string; description: string; catalogName: string; priceNote: string };
  itemLists: Record<string, string>;
  location: string;
}

const enCopy = en as unknown as SiteCopy;

const LOCALES: Record<string, SiteCopy> = {
  ar: ar as unknown as SiteCopy,
  es: es as unknown as SiteCopy,
  fr: fr as unknown as SiteCopy,
  pt: pt as unknown as SiteCopy,
  ru: ru as unknown as SiteCopy,
};

export function siteCopy(locale: string): SiteCopy {
  if (locale === "en") return enCopy;
  return LOCALES[locale] ?? enCopy;
}

export { enCopy };

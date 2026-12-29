import en from "@/content/site/en.json";
import de from "@/content/site/de.json";
import ar from "@/content/site/ar.json";
import es from "@/content/site/es.json";
import fr from "@/content/site/fr.json";
import pt from "@/content/site/pt.json";
import ru from "@/content/site/ru.json";

/**
 * 站点级结构化本地化文案（面包屑、品类标签、JSON-LD 组织与服务目录）。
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
  de: de as unknown as SiteCopy,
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

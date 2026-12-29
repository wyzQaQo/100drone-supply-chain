import productsData from "@/data/products.json";
import de from "@/content/products/de.json";
import ar from "@/content/products/ar.json";
import es from "@/content/products/es.json";
import fr from "@/content/products/fr.json";
import pt from "@/content/products/pt.json";
import ru from "@/content/products/ru.json";

/**
 * 按语种叠加产品本地化文案：以英文 src/data/products.json 为主数据源（slug/model/image），
 * 各语种 JSON 覆盖翻译后的规格、描述、应用场景与语义化 alt。
 */
const CONTENT: Record<string, Record<string, Record<string, unknown>>> = {
  de,
  ar,
  es,
  fr,
  pt,
  ru,
};

const TEXT_FIELDS = [
  "subtitle", "summary", "blurb", "imageAlt", "figcaption", "selection", "note",
] as const;

export function localizedProduct<T extends { slug: string }>(product: T, locale: string): T {
  const over = CONTENT[locale]?.[product.slug];
  if (!over) return product;
  const merged = { ...product } as Record<string, unknown>;
  for (const f of TEXT_FIELDS) {
    if (typeof over[f] === "string" && over[f]) merged[f] = over[f];
  }
  if (Array.isArray(over.specs) && over.specs.length) merged.specs = over.specs;
  if (Array.isArray(over.applications) && over.applications.length) merged.applications = over.applications;
  if (Array.isArray(over.dataFlags) && over.dataFlags.length) merged.dataFlags = over.dataFlags;
  return merged as T;
}

export { productsData };

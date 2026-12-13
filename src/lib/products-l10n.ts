import productsData from "@/data/products.json";
import ar from "@/content/products/ar.json";
import es from "@/content/products/es.json";
import fr from "@/content/products/fr.json";
import pt from "@/content/products/pt.json";
import ru from "@/content/products/ru.json";

/**
 * Per-locale product content produced by the Codex translation pass.
 *
 * Mirrors the verified blog pattern (`localizedPost`): the English
 * `src/data/products.json` stays the single source of truth for identifiers
 * (slug/model/name/series/image) and every locale overlays only its translated
 * prose fields. A product missing from a locale file falls back to English, so
 * a sparse translation can never break a build.
 */
const CONTENT: Record<string, Record<string, Record<string, unknown>>> = {
  ar, es, fr, pt, ru,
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

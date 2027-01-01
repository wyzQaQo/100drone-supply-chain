import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { constructSlugMetadata, pickMetadataTitle } from "@/lib/metadata";
import { StructuredData } from "@/components/seo/StructuredData";
import { productSchema, breadcrumbSchema } from "@/lib/structured-data";
import { SITE } from "@/lib/constants";
import { localizedProduct } from "@/lib/products-l10n";
import { siteCopy } from "@/lib/site-l10n";
import productsData from "@/data/products.json";
import { InlineLinkText, stripInlineLinks } from "@/components/ui/InlineLinkText";

type Prod = {
  slug: string; model: string; series: string; name: string; subtitle: string;
  summary: string; blurb: string; image: string; imageAlt: string; imageW: number; imageH: number;
  figcaption: string; specs: { label: string; value: string }[]; applications: string[];
  selection: string; dataFlags: string[]; note: string;
};
type Cat = { slug: string; name: string; label: string; desc: string; count: number };

const PRODUCTS = productsData.products as Prod[];
const CATEGORIES = productsData.categories as Cat[];

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const raw = PRODUCTS.find((x) => x.slug === slug);
  if (!raw) return {};
  const p = localizedProduct(raw, locale);
  const sc = siteCopy(locale);
  const cat = CATEGORIES.find((c) => c.slug === p.series);
  const seriesLabel = sc.categories[p.series]?.label ?? (cat ? cat.label : stripInlineLinks(p.subtitle));
  const title = pickMetadataTitle(
    [
      `${p.name} (${p.model}) — ${stripInlineLinks(p.subtitle)} | ${SITE.name}`,
      `${p.name} — ${stripInlineLinks(p.subtitle)} | ${SITE.name}`,
      `${p.name} (${p.model}) — ${seriesLabel} | ${SITE.name}`,
      `${p.name} — ${seriesLabel} | ${SITE.name}`,
      `${p.name} (${p.model}) | ${SITE.name}`,
    ],
    locale
  );
  return constructSlugMetadata({
    locale,
    prefix: "/products",
    slug: p.slug,
    title,
    description: stripInlineLinks(p.blurb),
    ogImage: `${SITE.url}${p.image}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const raw = PRODUCTS.find((x) => x.slug === slug);
  if (!raw) notFound();
  const p = localizedProduct(raw, locale);

  const t = await getTranslations({ locale, namespace: "products" });
  const sc = siteCopy(locale);
  const cat = CATEGORIES.find((c) => c.slug === p.series);
  const related = PRODUCTS.filter((x) => x.series === p.series && x.slug !== p.slug)
    .slice(0, 3)
    .map((r) => localizedProduct(r, locale));
  const seriesLabel = sc.categories[p.series]?.label ?? (cat ? cat.label : stripInlineLinks(p.subtitle));

  return (
    <div className="pt-24 pb-16">
      <StructuredData
        data={[
          productSchema({
            locale,
            slug: p.slug,
            name: p.name,
            model: p.model,
            category: seriesLabel,
            description: stripInlineLinks(p.blurb),
            image: p.image,
          }),
          breadcrumbSchema(locale, [
            { name: sc.crumbs.home, path: "" },
            { name: sc.crumbs.products, path: "/products" },
            { name: seriesLabel, path: `/products?cat=${p.series}` },
            { name: `${p.name} (${p.model})`, path: `/products/${p.slug}` },
          ]),
        ]}
      />
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/30 mb-8 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#00D4FF] transition-colors">{sc.crumbs.home}</Link>
          <span className="text-white/15">/</span>
          <Link href="/products" className="hover:text-[#00D4FF] transition-colors">{t("eyebrow")}</Link>
          <span className="text-white/15">/</span>
          <Link href={`/products?cat=${p.series}`} className="hover:text-[#00D4FF] transition-colors">{seriesLabel}</Link>
          <span className="text-white/15">/</span>
          <span className="text-white/50">{p.name}</span>
        </nav>

        {/* Hero: image + summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <figure className="border border-white/[0.06] bg-white/[0.02] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image}
              alt={p.imageAlt}
              width={p.imageW}
              height={p.imageH}
              loading="eager"
              decoding="async"
              className="w-full aspect-[4/3] object-cover"
            />
            {p.figcaption && (
              <figcaption className="px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-white/30">
                {p.figcaption}
              </figcaption>
            )}
          </figure>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
              {seriesLabel} · {p.model}
            </p>
            <h1 className="mt-3 font-black text-3xl md:text-5xl leading-[1.05] tracking-[-0.02em] uppercase">
              {p.name}
            </h1>
            <p className="mt-2 text-white/45 text-lg"><InlineLinkText text={p.subtitle} /></p>
            <p className="mt-6 text-white/40 leading-relaxed"><InlineLinkText text={p.summary} /></p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="font-mono text-[11px] uppercase tracking-[0.15em] px-6 py-3 bg-[#00D4FF] text-[#0A0A0A] hover:bg-[#00D4FF]/90 transition-all"
              >
                {t("requestQuote")}
              </Link>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.15em] px-6 py-3 border border-white/15 text-white/70 hover:border-[#25D366]/60 hover:text-[#25D366] transition-all"
              >
                WhatsApp · {SITE.whatsappDisplay}
              </a>
            </div>

            {p.note && (
              <p className="mt-6 border-s-2 border-amber-400/50 ps-4 text-amber-200/70 text-sm leading-relaxed">
                <InlineLinkText text={p.note} />
              </p>
            )}
          </div>
        </div>

        {/* Specifications */}
        {p.specs.length > 0 && (
          <section className="cv-auto mt-16">
            <h2 className="font-bold text-2xl text-white/75 mb-6">{t("specs")}</h2>
            <div className="overflow-x-auto border border-white/[0.06]">
              <table className="w-full text-sm">
                <tbody>
                  {p.specs.map((s, i) => (
                    <tr key={i} className={i % 2 ? "bg-white/[0.02]" : ""}>
                      <th className="w-1/3 px-5 py-3 text-start font-medium text-white/50 align-top">
                        {s.label}
                      </th>
                      <td className="px-5 py-3 text-white/75">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Applications */}
        {p.applications.length > 0 && (
          <section className="mt-14">
            <h2 className="font-bold text-2xl text-white/75 mb-4">{t("applications")}</h2>
            <ul className="space-y-2 text-white/40 leading-relaxed list-disc list-inside max-w-3xl">
              {p.applications.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Selection guide */}
        {p.selection && (
          <section className="mt-14 max-w-3xl">
            <h2 className="font-bold text-xl text-white/70 mb-3">{t("selection")}</h2>
            <p className="text-white/35 leading-relaxed"><InlineLinkText text={p.selection} /></p>
          </section>
        )}

        {/* Source data flags */}
        {p.dataFlags.length > 0 && (
          <section className="mt-10 max-w-3xl border border-amber-400/20 bg-amber-400/[0.03] p-5">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-300/70 mb-2">
              {t("sourceNote")}
            </h2>
            <ul className="space-y-2 text-sm text-amber-100/60 leading-relaxed list-disc list-inside">
              {p.dataFlags.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className="cv-auto mt-16">
            <h2 className="font-bold text-xl text-white/70 mb-6">{t("related")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/products/${r.slug}`}
                  className="uav-card-container group border border-white/[0.06] bg-white/[0.01] hover:border-[#00D4FF]/25 transition-all duration-300"
                >
                  <div className="bg-white/[0.02] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={r.image}
                      alt={r.imageAlt}
                      width={r.imageW}
                      height={r.imageH}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[16/10] object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/50">{r.model}</p>
                    <h3 className="mt-1 font-semibold text-white/75 group-hover:text-white transition-colors">{r.name}</h3>
                    <p className="text-white/30 text-xs mt-1">{stripInlineLinks(r.subtitle)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="mt-16 border border-white/[0.06] bg-white/[0.01] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-xl text-white/70 mb-2">{t("ctaTitle")}</h2>
            <p className="text-white/35 text-sm leading-relaxed max-w-xl"><InlineLinkText text={t("ctaBody")} /></p>
          </div>
          <Link
            href="/contact"
            className="font-mono text-[11px] uppercase tracking-[0.15em] px-6 py-3 border border-[#00D4FF]/40 text-[#00D4FF] hover:bg-[#00D4FF]/10 transition-all whitespace-nowrap"
          >
            {t("ctaButton")}
          </Link>
        </section>
      </div>
    </div>
  );
}

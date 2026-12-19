import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Headline } from "@/components/ui/Headline";
import { StructuredData } from "@/components/seo/StructuredData";
import {
  itemListSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/lib/structured-data";
import { localizedProduct } from "@/lib/products-l10n";
import { siteCopy } from "@/lib/site-l10n";
import productsData from "@/data/products.json";
import type { LandingPageData } from "@/data/landing";

type Prod = {
  slug: string;
  model: string;
  series: string;
  name: string;
  subtitle: string;
  summary: string;
  blurb: string;
  image: string;
  imageAlt: string;
  imageW: number;
  imageH: number;
  specs: { label: string; value: string }[];
};

const ALL = productsData.products as Prod[];

/**
 * Values must come from the published spec sheet, never invented. The label
 * is matched on the English source product (labels are stable identifiers),
 * then the value is read from the localized product at the same index, so a
 * translated specs array can never drift off the row it belongs to.
 */
function specValue(enP: Prod, locP: Prod, label: string): string {
  const idx = enP.specs.findIndex((s) => s.label.trim() === label.trim());
  if (idx < 0) return "—";
  return locP.specs[idx]?.value ?? enP.specs[idx].value ?? "—";
}

export async function ProductLanding({
  locale,
  data,
}: {
  locale: string;
  data: LandingPageData;
}) {
  const t = await getTranslations({ locale, namespace: "products" });
  const sc = siteCopy(locale);

  const enProducts = data.products
    .map((slug) => ALL.find((p) => p.slug === slug))
    .filter((p): p is Prod => Boolean(p));
  const products = enProducts.map((p) => localizedProduct(p, locale));

  return (
    <div className="pt-24 pb-16">
      <StructuredData
        data={[
          itemListSchema({
            locale,
            path: data.path,
            name: data.keyword,
            items: products.map((p) => ({
              "@type": "Product",
              name: `${p.name} (${p.model})`,
              sku: p.model,
              description: p.blurb,
              category: p.subtitle,
            })),
          }),
          breadcrumbSchema(locale, [
            { name: sc.crumbs.home, path: "" },
            { name: sc.crumbs.products, path: "/products" },
            { name: data.headline, path: data.path },
          ]),
          faqSchema(
            data.faq.map((f) => ({ question: f.q, answer: f.a }))
          ),
        ]}
      />
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
            {data.eyebrow}
          </span>
          <h1 className="mt-4 font-black text-3xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.02em] uppercase max-w-4xl">
            <Headline text={data.headline} />
          </h1>
          <p className="mt-6 text-white/40 max-w-2xl text-lg leading-relaxed">
            {data.intro}
          </p>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          {data.sections.map((s) => (
            <div
              key={s.heading}
              className="border border-white/[0.06] bg-white/[0.01] p-8"
            >
              <h2 className="font-bold text-xl text-white/75 mb-3">
                {s.heading}
              </h2>
              {s.body && (
                <p className="text-white/35 text-sm leading-relaxed">{s.body}</p>
              )}
              {s.bullets && (
                <ul className="mt-4 space-y-2">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-white/35 text-sm leading-relaxed flex gap-2"
                    >
                      <span className="text-[#00D4FF]/50 shrink-0">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Spec comparison table (values read live from products.json specs) */}
        <section className="mb-16">
          <h2 className="font-bold text-2xl text-white/75 mb-6">
            {data.tableTitle}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/50 px-4 py-3 border-b border-white/10">
                    {t("specs")}
                  </th>
                  {products.map((p) => (
                    <th
                      key={p.slug}
                      className="text-left font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/50 px-4 py-3 border-b border-white/10"
                    >
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.specRows.map((label, i) => (
                  <tr key={label} className={i % 2 ? "bg-white/[0.02]" : ""}>
                    <td className="px-4 py-3 text-white/45 border-b border-white/[0.06]">
                      {label}
                    </td>
                    {products.map((p, i) => (
                      <td
                        key={p.slug}
                        className="px-4 py-3 text-white/70 border-b border-white/[0.06]"
                      >
                        {specValue(enProducts[i], p, label)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.tableNote && (
            <p className="mt-4 text-white/30 text-sm leading-relaxed">
              {data.tableNote}
            </p>
          )}
        </section>

        {/* Product cards */}
        <section className="mb-16">
          <h2 className="font-bold text-2xl text-white/75 mb-6">
            {t("applications")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="group border border-white/[0.06] bg-white/[0.01] hover:border-[#00D4FF]/25 hover:bg-white/[0.03] transition-all duration-300 flex flex-col"
              >
                <div className="relative bg-white/[0.02] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    width={p.imageW}
                    height={p.imageH}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-52 object-contain p-3 transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex flex-col gap-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/50">
                    {t(`series.${p.series}`)} · {p.model}
                  </p>
                  <h3 className="font-bold text-lg text-white/80 group-hover:text-white transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-white/35 text-sm leading-snug">
                    {p.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        {data.faq.length > 0 && (
          <section className="mb-16">
            <h2 className="font-bold text-2xl text-white/75 mb-6">FAQ</h2>
            <div className="space-y-4">
              {data.faq.map((f) => (
                <div
                  key={f.q}
                  className="border border-white/[0.06] bg-white/[0.01] p-6"
                >
                  <h3 className="font-bold text-white/75 mb-2">{f.q}</h3>
                  <p className="text-white/35 text-sm leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <div className="border border-white/[0.06] bg-white/[0.01] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-xl text-white/70 mb-2">
              {t("ctaTitle")}
            </h2>
            <p className="text-white/35 text-sm leading-relaxed max-w-xl">
              {t("ctaBody")}
            </p>
          </div>
          <Link
            href="/contact"
            className="font-mono text-[11px] uppercase tracking-[0.15em] px-6 py-3 border border-[#00D4FF]/40 text-[#00D4FF] hover:bg-[#00D4FF]/10 transition-all whitespace-nowrap"
          >
            {t("ctaButton")}
          </Link>
        </div>
      </div>
    </div>
  );
}

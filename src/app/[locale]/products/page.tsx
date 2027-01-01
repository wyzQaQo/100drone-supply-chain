import type { Metadata } from "next";
import { getTranslations, getMessages } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { constructMetadata } from "@/lib/metadata";
import { StructuredData } from "@/components/seo/StructuredData";
import { breadcrumbSchema, itemListSchema } from "@/lib/structured-data";
import { Headline } from "@/components/ui/Headline";
import { InlineLinkText, stripInlineLinks } from "@/components/ui/InlineLinkText";
import { localizedProduct } from "@/lib/products-l10n";
import { siteCopy } from "@/lib/site-l10n";
import productsData from "@/data/products.json";

type Cat = { slug: string; name: string; label: string; desc: string; count: number };
type Prod = {
  slug: string; model: string; series: string; name: string; subtitle: string;
  summary: string; blurb: string; image: string; imageAlt: string; imageW: number; imageH: number;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = (await getMessages({ locale })) as { seo: Record<string, string> };
  return constructMetadata({
    locale,
    title: t.seo.productsTitle,
    description: t.seo.productsDesc,
    path: "/products",
  });
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ cat?: string }>;
}) {
  const { locale } = await params;
  const { cat } = await searchParams;
  const t = await getTranslations({ locale, namespace: "products" });
  const sc = siteCopy(locale);

  const baseCategories = productsData.categories as Cat[];
  const categories = baseCategories.map((c) => ({
    ...c,
    ...(sc.categories[c.slug] ?? {}),
  })) as Cat[];
  const products = productsData.products as Prod[];
  const active = cat && categories.some((c) => c.slug === cat) ? cat : null;
  const shown = active ? products.filter((p) => p.series === active) : products;
  const cards = shown.map((p) => localizedProduct(p, locale));

  return (
    <div className="pt-24 pb-16">
      <StructuredData
        data={[
          itemListSchema({
            locale,
            path: "/products",
            name: sc.itemLists.uavPlatforms,
            items: shown.map((p) => {
              const lp = localizedProduct(p, locale);
              return {
                "@type": "Product",
                name: `${p.name} (${p.model})`,
                sku: p.model,
                description: lp.blurb,
                category: stripInlineLinks(lp.subtitle),
              };
            }),
          }),
          breadcrumbSchema(locale, [
            { name: sc.crumbs.home, path: "" },
            { name: sc.crumbs.products, path: "/products" },
          ]),
        ]}
      />
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
            {t("eyebrow")}
          </span>
          <h1 className="mt-4 font-black text-3xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.02em] uppercase max-w-4xl">
            <Headline text={t("headline")} />
          </h1>
          <p className="mt-6 text-white/40 max-w-2xl text-lg leading-relaxed"><InlineLinkText text={t("subtext")} /></p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          <Link
            href="/products"
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
              !active
                ? "border-[#00D4FF]/50 bg-[#00D4FF]/10 text-[#00D4FF]"
                : "border-white/15 text-white/60 hover:border-white/40"
            }`}
          >
            {t("all")} ({products.length})
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?cat=${c.slug}`}
              className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
                active === c.slug
                  ? "border-[#00D4FF]/50 bg-[#00D4FF]/10 text-[#00D4FF]"
                  : "border-white/15 text-white/60 hover:border-white/40"
              }`}
            >
              {c.label} ({c.count})
            </Link>
          ))}
        </div>

        {/* Series intro when filtered */}
        {active && (
          <p className="mb-8 max-w-3xl text-white/35 leading-relaxed">
            {categories.find((c) => c.slug === active)?.desc}
          </p>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((p) => (
            <div
              key={p.slug}
              className="uav-card-container group border border-white/[0.06] bg-white/[0.01] hover:border-[#00D4FF]/25 hover:bg-white/[0.03] transition-all duration-300 flex flex-col"
            >
              <Link href={`/products/${p.slug}`} className="flex flex-col flex-1">
                <div className="relative bg-white/[0.02] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    width={p.imageW}
                    height={p.imageH}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[16/10] object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 pb-0 flex flex-col gap-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/50">
                    {t(`series.${p.series}`)} · {p.model}
                  </p>
                  <h2 className="uav-card-title font-bold text-lg text-white/80 group-hover:text-white transition-colors">
                    {p.name}
                  </h2>
                </div>
              </Link>
              <p className="px-5 pb-5 pt-1 text-white/35 text-sm leading-snug">
                <InlineLinkText text={p.subtitle} />
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 border border-white/[0.06] bg-white/[0.01] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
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
        </div>
      </div>
    </div>
  );
}

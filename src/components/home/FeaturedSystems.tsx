import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { localizedProduct } from "@/lib/products-l10n";
import productsData from "@/data/products.json";
import { Headline } from "@/components/ui/Headline";
import { InlineLinkText, stripInlineLinks } from "@/components/ui/InlineLinkText";

type Prod = {
  slug: string;
  model: string;
  series: string;
  name: string;
  subtitle: string;
  blurb: string;
  image: string;
  imageAlt: string;
  imageW: number;
  imageH: number;
  specs: Array<{ label: string; value: string }>;
};

const FEATURED_SLUGS = [
  "tether-gps-100f",
  "offshore-ndt-ut10",
  "solar-ir-dual640",
] as const;

/**
 * 首页蓝海工业无人机解决方案精选区：
 * 突出展示工业系留供电与光纤通信系统、海上风电超声波 NDT 载荷及光伏/风电双光测温吊舱，
 * 并内置现代 Web 特性（content-visibility、container-type、原生 details 平滑展开）。
 */
export async function FeaturedSystems({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "featuredSystems" });
  const pt = await getTranslations({ locale, namespace: "products" });
  const allProducts = productsData.products as Prod[];
  const featured = FEATURED_SLUGS.map((slug) =>
    allProducts.find((p) => p.slug === slug)
  )
    .filter((p): p is Prod => Boolean(p))
    .map((p) => localizedProduct(p, locale));

  const faqItems = t.raw("faq") as Array<{ q: string; a: string }>;

  return (
    <section className="cv-auto relative py-24 md:py-32 border-t border-white/[0.04]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
              {t("eyebrow")}
            </span>
            <h2 className="mt-4 font-black text-3xl md:text-5xl leading-[1.05] tracking-[-0.02em] uppercase max-w-3xl">
              <Headline text={t("headline")} />
            </h2>
            <p className="mt-4 text-white/45 max-w-2xl text-base md:text-lg leading-relaxed">
              <InlineLinkText text={t("subtext")} />
            </p>
          </div>
          <Link
            href="/products"
            className="font-mono text-[11px] uppercase tracking-[0.15em] px-5 py-2.5 border border-[#00D4FF]/40 text-[#00D4FF] hover:bg-[#00D4FF]/10 transition-colors self-start md:self-auto whitespace-nowrap"
          >
            {t("viewAll")} ({allProducts.length})
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <div
              key={p.slug}
              className="uav-card-container group border border-white/[0.08] bg-white/[0.015] hover:border-[#00D4FF]/35 hover:bg-white/[0.03] transition-all duration-300 flex flex-col"
            >
              <Link href={`/products/${p.slug}`} className="flex flex-col flex-1">
                <div className="relative bg-white/[0.03] overflow-hidden border-b border-white/[0.05]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    width={p.imageW}
                    height={p.imageH}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 pb-0 flex flex-col flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/70">
                    {pt(`series.${p.series}`)} · {p.model}
                  </p>
                  <h3 className="uav-card-title mt-2 font-bold text-lg text-white/90 group-hover:text-[#00D4FF] transition-colors">
                    {p.name}
                  </h3>
                </div>
              </Link>
              <div className="px-6 pt-1 pb-6 flex flex-col flex-1">
                <p className="text-white/50 text-sm leading-snug">
                  <InlineLinkText text={p.subtitle} />
                </p>
                <p className="mt-3 text-white/35 text-xs leading-relaxed flex-1">
                  {stripInlineLinks(p.blurb)}
                </p>
                <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#00D4FF]/70 group-hover:text-[#00D4FF]">
                  <span>{t("inspectSpecs")}</span>
                  <span aria-hidden="true">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 原生 details + interpolate-size: allow-keywords 工程选型速查 */}
        {faqItems.length > 0 && (
          <div className="mt-14 border border-white/[0.06] bg-white/[0.01] p-6 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00D4FF]/60 mb-4">
              {t("faqEyebrow")}
            </p>
            <div className="divide-y divide-white/[0.06]">
              {faqItems.map((item) => (
                <details key={item.q} className="mwg-details group py-4">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-sm md:text-base text-white/80 hover:text-white transition-colors">
                    <span>{item.q}</span>
                    <span className="font-mono text-[#00D4FF]/70 text-lg leading-none transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="pt-3 text-sm text-white/45 leading-relaxed max-w-4xl">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

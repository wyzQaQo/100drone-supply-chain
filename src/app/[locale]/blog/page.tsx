import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { constructMetadata } from "@/lib/metadata";
import { getMessages } from "next-intl/server";
import { formatDate } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import { Headline } from "@/components/ui/Headline";
import { InlineLinkText, stripInlineLinks } from "@/components/ui/InlineLinkText";
import { BLOG_POSTS, localizedPost, localizedTag } from "@/lib/blog-posts";

function ArrowRight({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // The `seo` namespace in src/i18n/messages/*.json already held translated
  // titles and descriptions, but this page passed English literals, so all six
  // locales rendered the same English metadata.
  const t = (await getMessages({ locale })) as { seo: Record<string, string> };
  return constructMetadata({
    locale,
    title: t.seo.blogTitle,
    description: t.seo.blogDesc,
    path: "/blog",
  });
}

// Card titles and excerpts come from the same table the article route
// uses, so the index and the article can never disagree about a headline.
const POSTS = Object.values(BLOG_POSTS);

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
            {t("eyebrow")}
          </span>
          <h1 className="mt-4 font-black text-3xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.02em] uppercase max-w-4xl">
            <Headline text={t("headline")} />
          </h1>
          <p className="mt-6 text-white/40 max-w-xl text-lg leading-relaxed">
            <InlineLinkText text={t("indexSubtext")} />
          </p>
          <p className="mt-4 text-white/40 max-w-xl text-base leading-relaxed">
            <InlineLinkText text={t("subtext")} />
          </p>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured post (spans 2) */}
          <Link
            href={`/blog/${POSTS[0].slug}`}
            className="group md:col-span-2 lg:col-span-2 row-span-2 p-8 md:p-10 border border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03] hover:border-[#00D4FF]/15 transition-all duration-500 flex flex-col justify-end"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#00D4FF]/40">
                {localizedTag(POSTS[0].tags[0], locale)}
              </span>
              <span className="text-white/15">/</span>
              <span className="font-mono text-[10px] text-white/25">
                {formatDate(POSTS[0].date, locale)}
              </span>
            </div>
            <h2 className="font-bold text-2xl md:text-3xl text-white/70 group-hover:text-white transition-colors leading-tight">
              {localizedPost(POSTS[0], locale).title}
            </h2>
            <p className="mt-4 text-white/30 text-base leading-relaxed max-w-2xl">
              {stripInlineLinks(localizedPost(POSTS[0], locale).excerpt)}
            </p>
            <div className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/40 group-hover:text-[#00D4FF]/70 transition-colors">
              {t("readArticle")} <ArrowRight size={12} />
            </div>
          </Link>

          {/* Remaining posts */}
          {POSTS.slice(1).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group p-6 md:p-8 border border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03] hover:border-[#00D4FF]/15 transition-all duration-500 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#00D4FF]/40">
                  {localizedTag(post.tags[0], locale)}
                </span>
                <span className="text-white/15">/</span>
                <span className="font-mono text-[10px] text-white/25">
                  {formatDate(post.date, locale)}
                </span>
              </div>
              <h2 className="font-bold text-lg text-white/60 group-hover:text-white transition-colors leading-tight">
                {localizedPost(post, locale).title}
              </h2>
              <p className="mt-2 text-white/25 text-sm leading-relaxed line-clamp-3">
                {stripInlineLinks(localizedPost(post, locale).excerpt)}
              </p>
              <div className="mt-auto pt-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/30 group-hover:text-[#00D4FF]/60 transition-colors">
                {t("read")} <ArrowRight size={10} />
              </div>
            </Link>
          ))}
        </div>

        {/* The index carried 265 words — card titles and dates only, which gives
            a crawler nothing to rank. This section states what the blog covers
            and who it is written for, and gives the five articles a topical
            frame rather than leaving them as bare links. */}
        <section className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-black text-xl md:text-2xl uppercase tracking-[-0.01em] text-white/80 mb-5">
              {t("topicsTitle")}
            </h2>
            <p className="text-white/40 leading-relaxed mb-5">
              {t("topicsLead")}
            </p>
            <ul className="space-y-3">
              {(t.raw("topics") as string[]).map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/40 leading-relaxed">
                  <span className="text-[#00D4FF]/50 mt-0.5">+</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-black text-xl md:text-2xl uppercase tracking-[-0.01em] text-white/80 mb-5">
              {t("startTitle")}
            </h2>
            <p className="text-white/40 leading-relaxed mb-5">
              {t("startLead")}
            </p>
            <ol className="space-y-4">
              {(t.raw("start") as { n: string; title: string; body: string }[]).map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="font-mono text-[10px] text-[#00D4FF]/50 pt-1 shrink-0">{s.n}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-white/70 mb-1">{s.title}</h3>
                    <p className="text-sm text-white/35 leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}

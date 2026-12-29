"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "@/i18n/routing";
import { ArrowRight } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { Headline } from "@/components/ui/Headline";

export function OneContactCTA() {
  const ref = useRef<HTMLElement>(null);
  const t = useTranslations("oneContact");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.5]);

  return (
    <section ref={ref} className="cv-auto relative py-24 md:py-36 border-t border-white/[0.04] overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,212,255,0.03)_0%,_transparent_70%)]" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <motion.div
          style={{ scale, opacity }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* ASCII decoration */}
          <div className="font-mono text-[10px] text-[#00D4FF]/20 tracking-[0.3em] mb-8">
            + + + + + + + + + + + + +
          </div>

          <h2 className="font-black text-4xl md:text-6xl lg:text-7xl leading-[0.9] tracking-[-0.03em] uppercase">
            <Headline text={t("heroHeadline")} />
          </h2>

          <p className="mt-8 max-w-2xl mx-auto text-white/30 text-lg leading-relaxed">
            {t("heroSubtext")}
          </p>

          {/* Value props */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {(t.raw("props") as { title: string; desc: string }[]).map((item) => (
              <div key={item.title} className="p-5 border border-white/[0.05] bg-white/[0.01]">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#00D4FF]/50 mb-2">
                  {item.title}
                </h3>
                <p className="text-white/25 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-10 py-4 bg-[#00D4FF] text-[#0A0A0A] font-bold text-sm uppercase tracking-[0.15em] hover:bg-[#00D4FF]/90 transition-all"
            >
              {t("cta")}
              <ArrowRight
                size={18}
                weight="bold"
                className="group-hover:translate-x-1.5 transition-transform"
              />
            </Link>
          </div>

          <div className="font-mono text-[10px] text-[#00D4FF]/20 tracking-[0.3em] mt-10">
            + + + + + + + + + + + + +
          </div>
        </motion.div>
      </div>
    </section>
  );
}

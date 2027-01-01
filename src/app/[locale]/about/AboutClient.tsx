"use client";

import { motion } from "motion/react";
import { STATS } from "@/lib/constants";
import { useTranslations } from "next-intl";
import { Headline } from "@/components/ui/Headline";
import { InlineLinkText } from "@/components/ui/InlineLinkText";

const STAT_KEYS = ["suppliers", "components", "countries", "delivery"];

export function AboutClient() {
  const t = useTranslations("about");
  const ts = useTranslations("stats");
  return (
    <div className="max-w-[1400px] mx-auto px-6">
      {/* Header */}
      <div className="mb-20">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60">
          {t("eyebrow")}
        </span>
        <h1 className="mt-4 font-black text-3xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.02em] uppercase max-w-4xl">
          <Headline text={t("headline")} />
        </h1>
      </div>

      {/* Mission */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-bold text-xl text-white/70 mb-4">{t("mission")}</h2>
          <p className="text-white/40 text-base leading-relaxed">
            <InlineLinkText text={t("missionText1")} />
          </p>
          <p className="text-white/40 text-base leading-relaxed mt-4">
            <InlineLinkText text={t("missionText2")} />
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="font-bold text-xl text-white/70 mb-4">{t("difference")}</h2>
          <ul className="space-y-4">
            {(t.raw("differenceItems") as string[]).map((item) => (
              <li key={item} className="flex items-start gap-3 text-white/40">
                <span className="text-[#00D4FF]/50 mt-1">+</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-8 border border-white/[0.06] bg-white/[0.01]"
          >
            <div className="font-black text-4xl text-[#00D4FF] tracking-tighter">
              {stat.value}
              <span className="text-white/30">{stat.suffix}</span>
            </div>
            <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white/30">
              {ts(STAT_KEYS[i])}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Team note */}
      <div className="border border-white/[0.06] bg-white/[0.01] p-8 md:p-12">
        <h2 className="font-bold text-xl text-white/70 mb-4">{t("team")}</h2>
        <p className="text-white/40 text-base leading-relaxed max-w-3xl">
          {t("teamText")}
        </p>
      </div>

      {/* The page carried 205 words — under the threshold where a page reads as a
          real company profile rather than a placeholder. These two sections say
          who we work with and how an engagement actually runs. */}
      <section className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-bold text-xl text-white/70 mb-4">{t("clientsTitle")}</h2>
          <p className="text-white/40 text-base leading-relaxed mb-5">
            {t("clientsLead")}
          </p>
          <ul className="space-y-3">
            {(t.raw("clients") as string[]).map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/40 leading-relaxed">
                <span className="text-[#00D4FF]/50 mt-0.5">+</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-xl text-white/70 mb-4">{t("processTitle")}</h2>
          <p className="text-white/40 text-base leading-relaxed mb-5">
            <InlineLinkText text={t("processLead")} />
          </p>
          <ol className="space-y-5">
            {(t.raw("process") as { step: string; title: string; body: string }[]).map((s) => (
              <li key={s.step} className="flex gap-4">
                <span className="font-mono text-[10px] text-[#00D4FF]/50 pt-1 shrink-0">{s.step}</span>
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
  );
}

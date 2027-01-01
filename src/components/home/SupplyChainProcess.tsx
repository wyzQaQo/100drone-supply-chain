"use client";

import { useRef } from "react";
import { motion, useScroll, useInView } from "motion/react";
import { useTranslations } from "next-intl";
import { Headline } from "@/components/ui/Headline";
import { InlineLinkText } from "@/components/ui/InlineLinkText";

const STEPS = [
  {
    number: "01",
    title: "DFM & Spec Review",
    description:
      "Send us your CAD models, payload budget, and operating envelope. Our factory engineers review manufacturability and lock tolerances.",
    details: ["CAD & GD&T feasibility review", "Material & layup selection", "Target build schedule"],
  },
  {
    number: "02",
    title: "Tooling & EVT Prototype",
    description:
      "We cut CNC fixtures and composite molds directly in-house and build functional engineering samples for rapid bench validation.",
    details: ["In-house CNC & mold tooling", "Carbon airframe & harness build", "Functional EVT prototype"],
  },
  {
    number: "03",
    title: "Validation & Flight Test",
    description:
      "Every prototype undergoes CMM dimensional verification, full-load power stress testing, and flight qualification against your acceptance plan.",
    details: ["CMM & AOI first-article check", "Load & thermal stress testing", "Flight qualification report"],
  },
  {
    number: "04",
    title: "Serial Production & QC",
    description:
      "Controlled ISO 9001 production across our composites, CNC, and avionics workshops with continuous in-process SPC and 100% burn-in.",
    details: ["Lot & prepreg traceability", "In-process SPC monitoring", "100% power & telemetry burn-in"],
  },
  {
    number: "05",
    title: "Factory Acceptance & Dispatch",
    description:
      "Each unit ships with signed flight-acceptance logs, material certificates, custom export crating, and direct factory delivery worldwide.",
    details: ["Signed flight-acceptance log", "Export compliance & crating", "Direct global factory dispatch"],
  },
];

export function SupplyChainProcess() {
  const ref = useRef<HTMLElement>(null);
  const t = useTranslations("process");
  useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={ref} className="cv-auto relative py-24 md:py-32 border-t border-white/[0.04]">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00D4FF]/60"
          >
            {t("eyebrow")}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 font-black text-3xl md:text-5xl leading-[1.05] tracking-[-0.02em] uppercase max-w-3xl"
          >
            <Headline text={t("headline")} />
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-white/40 max-w-xl text-lg"
          >
            <InlineLinkText text={t("subtext")} />
          </motion.p>
        </div>

        {/* Process steps - vertical timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.06] -translate-x-1/2" />

          <div className="space-y-16">
            {STEPS.map((step, i) => (
              <StepCard key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, index }: { step: (typeof STEPS)[0]; index: number }) {
  const t = useTranslations("process");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Timeline dot */}
      <div className="absolute left-6 md:left-1/2 top-0 w-3 h-3 rounded-full bg-[#0A0A0A] border-2 border-[#00D4FF]/40 -translate-x-1/2 z-10" />

      {/* Content */}
      <div className={`md:w-1/2 pl-16 md:pl-0 ${isEven ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
        <span className="font-mono text-[11px] text-[#00D4FF]/40 tracking-[0.2em]">
          {step.number}
        </span>
        <h3 className="mt-2 font-bold text-xl text-white/80">
          {t(`steps.${index}.title`)}
        </h3>
        <p className="mt-3 text-white/40 text-sm leading-relaxed max-w-sm md:ml-auto">
          {t(`steps.${index}.desc`)}
        </p>
        <ul className={`mt-4 space-y-1.5 ${isEven ? "md:flex md:flex-col md:items-end" : ""}`}>
          {(t.raw(`steps.${index}.details`) as string[]).map((d) => (
            <li key={d} className="flex items-center gap-2 text-white/25 text-xs">
              {!isEven && <span className="text-[#00D4FF]/30">+</span>}
              {d}
              {isEven && <span className="text-[#00D4FF]/30">+</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="md:w-1/2" />
    </motion.div>
  );
}

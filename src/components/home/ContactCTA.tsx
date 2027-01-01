"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Envelope, WhatsappLogo } from "@phosphor-icons/react";
import { SITE } from "@/lib/constants";
import { useTranslations } from "next-intl";
import { Headline } from "@/components/ui/Headline";
import { InlineLinkText } from "@/components/ui/InlineLinkText";

export function ContactCTA() {
  const ref = useRef<HTMLElement>(null);
  const t = useTranslations("contactHome");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  return (
    <section ref={ref} className="cv-auto relative py-24 md:py-32 border-t border-white/[0.04] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(0,212,255,0.04)_0%,_transparent_70%)]" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div>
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
              className="mt-4 font-black text-3xl md:text-5xl leading-[1.05] tracking-[-0.02em] uppercase"
            >
              <Headline text={t("headline")} />
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-6 text-white/40 text-lg leading-relaxed max-w-md"
            >
              <InlineLinkText text={t("subtext")} />
            </motion.p>

            {/* Contact methods */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3 border border-white/[0.08] hover:border-[#00D4FF]/30 hover:bg-white/[0.02] transition-all group"
              >
                <Envelope size={16} className="text-[#00D4FF]/50 group-hover:text-[#00D4FF] transition-colors" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/50 group-hover:text-white transition-colors">
                  {SITE.email}
                </span>
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 border border-white/[0.08] hover:border-[#4AF626]/30 hover:bg-white/[0.02] transition-all group"
              >
                <WhatsappLogo size={16} weight="fill" className="text-[#25D366]" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/50 group-hover:text-white transition-colors">
                  {t("whatsapp")} · {SITE.whatsappDisplay}
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right: Quick form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 border border-white/[0.06] bg-white/[0.01]"
          >
            <h3 className="font-bold text-lg tracking-tight text-white/70 mb-6">
              {t("form_title")}
            </h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30 block mb-2">
                  {t("name")}
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  className="w-full bg-transparent border border-white/[0.08] px-4 py-3 text-sm text-white/70 focus:border-[#00D4FF]/40 focus:outline-none transition-colors placeholder:text-white/20"
                  placeholder={t("namePlaceholder")}
                />
              </div>

              <div>
                <label className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30 block mb-2">
                  {t("email")}
                </label>
                <input
                  type="email"
                  required
                  className="w-full bg-transparent border border-white/[0.08] px-4 py-3 text-sm text-white/70 focus:border-[#00D4FF]/40 focus:outline-none transition-colors placeholder:text-white/20"
                  placeholder={t("emailPlaceholder")}
                />
              </div>

              <div>
                <label className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30 block mb-2">
                  {t("message")}
                </label>
                <textarea
                  rows={4}
                  required
                  minLength={10}
                  className="w-full bg-transparent border border-white/[0.08] px-4 py-3 text-sm text-white/70 focus:border-[#00D4FF]/40 focus:outline-none transition-colors placeholder:text-white/20 resize-y"
                  placeholder={t("messagePlaceholder")}
                />
              </div>

              <p className="form-invalid-hint text-xs text-[#E61919]" role="alert">
                <InlineLinkText text={t("validationError")} />
              </p>

              {submitted && (
                <p className="text-xs text-[#4AF626] border border-[#4AF626]/30 bg-[#4AF626]/10 px-3.5 py-2.5">
                  {t("submittedNotice")} ({SITE.email})
                </p>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#00D4FF] text-[#0A0A0A] font-bold text-sm uppercase tracking-[0.1em] hover:bg-[#00D4FF]/90 transition-all group"
              >
                {t("submit")}
                <ArrowRight size={16} weight="bold" className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

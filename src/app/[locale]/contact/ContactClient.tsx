"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Envelope, WhatsappLogo, MapPin, ArrowRight } from "@phosphor-icons/react";
import { SITE } from "@/lib/constants";
import { useTranslations } from "next-intl";
import { Headline } from "@/components/ui/Headline";
import { InlineLinkText } from "@/components/ui/InlineLinkText";

export function ContactClient() {
  const t = useTranslations("contact");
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
          <InlineLinkText text={t("subtext")} />
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-3 p-8 md:p-10 border border-white/[0.06] bg-white/[0.01]"
        >
          <h2 className="font-bold text-xl text-white/70 mb-8">{t("formTitle")}</h2>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                  {t("company")}
                </label>
                <input
                  type="text"
                  className="w-full bg-transparent border border-white/[0.08] px-4 py-3 text-sm text-white/70 focus:border-[#00D4FF]/40 focus:outline-none transition-colors placeholder:text-white/20"
                  placeholder={t("companyPlaceholder")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                  {t("phoneWhatsapp")}
                </label>
                <input
                  type="tel"
                  className="w-full bg-transparent border border-white/[0.08] px-4 py-3 text-sm text-white/70 focus:border-[#00D4FF]/40 focus:outline-none transition-colors placeholder:text-white/20"
                  placeholder={SITE.whatsappDisplay}
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30 block mb-2">
                {t("serviceNeeded")}
              </label>
              <select className="w-full bg-[#0A0A0A] border border-white/[0.08] px-4 py-3 text-sm text-white/60 focus:border-[#00D4FF]/40 focus:outline-none transition-colors">
                <option>{t("selectService")}</option>
                <option>{t("serviceComponents")}</option>
                <option>{t("serviceMechanical")}</option>
                <option>{t("servicePayload")}</option>
                <option>{t("serviceGround")}</option>
                <option>{t("serviceSupplierQual")}</option>
                <option>{t("serviceMultiple")}</option>
              </select>
            </div>

            <div>
              <label className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30 block mb-2">
                {t("projectDetails")}
              </label>
              <textarea
                rows={6}
                required
                minLength={10}
                className="w-full bg-transparent border border-white/[0.08] px-4 py-3 text-sm text-white/70 focus:border-[#00D4FF]/40 focus:outline-none transition-colors placeholder:text-white/20 resize-y"
                placeholder={t("projectPlaceholder")}
              />
            </div>

            <p className="form-invalid-hint text-xs text-[#E61919]" role="alert">
              <InlineLinkText text={t("validationError")} />
            </p>

            {submitted && (
              <p className="text-xs text-[#4AF626] border border-[#4AF626]/30 bg-[#4AF626]/10 px-4 py-3">
                {t("submittedNotice")} ({SITE.email} · {SITE.whatsappDisplay})
              </p>
            )}

            <button
              type="submit"
              className="flex items-center gap-3 px-8 py-4 bg-[#00D4FF] text-[#0A0A0A] font-bold text-sm uppercase tracking-[0.15em] hover:bg-[#00D4FF]/90 transition-all group"
            >
              {t("submitRfq")}
              <ArrowRight size={18} weight="bold" className="group-hover:translate-x-1.5 transition-transform" />
            </button>
          </form>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Contact info */}
          <div className="p-8 border border-white/[0.06] bg-white/[0.01] space-y-6">
            <h3 className="font-bold text-lg text-white/70 mb-2">{t("reachUs")}</h3>

            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 text-white/40 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-white/[0.08] group-hover:border-[#00D4FF]/30 transition-colors shrink-0">
                <Envelope size={18} className="text-white/30 group-hover:text-[#00D4FF] transition-colors" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/25">{t("emailLabel")}</div>
                <div className="text-sm mt-0.5 text-white/80">{SITE.email}</div>
              </div>
            </a>

            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white/40 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-white/[0.08] group-hover:border-[#25D366]/40 transition-colors shrink-0">
                <WhatsappLogo size={18} weight="fill" className="text-[#25D366]" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/25">{t("whatsappLabel")}</div>
                <div className="text-sm mt-0.5 text-white/80">
                  {t("chatWithUs")} · {SITE.whatsappDisplay}
                </div>
              </div>
            </a>

            <div className="flex items-start gap-3 text-white/30">
              <div className="w-10 h-10 flex items-center justify-center border border-white/[0.08] shrink-0">
                <MapPin size={18} className="text-white/20" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/25">{t("locationLabel")}</div>
                <div className="text-sm mt-0.5 text-white/60">{SITE.location}</div>
              </div>
            </div>
          </div>

          {/* Response time */}
          <div className="p-8 border border-[#00D4FF]/10 bg-[#00D4FF]/[0.02]">
            <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#00D4FF]/40 mb-3">
              {t("responseTime")}
            </div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#4AF626] animate-terminal-blink" />
              <span className="font-mono text-[10px] text-[#4AF626]/70 tracking-[0.1em] uppercase">
                {t("within24")}
              </span>
            </div>
            <p className="text-white/35 text-sm leading-relaxed">
              <InlineLinkText text={t("responseBody")} />
            </p>
          </div>
        </motion.div>
      </div>

      <section className="cv-auto mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <h2 className="font-black text-xl md:text-2xl uppercase tracking-[-0.01em] text-white/80 mb-6">
            {t("rfqTitle")}
          </h2>
          <p className="text-white/40 leading-relaxed mb-5">
            <InlineLinkText text={t("rfqLead")} />
          </p>
          <ul className="space-y-3">
            {(t.raw("rfqItems") as string[]).map((item) => (
              <li key={item} className="flex gap-3 text-sm text-white/40 leading-relaxed">
                <span className="mt-2 w-1 h-1 rounded-full bg-[#00D4FF]/60 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-black text-xl md:text-2xl uppercase tracking-[-0.01em] text-white/80 mb-6">
            {t("processTitle")}
          </h2>
          <p className="text-white/40 leading-relaxed mb-5">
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

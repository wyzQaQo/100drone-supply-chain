"use client";

import { Link } from "@/i18n/routing";
import { Envelope, WhatsappLogo, MapPin } from "@phosphor-icons/react";
import { SITE, NAV_ITEMS, SERVICES } from "@/lib/constants";
import { useTranslations } from "next-intl";

const NAV_KEY: Record<string, string> = {
  "/products": "products",
  "/services": "services",
  "/supply-chain": "supplyChain",
  "/about": "about",
  "/blog": "blog",
  "/contact": "contact",
};

export function Footer() {
  const tf = useTranslations("footer");
  const tn = useTranslations("nav");
  return (
    <footer className="border-t border-white/[0.06] bg-[#0A0A0A]">
      {/* Hazard stripe */}
      <div className="hazard-line" />

      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <span className="font-black text-2xl tracking-tighter">
                100
                <span className="text-[#00D4FF]">UAV</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              {tf("blurb")}
            </p>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#4AF626]">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#4AF626] mr-1.5 animate-terminal-blink" />
                {tf("operational")}
              </span>
              <span className="text-white/20 text-xs">|</span>
              <span className="font-mono text-[10px] text-white/30">
                {tf("est")} {SITE.foundingYear}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-4">
              {tf("navigate")}
            </p>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/50 text-sm hover:text-[#00D4FF] transition-colors"
                  >
                    {tn(NAV_KEY[item.href])}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-4">
              {tf("servicesHeading")}
            </p>
            <ul className="space-y-3">
              {SERVICES.map((s, i) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-white/50 text-sm hover:text-[#00D4FF] transition-colors"
                  >
                    {(tf.raw("services") as string[])[i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-4">
              {tf("contactHeading")}
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-white/50 text-sm hover:text-[#00D4FF] transition-colors flex items-center gap-2"
                >
                  <Envelope size={14} className="text-white/30" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 text-sm hover:text-[#00D4FF] transition-colors flex items-center gap-2"
                >
                  <WhatsappLogo size={14} weight="fill" className="text-[#25D366] shrink-0" aria-hidden="true" />
                  <span>WhatsApp · {SITE.whatsappDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/50 text-sm">
                <MapPin size={14} className="text-white/30 mt-0.5 shrink-0" />
                <span>{SITE.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-white/20 uppercase tracking-[0.1em]">
            &copy; {new Date().getFullYear()} {SITE.name}. {tf("rights")}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="font-mono text-[10px] text-white/20 hover:text-white/40 transition-colors uppercase"
            >
              {tf("privacy")}
            </Link>
            <Link
              href="/terms"
              className="font-mono text-[10px] text-white/20 hover:text-white/40 transition-colors uppercase"
            >
              {tf("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

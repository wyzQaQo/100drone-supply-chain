"use client";

import { WhatsappLogo } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { SITE } from "@/lib/constants";

/**
 * Site-wide floating WhatsApp entry, bottom-right.
 *
 * The glyph comes from the already-installed Phosphor icon set: no remote
 * script, no new dependency, and it is the recognizable WhatsApp brand mark.
 * The number is derived from SITE.whatsapp, so it can never drift from the
 * footer, contact page or product page links.
 *
 * z-30 keeps it below the Navbar (z-50) and below the full-screen mobile menu
 * overlay (z-40), so it never intercepts taps meant for the menu.
 */
export function WhatsAppFloat() {
  const t = useTranslations("contact");
  const href = `https://wa.me/${SITE.whatsapp.replace(/\+/g, "")}`;
  const label = `${SITE.name} — ${t("whatsappLabel")}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-black/20 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] sm:bottom-6 sm:right-6"
    >
      <WhatsappLogo size={30} weight="fill" aria-hidden="true" />
    </a>
  );
}

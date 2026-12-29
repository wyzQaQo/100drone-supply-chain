"use client";

import { useId } from "react";
import { Envelope, WhatsappLogo, ArrowUpRight, X, ChatCircleDots } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { SITE } from "@/lib/constants";

/**
 * 原生 HTML Popover API (popover="auto") 右下角快捷询盘浮层卡片：
 * 零额外状态管理依赖，支持点击外部与 ESC 自动轻关闭，内置 sales@100uav.com 邮件与 WhatsApp 直连。
 */
export function QuickInquiryPopover() {
  const t = useTranslations("quickInquiry");
  const popoverId = useId();

  return (
    <div className="fixed bottom-5 right-5 z-30 sm:bottom-6 sm:right-6" dir="ltr">
      <button
        type="button"
        popoverTarget={popoverId}
        popoverTargetAction="toggle"
        aria-label={t("buttonAria")}
        className="group flex items-center gap-2.5 rounded-full border border-[#00D4FF]/40 bg-[#111111]/95 px-4 py-3 text-white shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all hover:border-[#00D4FF] hover:bg-[#161616] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-[#0A0A0A]">
          <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
        </span>
        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] text-white/90 group-hover:text-[#00D4FF] transition-colors">
          {t("triggerLabel")}
        </span>
        <ChatCircleDots size={16} className="sm:hidden text-[#00D4FF]" aria-hidden="true" />
      </button>

      <div
        id={popoverId}
        popover="auto"
        role="dialog"
        aria-label={t("title")}
        className="quick-inquiry-popover rounded-lg border border-white/15 bg-[#111111]/98 p-5 text-[#EAEAEA] shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-3.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00D4FF]">
              {SITE.name} · {t("badge")}
            </p>
            <h2 className="mt-1 text-base font-bold text-white">{t("title")}</h2>
          </div>
          <button
            type="button"
            popoverTarget={popoverId}
            popoverTargetAction="hide"
            aria-label={t("close")}
            className="rounded p-1 text-white/40 hover:bg-white/[0.06] hover:text-white transition-colors"
          >
            <X size={16} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-white/55">{t("subtitle")}</p>

        <div className="mt-4 space-y-2.5">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded border border-[#25D366]/35 bg-[#25D366]/10 px-3.5 py-2.5 text-sm text-white hover:bg-[#25D366]/20 transition-colors"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <WhatsappLogo size={20} weight="fill" className="text-[#25D366] shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#25D366]">
                  WhatsApp
                </span>
                <span className="block text-xs font-medium text-white truncate">
                  {SITE.whatsappDisplay}
                </span>
              </span>
            </span>
            <ArrowUpRight size={15} className="text-[#25D366] shrink-0" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${SITE.email}`}
            className="flex items-center justify-between gap-3 rounded border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white hover:border-[#00D4FF]/40 hover:bg-white/[0.06] transition-colors"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Envelope size={18} className="text-[#00D4FF] shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                  {t("emailLabel")}
                </span>
                <span className="block text-xs font-medium text-white truncate">
                  {SITE.email}
                </span>
              </span>
            </span>
            <ArrowUpRight size={15} className="text-white/40 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] text-[#4AF626] flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4AF626] animate-terminal-blink" />
            {t("sla")}
          </span>
          <Link
            href="/contact"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#00D4FF] hover:underline"
          >
            {t("rfqLink")} →
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { motion, AnimatePresence } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";

/** Nav item href -> key in the `nav` message namespace. */
const NAV_KEY: Record<string, string> = {
  "/products": "products",
  "/services": "services",
  "/supply-chain": "supplyChain",
  "/about": "about",
  "/blog": "blog",
  "/contact": "contact",
};

export function Navbar() {
  // The header rendered English nav labels and CTA on every locale.
  const tn = useTranslations("nav");
  const tf = useTranslations("footer");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/[0.06]"
            : "bg-transparent"
        )}
      >
        <nav className="max-w-[1400px] mx-auto px-6 h-16 md:h-[68px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/logo.svg"
              alt="100UAV industrial drone logo"
              width={34}
              height={34}
              className="h-8 w-8 shrink-0"
            />
            <span className="font-black text-xl md:text-2xl tracking-tighter text-[#EAEAEA] group-hover:text-[#00D4FF] transition-colors">
              100
              <span className="text-[#00D4FF] group-hover:text-[#EAEAEA] transition-colors">
                UAV
              </span>
            </span>
            <span className="hidden md:block font-mono text-[10px] uppercase tracking-[0.18em] text-white/30 border-s border-white/10 ps-3">
              {tf("brandTag")}
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50 hover:text-[#00D4FF] transition-colors relative group"
              >
                {tn(NAV_KEY[item.href])}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#00D4FF] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <LanguageSwitcher />
            <Link
              href="/contact"
              className="font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-2 border border-[#00D4FF]/30 text-[#00D4FF] hover:bg-[#00D4FF]/10 hover:border-[#00D4FF]/60 transition-all"
            >
              {tn("rfq")}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white/60 hover:text-white transition-colors"
            aria-label={tf("toggleMenu")}
          >
            {mobileOpen ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-2xl flex items-center justify-center lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex flex-col items-center gap-8"
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-mono text-lg uppercase tracking-[0.2em] text-white/70 hover:text-[#00D4FF] transition-colors"
                  >
                    {tn(NAV_KEY[item.href])}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <LanguageSwitcher />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-sm uppercase tracking-[0.2em] px-6 py-3 border border-[#00D4FF]/40 text-[#00D4FF] hover:bg-[#00D4FF]/10 transition-all mt-4 inline-block"
                >
                  {tn("rfq")}
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

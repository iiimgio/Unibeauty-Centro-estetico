"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { EDITORIAL_EASE } from "@/lib/animations";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || mobileOpen
            ? "bg-[#F7F3EE]/95 backdrop-blur-md border-b border-[#DCCBC5]/70"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-12">
          {/* Original Unibeauty Logo */}
          <Link
            href="#top"
            className="group flex shrink-0 items-center gap-2 py-1 sm:gap-3"
            aria-label="Unibeauty — Torna all'inizio della pagina"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src={SITE_CONFIG.logo.src}
              alt={SITE_CONFIG.logo.alt}
              width={44}
              height={42}
              priority
              className="h-9 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03] sm:h-10"
            />
            <span className="font-serif text-[1.1rem] tracking-[0.12em] text-[#252222] uppercase sm:text-[1.35rem] sm:tracking-[0.16em]">
              Unibeauty
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-9 lg:flex"
          >
            <ul className="flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative py-2 text-[0.8125rem] font-medium tracking-[0.12em] text-[#252222]/85 uppercase transition-colors duration-300 hover:text-[#743C4C] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-[#743C4C] after:transition-transform after:duration-300 hover:after:scale-x-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={SITE_CONFIG.links.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 bg-[#743C4C] px-6 py-2.5 text-[0.75rem] font-semibold tracking-[0.16em] text-[#F7F3EE] uppercase transition-colors duration-300 hover:bg-[#5A2C39]"
            >
              <span>Prenota</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:hidden">
            <a
              href={SITE_CONFIG.links.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center bg-[#743C4C] px-3.5 py-2 text-[0.68rem] font-semibold tracking-[0.12em] text-[#F7F3EE] uppercase transition-colors hover:bg-[#5A2C39] sm:px-4 sm:text-[0.7rem] sm:tracking-[0.14em]"
            >
              Prenota
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileOpen
                  ? "Chiudi menu di navigazione"
                  : "Apri menu di navigazione"
              }
              className="inline-flex h-10 w-10 items-center justify-center border border-[#DCCBC5] text-[#252222] transition-colors hover:border-[#743C4C] hover:text-[#743C4C] sm:h-11 sm:w-11"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay (outside header to avoid backdrop-filter containing block) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Navigazione mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 flex h-[calc(100dvh-5rem)] flex-col justify-between overflow-y-auto bg-[#F7F3EE] px-6 py-8 lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#DCCBC5]/70 border-y border-[#DCCBC5]/70">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 * idx,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[64px] items-center justify-between py-4 font-serif text-3xl text-[#252222] transition-colors hover:text-[#743C4C]"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-[#B58C78]">
                      0{idx + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 space-y-6 pb-4">
              <a
                href={SITE_CONFIG.links.booking}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[54px] w-full items-center justify-center gap-2 bg-[#743C4C] px-6 py-4 text-xs font-semibold tracking-[0.18em] text-[#F7F3EE] uppercase transition-colors hover:bg-[#5A2C39]"
              >
                <span>Prenota il tuo trattamento</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex items-center justify-between text-xs tracking-[0.12em] text-[#564D4A] uppercase">
                <span>Bologna &amp; Ferrara</span>
                <span>Dal 2017</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

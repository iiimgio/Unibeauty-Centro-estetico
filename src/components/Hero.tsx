"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { EDITORIAL_EASE } from "@/lib/animations";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mainImageY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);
  const detailImageY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F3EE] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Issue Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mb-8 flex items-center justify-between border-b border-[#DCCBC5] pb-4 text-[0.7rem] font-medium tracking-[0.22em] text-[#564D4A] uppercase sm:mb-10 sm:text-xs"
        >
          <span>Bologna · Ferrara</span>
          <span className="hidden text-[#B58C78] sm:inline">
            Centro Estetico &amp; Beauty Studio
          </span>
          <span>Dal 2017</span>
        </motion.div>

        {/* Monumental Editorial Headline + Conversion Row */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <motion.h1
              id="main-content"
              tabIndex={-1}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-serif text-[clamp(3.1rem,8.5vw,6.85rem)] leading-[0.94] font-light tracking-[-0.025em] text-[#252222] outline-none"
            >
              La bellezza,
              <br />
              <em className="font-normal text-[#743C4C] italic">
                senza compromessi.
              </em>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: EDITORIAL_EASE }}
            className="flex flex-col gap-6 lg:col-span-4 lg:pb-2"
          >
            <p className="max-w-md text-base leading-relaxed text-[#564D4A] sm:text-[1.0625rem]">
              Prenditi cura di te, ai tuoi ritmi e al prezzo giusto.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={SITE_CONFIG.links.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 bg-[#743C4C] px-6 py-3.5 text-[0.75rem] font-semibold tracking-[0.16em] whitespace-nowrap text-[#F7F3EE] uppercase transition-colors duration-300 hover:bg-[#5A2C39]"
              >
                <span>Prenota il tuo trattamento</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#filosofia"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2 border border-[#252222]/25 px-6 py-3.5 text-[0.75rem] font-semibold tracking-[0.16em] whitespace-nowrap text-[#252222] uppercase transition-colors duration-300 hover:border-[#743C4C] hover:text-[#743C4C]"
              >
                <span>Scopri Unibeauty</span>
                <ArrowDownRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Editorial Layered Photographic Composition */}
        <div className="relative mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* Primary Wide Architectural Salon Image (LCP Candidate) */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.18, ease: EDITORIAL_EASE }}
            className="relative overflow-hidden bg-[#EFE8DF] lg:col-span-9"
          >
            <motion.div
              style={{ y: mainImageY }}
              className="relative aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[16/9]"
            >
              <Image
                src="/images/hero-salon.webp"
                alt="Interno luminoso del centro estetico Unibeauty di Via Andrea Costa a Bologna con arco rosa pastello, parete floreale e postazioni manicure"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="object-cover object-center"
              />
            </motion.div>
            <div className="flex items-center justify-between border-t border-[#DCCBC5]/70 bg-[#F7F3EE] pt-3 text-[0.7rem] tracking-[0.16em] text-[#564D4A] uppercase">
              <span>Unibeauty · Via Andrea Costa, Bologna</span>
              <span className="text-[#B58C78]">04 Sedi attive</span>
            </div>
          </motion.div>

          {/* Secondary Editorial Beauty Inset */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.34, ease: EDITORIAL_EASE }}
            style={{ y: detailImageY }}
            className="hidden lg:col-span-3 lg:block"
          >
            <div className="relative overflow-hidden border border-[#DCCBC5]/80 bg-[#EFE8DF] p-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/images/hero-detail.webp"
                  alt="Manicure con smalto semipermanente effetto naturale realizzato da Unibeauty"
                  fill
                  sizes="24vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between text-[0.7rem] tracking-[0.14em] text-[#564D4A] uppercase">
              <span>Nails · Mesauda</span>
              <span className="font-serif text-base tracking-normal text-[#743C4C]">
                22 €
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

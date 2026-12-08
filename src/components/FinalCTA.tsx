"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from "@/lib/animations";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#743C4C] py-24 text-[#F7F3EE] sm:py-32 lg:py-40">
      {/* Subtle Architectural Framing Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 border border-[#DCCBC5]/20 sm:inset-10"
      />

      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        className="relative mx-auto max-w-4xl px-5 text-center sm:px-8"
      >
        <motion.p
          variants={fadeUpVariants}
          className="mb-6 text-xs font-medium tracking-[0.26em] text-[#DCCBC5] uppercase"
        >
          Unibeauty · Bologna &amp; Ferrara
        </motion.p>

        <motion.h2
          variants={fadeUpVariants}
          className="font-serif text-[clamp(2.6rem,6vw,5.25rem)] leading-[1.02] font-light tracking-[-0.02em] text-[#F7F3EE]"
        >
          È il momento di dedicarti un po&apos; di{" "}
          <em className="font-normal text-[#DCCBC5] italic">bellezza.</em>
        </motion.h2>

        <motion.p
          variants={fadeUpVariants}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F7F3EE]/85 sm:text-lg"
        >
          Scopri il mondo Unibeauty e trova il trattamento perfetto per te.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={SITE_CONFIG.links.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[56px] items-center justify-center gap-3 bg-[#F7F3EE] px-10 py-4 text-xs font-semibold tracking-[0.2em] text-[#252222] uppercase transition-colors duration-300 hover:bg-[#DCCBC5]"
          >
            <span>Prenota ora</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href={SITE_CONFIG.links.giftCard}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[56px] items-center justify-center gap-2 border border-[#DCCBC5]/45 px-8 py-4 text-xs font-semibold tracking-[0.18em] text-[#F7F3EE] uppercase transition-colors duration-300 hover:border-[#F7F3EE]"
          >
            <span>Gift Card Unibeauty</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, VALUE_PROPOSITION_PRICES } from "@/data/site";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from "@/lib/animations";

export function ValueProposition() {
  return (
    <section className="bg-[#252222] py-24 text-[#F7F3EE] sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-8 border-b border-[#DCCBC5]/20 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16"
        >
          <div className="lg:col-span-8">
            <motion.p
              variants={fadeUpVariants}
              className="mb-4 text-xs font-medium tracking-[0.22em] text-[#B58C78] uppercase"
            >
              03 / Trasparenza &amp; accessibilità
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[1.02] font-light tracking-[-0.02em] text-[#F7F3EE]"
            >
              Prendersi cura di sé dovrebbe essere{" "}
              <em className="font-normal text-[#DCCBC5] italic">semplice.</em>
            </motion.h2>
          </div>

          <motion.div variants={fadeUpVariants} className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#DCCBC5]/85 sm:text-base">
              Nessun pacchetto obbligatorio, nessun costo nascosto. La qualità
              di un centro professionale, con tariffe chiare pensate per
              accompagnarti con continuità.
            </p>
          </motion.div>
        </motion.div>

        {/* Two Editorial Typographic Price Pillars */}
        <div className="grid grid-cols-1 divide-y divide-[#DCCBC5]/20 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {VALUE_PROPOSITION_PRICES.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className={`flex flex-col justify-between py-12 lg:py-16 ${
                idx === 0 ? "lg:pr-14" : "lg:pl-14"
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-medium tracking-[0.2em] text-[#B58C78] uppercase">
                  <span>{item.category}</span>
                  <span>0{idx + 1}</span>
                </div>

                {/* Large Editorial Price Display */}
                <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-serif text-[clamp(4.25rem,8vw,6.75rem)] leading-none font-light tracking-[-0.03em] text-[#F7F3EE]">
                    {item.price}
                  </span>
                  <span className="text-xs font-medium tracking-[0.18em] text-[#DCCBC5] uppercase">
                    {item.unit}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-normal text-[#DCCBC5] sm:text-3xl">
                  {item.headline}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-[1.8] text-[#F7F3EE]/80 sm:text-base">
                  {item.detail}
                </p>
              </div>

              <p className="mt-8 text-[0.72rem] tracking-[0.1em] text-[#B58C78]">
                {item.footnote}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer Action Bar */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col items-start justify-between gap-6 border-t border-[#DCCBC5]/20 pt-10 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-[#DCCBC5]/85">
            Vuoi conoscere tutte le tariffe per viso, corpo, ceretta, pasta di
            zucchero e servizi Hair?
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={SITE_CONFIG.links.priceList}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center gap-2 border border-[#DCCBC5]/40 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F3EE] uppercase transition-colors duration-300 hover:border-[#F7F3EE] hover:bg-[#F7F3EE] hover:text-[#252222]"
            >
              <span>Listino completo</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={SITE_CONFIG.links.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center gap-2 bg-[#743C4C] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F3EE] uppercase transition-colors duration-300 hover:bg-[#8B4A5C]"
            >
              <span>Prenota una seduta</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

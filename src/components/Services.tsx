"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from "@/lib/animations";

const LAYOUT_CLASSES = [
  "lg:col-span-5",
  "lg:col-span-7 lg:mt-16",
  "lg:col-span-6",
  "lg:col-span-6 lg:mt-14",
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-16",
] as const;

export function Services() {
  return (
    <section
      id="servizi"
      className="border-t border-[#DCCBC5]/70 bg-[#F7F3EE] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mb-14 grid grid-cols-1 items-end gap-6 lg:mb-20 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <motion.p
              variants={fadeUpVariants}
              className="mb-4 text-xs font-medium tracking-[0.22em] text-[#B58C78] uppercase"
            >
              02 / I trattamenti
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] font-light tracking-[-0.02em] text-[#252222]"
            >
              Tutto quello che ami,{" "}
              <em className="font-normal text-[#743C4C] italic">
                in un unico posto.
              </em>
            </motion.h2>
          </div>

          <motion.div
            variants={fadeUpVariants}
            className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right"
          >
            <p className="max-w-sm text-sm leading-relaxed text-[#564D4A] sm:text-base">
              Dall&apos;epilazione laser ai trattamenti viso e corpo, fino ai
              servizi Hair &amp; Head Spa nella sede di Via della Zecca.
            </p>
            <a
              href={SITE_CONFIG.links.priceList}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#743C4C] pb-1 text-xs font-semibold tracking-[0.16em] text-[#743C4C] uppercase transition-colors hover:border-[#252222] hover:text-[#252222]"
            >
              <span>Listino prezzi ufficiale</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </motion.div>

        {/* Asymmetric Editorial Services Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-16">
          {SERVICE_CATEGORIES.map((service, idx) => (
            <motion.article
              key={service.id}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className={`group flex flex-col ${LAYOUT_CLASSES[idx] ?? "lg:col-span-6"}`}
            >
              <a
                href={service.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#743C4C]"
              >
                <div className="relative overflow-hidden bg-[#EFE8DF]">
                  <div className={`relative w-full ${service.aspectClass}`}>
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 48vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#DCCBC5] pb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-[0.7rem] font-medium tracking-[0.2em] text-[#B58C78]">
                      {service.index}
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-[#252222] transition-colors duration-300 group-hover:text-[#743C4C] sm:text-3xl">
                      {service.title}
                    </h3>
                  </div>

                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DCCBC5] text-[#252222] transition-colors duration-300 group-hover:border-[#743C4C] group-hover:bg-[#743C4C] group-hover:text-[#F7F3EE]"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>

              <div className="mt-3.5 space-y-2.5">
                <p className="text-xs font-medium tracking-[0.12em] text-[#743C4C] uppercase">
                  {service.subtitle}
                </p>
                <p className="text-sm leading-relaxed text-[#564D4A] sm:text-[0.95rem]">
                  {service.description}
                </p>
                <p className="pt-1 text-xs tracking-[0.06em] text-[#564D4A]/85">
                  {service.availabilityNote}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Transparent Availability Footnote */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-16 border-t border-[#DCCBC5]/80 pt-6 text-xs leading-relaxed text-[#564D4A]"
        >
          Nota sui servizi: alcuni trattamenti specifici — come i servizi Hair,
          Extension con tessitura invisibile e Head Spa — sono attivi nella sede
          di Bologna in Via della Zecca, 3/B. La disponibilità completa di ogni
          trattamento è sempre consultabile in fase di prenotazione per la sede
          scelta.
        </motion.p>
      </div>
    </section>
  );
}

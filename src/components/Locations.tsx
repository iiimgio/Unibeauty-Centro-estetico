"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { SALON_LOCATIONS } from "@/data/locations";
import {
  fadeUpVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from "@/lib/animations";

const BOLOGNA_LOCATIONS = SALON_LOCATIONS.filter((l) => l.city === "Bologna");
const FERRARA_LOCATIONS = SALON_LOCATIONS.filter((l) => l.city === "Ferrara");

export function Locations() {
  return (
    <section
      id="sedi"
      className="border-t border-[#DCCBC5]/70 bg-[#F7F3EE] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mb-14 grid grid-cols-1 items-end gap-6 lg:mb-20 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <motion.p
              variants={fadeUpVariants}
              className="mb-4 text-xs font-medium tracking-[0.22em] text-[#B58C78] uppercase"
            >
              05 / Le nostre sedi
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] font-light tracking-[-0.02em] text-[#252222]"
            >
              Vicino a te,{" "}
              <em className="font-normal text-[#743C4C] italic">dove conta.</em>
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUpVariants}
            className="max-w-md text-sm leading-relaxed text-[#564D4A] sm:text-base lg:col-span-5 lg:justify-self-end lg:text-right"
          >
            Quattro centri estetici tra Bologna e Ferrara. Scegli la sede più
            comoda per te e accedi direttamente alla pagina ufficiale di
            prenotazione.
          </motion.p>
        </motion.div>

        {/* Bologna Group */}
        <div className="mb-14 lg:mb-16">
          <div className="mb-6 flex items-center justify-between border-b border-[#252222]/20 pb-3">
            <h3 className="font-serif text-2xl font-normal tracking-[0.04em] text-[#252222] sm:text-3xl">
              Bologna
            </h3>
            <span className="text-xs font-medium tracking-[0.2em] text-[#B58C78] uppercase">
              03 Sedi
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {BOLOGNA_LOCATIONS.map((loc, idx) => (
              <motion.article
                key={loc.id}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                className="flex flex-col justify-between border border-[#DCCBC5] bg-[#F7F3EE] p-6 transition-colors duration-300 hover:border-[#743C4C]/60 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between text-[0.7rem] font-medium tracking-[0.18em] text-[#B58C78] uppercase">
                    <span>0{idx + 1} · {loc.city}</span>
                  </div>

                  <h4 className="mt-4 font-serif text-2xl font-normal text-[#252222] sm:text-[1.75rem]">
                    {loc.name}
                  </h4>

                  {loc.highlight && (
                    <p className="mt-1.5 text-xs tracking-[0.08em] text-[#743C4C]">
                      {loc.highlight}
                    </p>
                  )}

                  <address className="mt-6 space-y-3 border-t border-[#DCCBC5]/70 pt-5 text-sm not-italic text-[#564D4A]">
                    <p className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#743C4C]"
                        aria-hidden="true"
                      />
                      <span>
                        {loc.address}, {loc.postalCode} {loc.city}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#743C4C]"
                        aria-hidden="true"
                      />
                      <a
                        href={loc.phoneHref}
                        className="font-medium text-[#252222] transition-colors hover:text-[#743C4C]"
                      >
                        {loc.phoneDisplay}
                      </a>
                    </p>
                  </address>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={loc.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Prenota online presso Unibeauty ${loc.name} a ${loc.city}`}
                    className="group inline-flex min-h-[46px] w-full items-center justify-between bg-[#743C4C] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F3EE] uppercase transition-colors duration-300 hover:bg-[#5A2C39]"
                  >
                    <span>Prenota in questa sede</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Apri su Google Maps: Unibeauty ${loc.address}, ${loc.city}`}
                    className="inline-flex min-h-[42px] w-full items-center justify-between border border-[#DCCBC5] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#252222] uppercase transition-colors duration-300 hover:border-[#743C4C] hover:text-[#743C4C]"
                  >
                    <span>Indicazioni Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Ferrara Group */}
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-[#252222]/20 pb-3">
            <h3 className="font-serif text-2xl font-normal tracking-[0.04em] text-[#252222] sm:text-3xl">
              Ferrara
            </h3>
            <span className="text-xs font-medium tracking-[0.2em] text-[#B58C78] uppercase">
              01 Sede
            </span>
          </div>

          {FERRARA_LOCATIONS.map((loc) => (
            <motion.article
              key={loc.id}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="grid grid-cols-1 items-center gap-8 border border-[#DCCBC5] bg-[#EFE8DF]/55 p-6 transition-colors duration-300 hover:border-[#743C4C]/60 sm:p-8 lg:grid-cols-12 lg:p-10"
            >
              <div className="lg:col-span-5">
                <p className="text-[0.7rem] font-medium tracking-[0.18em] text-[#B58C78] uppercase">
                  04 · {loc.city}
                </p>
                <h4 className="mt-2 font-serif text-3xl font-normal text-[#252222]">
                  {loc.name}
                </h4>
                {loc.highlight && (
                  <p className="mt-1.5 text-xs tracking-[0.08em] text-[#743C4C]">
                    {loc.highlight}
                  </p>
                )}
              </div>

              <address className="space-y-3 text-sm not-italic text-[#564D4A] lg:col-span-4">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#743C4C]"
                    aria-hidden="true"
                  />
                  <span>
                    {loc.address}, {loc.postalCode} {loc.city}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#743C4C]"
                    aria-hidden="true"
                  />
                  <a
                    href={loc.phoneHref}
                    className="font-medium text-[#252222] transition-colors hover:text-[#743C4C]"
                  >
                    {loc.phoneDisplay}
                  </a>
                </p>
              </address>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-3 lg:flex-col">
                <a
                  href={loc.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Prenota online presso Unibeauty ${loc.name} a ${loc.city}`}
                  className="group inline-flex min-h-[46px] w-full items-center justify-between bg-[#743C4C] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F3EE] uppercase transition-colors duration-300 hover:bg-[#5A2C39]"
                >
                  <span>Prenota a Ferrara</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Apri su Google Maps: Unibeauty ${loc.address}, ${loc.city}`}
                  className="inline-flex min-h-[42px] w-full items-center justify-between border border-[#DCCBC5] bg-[#F7F3EE] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#252222] uppercase transition-colors duration-300 hover:border-[#743C4C] hover:text-[#743C4C]"
                >
                  <span>Indicazioni Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

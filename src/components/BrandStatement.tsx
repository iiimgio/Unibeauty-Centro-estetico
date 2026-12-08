"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  fadeUpVariants,
  imageRevealVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from "@/lib/animations";

const PILLARS = [
  {
    value: "2017",
    label: "Nato a Bologna",
    note: "Da un'idea pensata per rendere la cura di sé accessibile a tutti.",
  },
  {
    value: "04",
    label: "Sedi dedicate",
    note: "Tre saloni a Bologna e uno nel cuore storico di Ferrara.",
  },
  {
    value: "0",
    label: "Vincoli di pacchetto",
    note: "Paghi solo ciò che scegli, quando desideri dedicarti un momento.",
  },
] as const;

export function BrandStatement() {
  return (
    <section
      id="filosofia"
      className="border-t border-[#DCCBC5]/70 bg-[#F7F3EE] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Image & Index */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-5"
          >
            <motion.p
              variants={fadeUpVariants}
              className="mb-6 text-xs font-medium tracking-[0.22em] text-[#B58C78] uppercase"
            >
              01 / La nostra filosofia
            </motion.p>

            <motion.div
              variants={imageRevealVariants}
              className="group relative overflow-hidden bg-[#EFE8DF]"
            >
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[4/5]">
                <Image
                  src="/images/brand-statement.webp"
                  alt="Postazione make-up e archi luminosi all'interno del centro estetico Unibeauty di Bologna"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </motion.div>

            <motion.p
              variants={fadeUpVariants}
              className="mt-3 text-[0.7rem] tracking-[0.16em] text-[#564D4A] uppercase"
            >
              Spazi luminosi, accoglienza autentica, puntualità
            </motion.p>
          </motion.div>

          {/* Right Editorial Copy & Pillars */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="flex flex-col justify-between lg:col-span-7 lg:pt-10"
          >
            <div>
              <motion.h2
                variants={fadeUpVariants}
                className="font-serif text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.02] font-light tracking-[-0.02em] text-[#252222]"
              >
                Il bello di{" "}
                <em className="font-normal text-[#743C4C] italic">
                  sentirsi bene.
                </em>
              </motion.h2>

              <motion.div
                variants={fadeUpVariants}
                className="mt-8 max-w-2xl space-y-5 text-base leading-[1.8] text-[#564D4A] sm:text-lg"
              >
                <p>
                  Crediamo che prendersi cura di sé non debba essere un lusso
                  riservato a pochi, ma un gesto naturale, accessibile e fatto
                  con competenza.
                </p>
                <p>
                  Da Unibeauty uniamo personale formato con continuità, prodotti
                  selezionati e tecnologie di ultima generazione in un ambiente
                  giovane, curato e accogliente. Ogni trattamento nasce
                  dall&apos;ascolto delle tue esigenze, con la trasparenza di un
                  rapporto qualità-prezzo pensato per la vita di ogni giorno.
                </p>
              </motion.div>
            </div>

            {/* Minimal Typographic Pillars */}
            <motion.div
              variants={fadeUpVariants}
              className="mt-12 grid grid-cols-1 gap-8 border-t border-[#DCCBC5] pt-8 sm:grid-cols-3 sm:gap-6 lg:mt-16"
            >
              {PILLARS.map((pillar) => (
                <div key={pillar.label} className="space-y-2">
                  <p className="font-serif text-4xl font-light text-[#743C4C] sm:text-5xl">
                    {pillar.value}
                  </p>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#252222] uppercase">
                    {pillar.label}
                  </p>
                  <p className="text-sm leading-relaxed text-[#564D4A]">
                    {pillar.note}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

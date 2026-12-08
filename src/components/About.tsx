"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  fadeUpVariants,
  imageRevealVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from "@/lib/animations";

export function About() {
  return (
    <section
      id="chi-siamo"
      className="bg-[#EFE8DF]/65 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Narrative Row */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-6">
            <motion.p
              variants={fadeUpVariants}
              className="mb-4 text-xs font-medium tracking-[0.22em] text-[#B58C78] uppercase"
            >
              04 / Esperienza &amp; storia
            </motion.p>
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-[clamp(2.35rem,4.8vw,4.4rem)] leading-[1.04] font-light tracking-[-0.02em] text-[#252222]"
            >
              Il tuo momento, il nostro modo di{" "}
              <em className="font-normal text-[#743C4C] italic">
                prenderci cura di te.
              </em>
            </motion.h2>
          </div>

          <motion.div
            variants={fadeUpVariants}
            className="flex flex-col justify-end space-y-5 text-base leading-[1.8] text-[#564D4A] lg:col-span-6"
          >
            <p>
              Unibeauty nasce a Bologna nel 2017 dall&apos;intuizione di{" "}
              <strong className="font-semibold text-[#252222]">Anastasia</strong>
              , giovane estetista con un obiettivo chiaro: creare un salone di
              bellezza capace di offrire un rapporto qualità-prezzo autentico,
              pensato per gli studenti universitari e per chiunque desideri
              concedersi un momento di cura senza compromessi.
            </p>
            <p>
              Oggi quel progetto vive in quattro sedi tra Bologna e Ferrara,
              grazie a un team appassionato, formato con continuità e riconosciuto
              per attenzione alle singole esigenze, pulizia impeccabile e
              puntualità.
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.links.gallery}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#743C4C] pb-1 text-xs font-semibold tracking-[0.16em] text-[#743C4C] uppercase transition-colors hover:border-[#252222] hover:text-[#252222]"
              >
                <span>Esplora la gallery ufficiale dei saloni</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Authentic Unibeauty Photographic Mosaic */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Tall Salon Head Spa & Hair Area — Via della Zecca */}
          <motion.figure
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="group lg:col-span-4"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#DCCBC5]/40">
              <Image
                src="/images/about-zecca.webp"
                alt="Area Hair e Head Spa del centro Unibeauty in Via della Zecca a Bologna con poltrone rosa antico e nicchia ad arco"
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-[0.7rem] tracking-[0.14em] text-[#564D4A] uppercase">
              <span>Area Hair &amp; Head Spa</span>
              <span className="text-[#B58C78]">Via della Zecca, BO</span>
            </figcaption>
          </motion.figure>

          {/* Center Stacked Editorial Pair: Cabin + Founder */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:gap-8">
            <motion.figure
              variants={imageRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="group"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCCBC5]/40">
                <Image
                  src="/images/about-cabin.webp"
                  alt="Cabina trattamenti Unibeauty a Ferrara con dettagli curati, candele e logo UB sulle finestre"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[0.7rem] tracking-[0.14em] text-[#564D4A] uppercase">
                <span>Cabine dedicate</span>
                <span className="text-[#B58C78]">Dettagli &amp; relax</span>
              </figcaption>
            </motion.figure>

            <motion.figure
              variants={imageRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="group"
            >
              <div className="grid grid-cols-12 items-center gap-4 border border-[#DCCBC5] bg-[#F7F3EE] p-4">
                <div className="relative col-span-5 aspect-[4/5] overflow-hidden bg-[#EFE8DF]">
                  <Image
                    src="/images/about-founder.webp"
                    alt="Anastasia, fondatrice di Unibeauty a Bologna nel 2017"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 40vw, 15vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="col-span-7 space-y-2">
                  <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#B58C78] uppercase">
                    Fondatrice · 2017
                  </p>
                  <p className="font-serif text-2xl text-[#252222]">
                    Anastasia
                  </p>
                  <p className="text-xs leading-relaxed text-[#564D4A]">
                    Un salone nato per offrire ascolto, qualità e un&apos;accoglienza
                    genuina, a misura di ogni persona.
                  </p>
                </div>
              </div>
            </motion.figure>
          </div>

          {/* Right Tall Reception — Ferrara */}
          <motion.figure
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="group sm:col-span-2 lg:col-span-4"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#DCCBC5]/40">
              <Image
                src="/images/about-ferrara.webp"
                alt="Reception del centro estetico Unibeauty di Ferrara in Via San Romano con composizione floreale e illuminazione calda"
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-[0.7rem] tracking-[0.14em] text-[#564D4A] uppercase">
              <span>Accoglienza &amp; Reception</span>
              <span className="text-[#B58C78]">Via San Romano, FE</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SALON_LOCATIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Note Legali e Dati Societari",
  description:
    "Note legali, dati societari obbligatori (art. 2250 c.c. e D.P.R. 633/1972) e termini di utilizzo del sito web di Unibeauty Srl.",
  alternates: {
    canonical: "/note-legali",
  },
};

export default function NoteLegaliPage() {
  return (
    <LegalPageLayout
      eyebrow="Informazioni societarie & Termini d'uso"
      title="Note Legali"
      subtitle="Dati identificativi della società, proprietà intellettuale e condizioni di consultazione del presente sito web ai sensi della normativa italiana vigente (art. 2250 c.c. e D.P.R. 633/1972 art. 35)."
      activePath="/note-legali"
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          1. Dati societari
        </h2>
        <dl className="grid grid-cols-1 gap-4 border border-[#DCCBC5] bg-[#EFE8DF]/45 p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <dt className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#B58C78] uppercase">
              Denominazione sociale
            </dt>
            <dd className="mt-1 font-medium text-[#252222]">
              {SITE_CONFIG.legalName}
            </dd>
          </div>
          <div>
            <dt className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#B58C78] uppercase">
              Partita IVA
            </dt>
            <dd className="mt-1 font-medium text-[#252222]">
              IT{SITE_CONFIG.vatNumber}
            </dd>
          </div>
          <div>
            <dt className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#B58C78] uppercase">
              Sede legale
            </dt>
            <dd className="mt-1 font-medium text-[#252222]">
              {SITE_CONFIG.registeredOffice}
            </dd>
          </div>
          <div>
            <dt className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#B58C78] uppercase">
              Contatto Privacy / Titolare
            </dt>
            <dd className="mt-1 font-medium text-[#252222]">
              <a
                href={`mailto:${SITE_CONFIG.privacyEmail}`}
                className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
              >
                {SITE_CONFIG.privacyEmail}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          2. Sedi operative
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SALON_LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="border border-[#DCCBC5]/80 bg-[#F7F3EE] p-4"
            >
              <p className="font-serif text-xl text-[#252222]">
                {loc.city} — {loc.name}
              </p>
              <p className="mt-1 text-xs text-[#564D4A]">
                {loc.address}, {loc.postalCode} {loc.city}
              </p>
              <p className="mt-1 text-xs font-medium text-[#743C4C]">
                Tel. {loc.phoneDisplay}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          3. Proprietà intellettuale
        </h2>
        <p>
          Il marchio &ldquo;Unibeauty&rdquo;, il logo originale, i testi e le
          fotografie dei saloni e dei trattamenti presenti su questo sito sono
          di titolarità di{" "}
          <strong className="font-semibold text-[#252222]">
            {SITE_CONFIG.legalName}
          </strong>{" "}
          o utilizzati legittimamente dal brand. È vietata qualsiasi
          riproduzione, distribuzione o utilizzo non autorizzato dei contenuti e
          dei segni distintivi.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          4. Informazioni sui servizi, listini e prenotazioni
        </h2>
        <p>
          Le descrizioni dei trattamenti e le tariffe indicate nella homepage
          (quali l&apos;epilazione laser a 25 € a zona/seduta senza obbligo di
          pacchetti e lo smalto semipermanente Mesauda a 22 €) rispecchiano le
          informazioni pubblicate sul sito ufficiale{" "}
          <a
            href={SITE_CONFIG.officialSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            www.unibeautyestetica.it
          </a>
          . La disponibilità dei singoli servizi può variare tra le sedi (ad
          esempio, i servizi Hair, Extension e Head Spa sono attivi nella sede
          di Bologna in Via della Zecca, 3/B).
        </p>
        <p>
          Le prenotazioni online vengono effettuate esclusivamente attraverso i
          canali ufficiali di prenotazione di Unibeauty; il presente sito non
          raccoglie pagamenti né perfeziona contratti di acquisto diretti.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          5. Limitazione di responsabilità e legge applicabile
        </h2>
        <p>
          Unibeauty Srl cura l&apos;aggiornamento delle informazioni pubblicate,
          senza tuttavia assumere responsabilità per eventuali interruzioni
          tecniche temporanee o contenuti presenti su siti esterni raggiunti
          tramite collegamenti ipertestuali.
        </p>
        <p>
          Le presenti Note Legali sono regolate dalla legge italiana. Per ogni
          informazione sul trattamento dei dati personali consulta la{" "}
          <Link
            href="/privacy-policy"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            Privacy Policy
          </Link>{" "}
          e la{" "}
          <Link
            href="/cookie-policy"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            Cookie Policy
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SALON_LOCATIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Informativa sul trattamento dei dati personali ai sensi dell'art. 13 del Regolamento (UE) 2016/679 (GDPR) per il sito Unibeauty Srl.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Informativa ex art. 13 Reg. (UE) 2016/679"
      title="Privacy Policy"
      subtitle="Informativa sul trattamento dei dati personali degli utenti che consultano il presente sito web di Unibeauty Srl, ai sensi del Regolamento Europeo (UE) 2016/679 (GDPR) e del D.Lgs. 196/2003 (Codice Privacy)."
      activePath="/privacy-policy"
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          1. Titolare del Trattamento
        </h2>
        <p>
          Il Titolare del Trattamento dei dati personali è{" "}
          <strong className="font-semibold text-[#252222]">
            {SITE_CONFIG.legalName}
          </strong>
          , con sede legale in {SITE_CONFIG.registeredOffice}, Partita IVA{" "}
          {SITE_CONFIG.vatNumber}.
        </p>
        <p>
          Per qualsiasi richiesta relativa alla presente informativa o per
          esercitare i diritti previsti dal GDPR è possibile contattare il
          Titolare all&apos;indirizzo email pubblicato nell&apos;informativa
          ufficiale:{" "}
          <a
            href={`mailto:${SITE_CONFIG.privacyEmail}`}
            className="font-medium text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            {SITE_CONFIG.privacyEmail}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          2. Tipologie di dati trattati su questo sito
        </h2>
        <p>
          Il presente sito ha finalità esclusivamente informativa e di
          presentazione dei servizi e delle sedi di Unibeauty. Non contiene
          moduli di raccolta dati, aree riservate o sistemi di prenotazione
          integrati direttamente nella pagina.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold text-[#252222]">
              Dati tecnici di navigazione:
            </strong>{" "}
            i sistemi informatici e l&apos;infrastruttura di hosting (Vercel
            Inc.) acquisiscono, nel corso del loro normale esercizio, alcuni
            dati tecnici la cui trasmissione è implicita nell&apos;uso dei
            protocolli di comunicazione Internet (es. indirizzo IP, tipo di
            browser, data e ora della richiesta, codice di stato HTTP). Tali
            dati sono trattati esclusivamente per garantire la sicurezza, la
            stabilità e la corretta erogazione tecnica del sito.
          </li>
          <li>
            <strong className="font-semibold text-[#252222]">
              Preferenze sui cookie:
            </strong>{" "}
            la scelta espressa dall&apos;utente tramite il banner cookie viene
            memorizzata localmente nel browser (localStorage) al solo fine di
            rispettare le preferenze selezionate.
          </li>
          <li>
            <strong className="font-semibold text-[#252222]">
              Contatti volontari (telefono o servizi esterni):
            </strong>{" "}
            qualora l&apos;utente decida di contattare telefonicamente una delle
            sedi di Bologna o Ferrara, oppure di accedere ai portali esterni
            collegati (sistema di prenotazione ufficiale{" "}
            <code>unibeautyestetica.it/prenotazioni</code>, Google Maps,
            Instagram o Facebook), i dati eventualmente forniti saranno trattati
            secondo le informative specifiche di tali canali e del Titolare.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          3. Finalità e basi giuridiche del trattamento
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold text-[#252222]">
              Erogazione tecnica e sicurezza del sito web:
            </strong>{" "}
            legittimo interesse del Titolare (art. 6, par. 1, lett. f, GDPR) a
            garantire il funzionamento corretto e sicuro dell&apos;infrastruttura
            digitale.
          </li>
          <li>
            <strong className="font-semibold text-[#252222]">
              Gestione del consenso cookie e adempimento di obblighi di legge:
            </strong>{" "}
            adempimento di un obbligo legale al quale è soggetto il Titolare
            (art. 6, par. 1, lett. c, GDPR).
          </li>
          <li>
            <strong className="font-semibold text-[#252222]">
              Riscontro a richieste telefoniche o prenotazioni:
            </strong>{" "}
            esecuzione di misure precontrattuali o contrattuali adottate su
            richiesta dell&apos;interessato (art. 6, par. 1, lett. b, GDPR).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          4. Infrastruttura, destinatari e trasferimenti extra-UE
        </h2>
        <p>
          Il sito è ospitato sulla piattaforma{" "}
          <strong className="font-semibold text-[#252222]">Vercel Inc.</strong>,
          che agisce quale fornitore di infrastruttura cloud per la distribuzione
          dei contenuti statici e delle pagine web. Eventuali trasferimenti di
          dati tecnici verso Paesi extra-UE avvengono nel rispetto delle garanzie
          previste dal Capo V del GDPR (Decisioni di adeguatezza / EU-US Data
          Privacy Framework o Clausole Contrattuali Tipo).
        </p>
        <p>
          I font tipografici del sito vengono ottimizzati e serviti direttamente
          dal dominio del sito senza connessioni a server Google Fonts dal
          browser dell&apos;utente.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          5. Periodo di conservazione
        </h2>
        <p>
          I dati tecnici di navigazione sono conservati dai sistemi di hosting
          per il tempo strettamente necessario alla sicurezza e alla diagnostica
          tecnica. La preferenza espressa sul banner cookie è conservata nel
          browser dell&apos;utente per un periodo massimo di 6 mesi, salvo
          modifica o cancellazione anticipata da parte dell&apos;utente.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          6. Diritti dell&apos;interessato (artt. 15–22 GDPR)
        </h2>
        <p>
          In qualità di interessato, hai il diritto di ottenere in qualsiasi
          momento dal Titolare del Trattamento:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            l&apos;accesso ai dati personali che ti riguardano (art. 15 GDPR);
          </li>
          <li>
            la rettifica dei dati inesatti o l&apos;integrazione di quelli
            incompleti (art. 16 GDPR);
          </li>
          <li>
            la cancellazione dei dati (&ldquo;diritto all&apos;oblio&rdquo;,
            art. 17 GDPR) e la limitazione del trattamento (art. 18 GDPR);
          </li>
          <li>la portabilità dei dati (art. 20 GDPR);</li>
          <li>
            l&apos;opposizione al trattamento per motivi legittimi (art. 21
            GDPR) e la revoca del consenso eventualmente prestato, senza
            pregiudicare la liceità del trattamento basata sul consenso prima
            della revoca.
          </li>
        </ul>
        <p>
          Hai inoltre il diritto di proporre reclamo all&apos;Autorità di
          controllo competente:{" "}
          <strong className="font-semibold text-[#252222]">
            Garante per la protezione dei dati personali
          </strong>{" "}
          (
          <a
            href="https://www.garanteprivacy.it"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            www.garanteprivacy.it
          </a>
          ).
        </p>
      </section>

      <section className="space-y-3 border-t border-[#DCCBC5] pt-6">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          7. Sedi operative e informativa ufficiale estesa
        </h2>
        <p>
          Per i trattamenti effettuati presso le sedi fisiche e tramite il
          portale ufficiale{" "}
          <a
            href={SITE_CONFIG.officialSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            www.unibeautyestetica.it
          </a>{" "}
          (inclusi moduli di contatto e prenotazioni), è sempre consultabile
          anche l&apos;
          <a
            href={SITE_CONFIG.links.officialIubendaPrivacy}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            informativa ufficiale completa su Iubenda
          </a>
          .
        </p>
        <ul className="grid grid-cols-1 gap-2 pt-2 text-xs text-[#564D4A] sm:grid-cols-2">
          {SALON_LOCATIONS.map((loc) => (
            <li
              key={loc.id}
              className="border border-[#DCCBC5]/80 bg-[#EFE8DF]/40 px-4 py-3"
            >
              <strong className="font-semibold text-[#252222]">
                {loc.city} — {loc.name}
              </strong>
              <br />
              {loc.address}, {loc.postalCode} {loc.city} · Tel.{" "}
              {loc.phoneDisplay}
            </li>
          ))}
        </ul>
        <p className="pt-2 text-xs">
          Vedi anche:{" "}
          <Link
            href="/cookie-policy"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            Cookie Policy
          </Link>{" "}
          ·{" "}
          <Link
            href="/note-legali"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            Note Legali
          </Link>
        </p>
      </section>
    </LegalPageLayout>
  );
}

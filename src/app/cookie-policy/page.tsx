import type { Metadata } from "next";
import Link from "next/link";
import { CookiePreferencesButton } from "@/components/CookiePreferencesButton";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Informativa estesa sui cookie e sugli strumenti di tracciamento di Unibeauty Srl, conforme alle Linee Guida del Garante Privacy del 10 giugno 2021.",
  alternates: {
    canonical: "/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Linee Guida Garante Privacy 10/06/2021"
      title="Cookie Policy"
      subtitle="Informazioni chiare su come questo sito utilizza cookie e strumenti tecnici di memorizzazione locale, e su come gestire o revocare le tue preferenze in ogni momento."
      activePath="/cookie-policy"
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          1. Cosa sono i cookie e gli strumenti simili
        </h2>
        <p>
          I cookie sono piccoli file di testo che i siti web visitati
          dall&apos;utente inviano al suo dispositivo (computer, smartphone o
          tablet), dove vengono memorizzati per essere poi ritrasmessi agli
          stessi siti alla visita successiva. Analogamente, tecnologie come{" "}
          <code>localStorage</code> consentono di memorizzare nel browser
          impostazioni tecniche strettamente necessarie (ad esempio la scelta
          espressa nel banner informativo).
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          2. Strumenti utilizzati da questo sito
        </h2>
        <p>
          Questo sito adotta un approccio{" "}
          <strong className="font-semibold text-[#252222]">
            privacy-by-design
          </strong>
          : non installa cookie di profilazione pubblicitaria, pixel di
          remarketing né script di tracciamento di terze parti.
        </p>

        <div className="overflow-x-auto border border-[#DCCBC5]">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <caption className="sr-only">
              Elenco degli strumenti di memorizzazione utilizzati da questo sito
            </caption>
            <thead>
              <tr className="border-b border-[#DCCBC5] bg-[#EFE8DF]/70 text-[#252222]">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Nome
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Tipologia
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Finalità
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Durata
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCCBC5]/70">
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-[#252222]">
                  unibeauty_cookie_consent_v1
                </td>
                <td className="px-4 py-3">Tecnico (localStorage)</td>
                <td className="px-4 py-3">
                  Memorizza la scelta espressa dall&apos;utente nel banner
                  cookie per evitare di riproporlo ad ogni visita.
                </td>
                <td className="px-4 py-3 whitespace-nowrap">6 mesi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          3. Siti e piattaforme esterne collegate
        </h2>
        <p>
          La homepage contiene collegamenti esterni verso il sito ufficiale{" "}
          <a
            href={SITE_CONFIG.officialSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            unibeautyestetica.it
          </a>{" "}
          (prenotazioni, listino prezzi, gallery, gift card), Google Maps,
          Instagram e Facebook. Cliccando su tali collegamenti l&apos;utente
          lascia questo sito e accede a piattaforme esterne che applicano le
          proprie Cookie e Privacy Policy autonome.
        </p>
        <p>
          Per i servizi attivi sul dominio ufficiale{" "}
          <code>www.unibeautyestetica.it</code> è inoltre disponibile la{" "}
          <a
            href={SITE_CONFIG.links.officialIubendaCookie}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            Cookie Policy ufficiale Iubenda
          </a>
          .
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-normal text-[#252222] sm:text-3xl">
          4. Gestione e revoca delle preferenze
        </h2>
        <p>
          Puoi rivedere o modificare in qualsiasi momento le tue preferenze
          cliccando sul pulsante qui sotto oppure utilizzando il link{" "}
          <strong className="font-semibold text-[#252222]">
            &ldquo;Preferenze cookie&rdquo;
          </strong>{" "}
          sempre presente nel footer di ogni pagina.
        </p>

        <div className="pt-1">
          <CookiePreferencesButton
            label="Modifica le preferenze cookie"
            className="inline-flex min-h-[46px] items-center justify-center bg-[#743C4C] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F3EE] uppercase transition-colors hover:bg-[#5A2C39]"
          />
        </div>

        <p className="pt-2">
          In alternativa, puoi gestire o cancellare i cookie e i dati locali
          direttamente dalle impostazioni del tuo browser (Chrome, Safari,
          Firefox, Edge). La disabilitazione completa dello storage locale
          potrebbe comportare la ripresentazione del banner informativo alle
          visite successive.
        </p>
      </section>

      <section className="space-y-2 border-t border-[#DCCBC5] pt-6 text-xs">
        <p>
          Titolare del Trattamento: {SITE_CONFIG.legalName} —{" "}
          {SITE_CONFIG.registeredOffice} — P.I. {SITE_CONFIG.vatNumber}.
        </p>
        <p>
          Vedi anche:{" "}
          <Link
            href="/privacy-policy"
            className="text-[#743C4C] underline underline-offset-4 hover:text-[#252222]"
          >
            Privacy Policy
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

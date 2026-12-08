"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";
import { EDITORIAL_EASE } from "@/lib/animations";

const STORAGE_KEY = "unibeauty_cookie_consent_v1";
const CONSENT_EVENT = "unibeauty-cookie-consent-change";
const CONSENT_TTL_MS = 1000 * 60 * 60 * 24 * 180; // 6 mesi (Linee Guida Garante Privacy)

export interface CookiePreferences {
  necessary: true;
  preferences: boolean;
  timestamp: number;
}

interface CookieConsentContextValue {
  consent: CookiePreferences | null;
  openPreferences: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue>({
  consent: null,
  openPreferences: () => {},
});

export function useCookieConsent() {
  return useContext(CookieConsentContext);
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getClientConsentSnapshot(): string {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return "UNSET";
    const parsed = JSON.parse(raw) as CookiePreferences;
    if (
      parsed &&
      parsed.necessary === true &&
      typeof parsed.timestamp === "number" &&
      Date.now() - parsed.timestamp < CONSENT_TTL_MS
    ) {
      return raw;
    }
    return "UNSET";
  } catch {
    return "UNSET";
  }
}

function getServerConsentSnapshot(): string {
  return "SSR";
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeConsent,
    getClientConsentSnapshot,
    getServerConsentSnapshot,
  );

  const consent: CookiePreferences | null =
    snapshot !== "SSR" && snapshot !== "UNSET"
      ? (JSON.parse(snapshot) as CookiePreferences)
      : null;

  const isBannerOpen = snapshot === "UNSET";
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [draftPreferences, setDraftPreferences] = useState(false);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPreferencesOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPreferencesOpen]);

  const persist = useCallback((preferencesAllowed: boolean) => {
    const next: CookiePreferences = {
      necessary: true,
      preferences: preferencesAllowed,
      timestamp: Date.now(),
    };
    setDraftPreferences(preferencesAllowed);
    setIsPreferencesOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const acceptAll = useCallback(() => persist(true), [persist]);
  const rejectNonEssential = useCallback(() => persist(false), [persist]);
  const saveDraft = useCallback(
    () => persist(draftPreferences),
    [draftPreferences, persist],
  );

  const openPreferences = useCallback(() => {
    setDraftPreferences(Boolean(consent?.preferences));
    setIsPreferencesOpen(true);
  }, [consent]);

  return (
    <CookieConsentContext.Provider value={{ consent, openPreferences }}>
      {children}

      {/* Editorial GDPR Cookie Banner (Linee Guida Garante Privacy 10/06/2021) */}
      <AnimatePresence>
        {isBannerOpen && !isPreferencesOpen && (
          <motion.aside
            role="region"
            aria-label="Informativa sui cookie"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl border border-[#DCCBC5] bg-[#F7F3EE]/98 p-5 text-[#252222] shadow-lg backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.2em] text-[#743C4C] uppercase">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Informativa Cookie &amp; Privacy</span>
              </div>
              <button
                type="button"
                onClick={rejectNonEssential}
                aria-label="Chiudi banner e mantieni solo i cookie tecnici necessari"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DCCBC5] text-[#252222] transition-colors hover:border-[#743C4C] hover:text-[#743C4C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#564D4A]">
              Questo sito utilizza esclusivamente cookie e strumenti tecnici
              strettamente necessari al corretto funzionamento e alla
              memorizzazione delle tue preferenze. Non utilizziamo cookie di
              profilazione pubblicitaria. Chiudendo questo banner con la{" "}
              <strong className="font-semibold text-[#252222]">X</strong>{" "}
              continuerai la navigazione con i soli strumenti tecnici necessari.
              Consulta la{" "}
              <Link
                href="/privacy-policy"
                className="underline decoration-[#743C4C]/60 underline-offset-4 transition-colors hover:text-[#743C4C]"
              >
                Privacy Policy
              </Link>{" "}
              e la{" "}
              <Link
                href="/cookie-policy"
                className="underline decoration-[#743C4C]/60 underline-offset-4 transition-colors hover:text-[#743C4C]"
              >
                Cookie Policy
              </Link>
              .
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={openPreferences}
                className="inline-flex min-h-[44px] items-center justify-center px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#564D4A] uppercase underline decoration-[#DCCBC5] underline-offset-4 transition-colors hover:text-[#743C4C]"
              >
                Personalizza
              </button>
              <button
                type="button"
                onClick={rejectNonEssential}
                className="inline-flex min-h-[44px] items-center justify-center border border-[#252222]/30 bg-transparent px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#252222] uppercase transition-colors hover:border-[#743C4C] hover:text-[#743C4C]"
              >
                Solo necessari
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="inline-flex min-h-[44px] items-center justify-center bg-[#743C4C] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F7F3EE] uppercase transition-colors hover:bg-[#5A2C39]"
              >
                Accetta tutti
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Granular Preferences Modal */}
      <AnimatePresence>
        {isPreferencesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252222]/55 p-4 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsPreferencesOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-preferences-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="max-h-[90dvh] w-full max-w-xl overflow-y-auto border border-[#DCCBC5] bg-[#F7F3EE] p-6 text-[#252222] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#DCCBC5] pb-4">
                <div>
                  <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-[#B58C78] uppercase">
                    Unibeauty Srl
                  </p>
                  <h2
                    id="cookie-preferences-title"
                    className="mt-1 font-serif text-3xl font-normal text-[#252222]"
                  >
                    Preferenze cookie
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPreferencesOpen(false)}
                  aria-label="Chiudi pannello preferenze cookie"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#DCCBC5] text-[#252222] transition-colors hover:border-[#743C4C] hover:text-[#743C4C]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#564D4A]">
                Puoi gestire qui le tue preferenze sugli strumenti di memoria
                utilizzati da questo sito. La scelta viene salvata per 6 mesi ed
                è modificabile in qualsiasi momento dal link nel footer.
              </p>

              <div className="mt-6 space-y-4">
                {/* Strictly Necessary */}
                <div className="border border-[#DCCBC5] bg-[#EFE8DF]/50 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-semibold text-[#252222]">
                      Tecnici e strettamente necessari
                    </h3>
                    <span className="text-[0.7rem] font-semibold tracking-[0.14em] text-[#743C4C] uppercase">
                      Sempre attivi
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#564D4A]">
                    Indispensabili per il corretto funzionamento del sito, la
                    sicurezza della navigazione e la memorizzazione della tua
                    scelta sul consenso cookie. Non richiedono consenso ai sensi
                    dell&apos;art. 122 del Codice Privacy.
                  </p>
                </div>

                {/* Optional Functional Preferences */}
                <div className="border border-[#DCCBC5] bg-[#F7F3EE] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="cookie-pref-toggle"
                      className="cursor-pointer text-sm font-semibold text-[#252222]"
                    >
                      Esperienza e preferenze di navigazione
                    </label>
                    <input
                      id="cookie-pref-toggle"
                      type="checkbox"
                      checked={draftPreferences}
                      onChange={(e) => setDraftPreferences(e.target.checked)}
                      className="h-5 w-5 cursor-pointer accent-[#743C4C]"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#564D4A]">
                    Consente di ricordare eventuali preferenze di visualizzazione
                    facoltative durante le visite successive. Nessun dato viene
                    ceduto a terzi per finalità pubblicitarie.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 border-t border-[#DCCBC5] pt-5 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="inline-flex min-h-[44px] items-center justify-center border border-[#252222]/30 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#252222] uppercase transition-colors hover:border-[#743C4C] hover:text-[#743C4C]"
                >
                  Solo necessari
                </button>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={saveDraft}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#743C4C] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#743C4C] uppercase transition-colors hover:bg-[#743C4C] hover:text-[#F7F3EE]"
                  >
                    Salva scelta
                  </button>
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="inline-flex min-h-[44px] items-center justify-center bg-[#743C4C] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F7F3EE] uppercase transition-colors hover:bg-[#5A2C39]"
                  >
                    Accetta tutti
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CookieConsentContext.Provider>
  );
}

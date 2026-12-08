import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CookiePreferencesButton } from "@/components/CookiePreferencesButton";
import { SALON_LOCATIONS } from "@/data/locations";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contatti"
      className="border-t border-[#DCCBC5] bg-[#F7F3EE] pt-16 pb-10 text-[#252222] sm:pt-24 sm:pb-12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-6 lg:col-span-4">
            <Link
              href="/#top"
              className="inline-flex items-center gap-3"
              aria-label="Unibeauty — Torna all'inizio"
            >
              <Image
                src={SITE_CONFIG.logo.src}
                alt={SITE_CONFIG.logo.alt}
                width={50}
                height={47}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
              <span className="font-serif text-2xl tracking-[0.14em] text-[#252222] uppercase">
                Unibeauty
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#564D4A]">
              Nato a Bologna nel 2017 per rendere la cura personale accessibile,
              professionale e trasparente. Quattro sedi tra Bologna e Ferrara
              dedicate al tuo benessere quotidiano.
            </p>

            {/* Verified Official Social Links */}
            <div className="flex items-center gap-4 pt-1">
              <a
                href={SITE_CONFIG.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#DCCBC5] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#252222] uppercase transition-colors hover:border-[#743C4C] hover:text-[#743C4C]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@unibeautyy</span>
              </a>

              <a
                href={SITE_CONFIG.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#DCCBC5] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#252222] uppercase transition-colors hover:border-[#743C4C] hover:text-[#743C4C]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <nav
            aria-label="Navigazione footer"
            className="space-y-4 lg:col-span-2"
          >
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#B58C78] uppercase">
              Esplora
            </h2>
            <ul className="space-y-3 text-sm text-[#564D4A]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 transition-colors hover:text-[#743C4C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE_CONFIG.links.priceList}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-0.5 transition-colors hover:text-[#743C4C]"
                >
                  <span>Listino prezzi</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.links.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-0.5 font-medium text-[#743C4C] transition-colors hover:text-[#252222]"
                >
                  <span>Prenotazioni online</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          {/* Locations & Contacts Column */}
          <div className="space-y-4 md:col-span-2 lg:col-span-6">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#B58C78] uppercase">
              Sedi &amp; Recapiti
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SALON_LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className="border-t border-[#DCCBC5]/70 pt-3.5 text-sm"
                >
                  <p className="font-serif text-lg text-[#252222]">
                    {loc.city} — {loc.name}
                  </p>
                  <p className="mt-1 text-xs text-[#564D4A]">
                    {loc.address}, {loc.postalCode} {loc.city}
                  </p>
                  <a
                    href={loc.phoneHref}
                    className="mt-1.5 inline-block text-xs font-semibold tracking-[0.08em] text-[#743C4C] transition-colors hover:text-[#252222]"
                  >
                    Tel. {loc.phoneDisplay}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar (Art. 2250 c.c., D.P.R. 633/1972 art. 35, GDPR & Garante Cookie) */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#DCCBC5] pt-8 text-xs text-[#564D4A] lg:flex-row lg:items-center">
          <p className="leading-relaxed">
            © {currentYear} {SITE_CONFIG.legalName} · Sede legale:{" "}
            {SITE_CONFIG.registeredOffice} · P.I. {SITE_CONFIG.vatNumber} ·
            Tutti i diritti riservati.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={SITE_CONFIG.links.careers}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#743C4C]"
            >
              Lavora con noi
            </a>
            <Link
              href={SITE_CONFIG.links.privacyPolicy}
              className="transition-colors hover:text-[#743C4C]"
            >
              Privacy Policy
            </Link>
            <Link
              href={SITE_CONFIG.links.cookiePolicy}
              className="transition-colors hover:text-[#743C4C]"
            >
              Cookie Policy
            </Link>
            <Link
              href={SITE_CONFIG.links.legalNotice}
              className="transition-colors hover:text-[#743C4C]"
            >
              Note Legali
            </Link>
            <CookiePreferencesButton
              label="Preferenze cookie"
              className="cursor-pointer underline decoration-[#DCCBC5] underline-offset-4 transition-colors hover:text-[#743C4C]"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

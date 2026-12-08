import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/site";

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  activePath: "/privacy-policy" | "/cookie-policy" | "/note-legali";
  children: ReactNode;
}

const LEGAL_TABS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/note-legali", label: "Note Legali" },
] as const;

export function LegalPageLayout({
  eyebrow,
  title,
  subtitle,
  activePath,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DCCBC5]/80 bg-[#F7F3EE]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="flex items-center gap-2.5 py-1"
            aria-label="Unibeauty — Torna alla homepage"
          >
            <Image
              src={SITE_CONFIG.logo.src}
              alt={SITE_CONFIG.logo.alt}
              width={40}
              height={38}
              className="h-9 w-auto object-contain"
            />
            <span className="font-serif text-lg tracking-[0.14em] text-[#252222] uppercase sm:text-xl">
              Unibeauty
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#DCCBC5] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#252222] uppercase transition-colors hover:border-[#743C4C] hover:text-[#743C4C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Torna alla homepage</span>
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="bg-[#F7F3EE] pt-14 pb-24 outline-none sm:pt-20 sm:pb-28"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          {/* Quick Legal Navigation */}
          <nav
            aria-label="Documenti legali"
            className="mb-10 flex flex-wrap gap-2 border-b border-[#DCCBC5] pb-5"
          >
            {LEGAL_TABS.map((tab) => {
              const isCurrent = tab.href === activePath;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`inline-flex min-h-[40px] items-center px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                    isCurrent
                      ? "bg-[#743C4C] text-[#F7F3EE]"
                      : "border border-[#DCCBC5] text-[#564D4A] hover:border-[#743C4C] hover:text-[#743C4C]"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>

          {/* Header */}
          <p className="text-xs font-medium tracking-[0.22em] text-[#B58C78] uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.04] font-light tracking-[-0.02em] text-[#252222]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#564D4A]">
            {subtitle}
          </p>
          <p className="mt-4 text-xs tracking-[0.14em] text-[#B58C78] uppercase">
            Ultimo aggiornamento: {SITE_CONFIG.legalLastUpdated}
          </p>

          {/* Legal Document Body */}
          <div className="mt-12 space-y-10 border-t border-[#DCCBC5] pt-10 text-sm leading-[1.85] text-[#564D4A] sm:text-[0.96rem]">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

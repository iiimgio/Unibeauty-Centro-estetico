"use client";

import { useCookieConsent } from "./CookieConsentProvider";

interface CookiePreferencesButtonProps {
  className?: string;
  label?: string;
}

export function CookiePreferencesButton({
  className = "transition-colors hover:text-[#743C4C]",
  label = "Preferenze cookie",
}: CookiePreferencesButtonProps) {
  const { openPreferences } = useCookieConsent();

  return (
    <button type="button" onClick={openPreferences} className={className}>
      {label}
    </button>
  );
}

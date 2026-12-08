import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { CookieConsentProvider } from "@/components/CookieConsentProvider";
import { MotionProvider } from "@/components/MotionProvider";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.officialSiteUrl),
  title: {
    default: "Unibeauty | Centro Estetico a Bologna e Ferrara",
    template: "%s | Unibeauty",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Unibeauty",
    "centro estetico Bologna",
    "centro estetico Ferrara",
    "epilazione laser Bologna",
    "epilazione laser Ferrara",
    "smalto semipermanente Bologna",
    "manicure Mesauda",
    "laminazione ciglia e sopracciglia",
    "Head Spa Bologna",
    "estetica accessibile studenti Bologna",
  ],
  authors: [{ name: SITE_CONFIG.legalName }],
  creator: SITE_CONFIG.legalName,
  publisher: SITE_CONFIG.legalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: SITE_CONFIG.officialSiteUrl,
    siteName: SITE_CONFIG.brandName,
    title: "Unibeauty — La bellezza, senza compromessi.",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/hero-salon.webp",
        width: 1280,
        height: 720,
        alt: "Interno luminoso del centro estetico Unibeauty a Bologna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unibeauty | Centro Estetico a Bologna e Ferrara",
    description: SITE_CONFIG.description,
    images: ["/images/hero-salon.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-[#F7F3EE] font-sans text-[#252222] antialiased">
        <a href="#main-content" className="skip-link">
          Salta al contenuto principale
        </a>
        <StructuredData />
        <MotionProvider>
          <CookieConsentProvider>{children}</CookieConsentProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

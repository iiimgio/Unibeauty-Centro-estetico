export const SITE_CONFIG = {
  brandName: "Unibeauty",
  legalName: "Unibeauty Srl",
  vatNumber: "04016111207",
  registeredOffice: "Via Mascarella 79/D, Bologna (BO)",
  privacyEmail: "michele_cipriani@hotmail.it",
  legalLastUpdated: "Dicembre 2026",
  foundedYear: 2017,
  founderName: "Anastasia",
  cities: ["Bologna", "Ferrara"] as const,
  tagline: "La bellezza, senza compromessi.",
  description:
    "Unibeauty — Centri estetici a Bologna e Ferrara dal 2017. Epilazione laser 25 € a zona senza pacchetti, smalto semipermanente Mesauda 22 €, trattamenti viso, corpo, ciglia, sopracciglia e servizi Hair & Head Spa.",
  officialSiteUrl: "https://www.unibeautyestetica.it",
  links: {
    booking: "https://www.unibeautyestetica.it/prenotazioni",
    services: "https://www.unibeautyestetica.it/servizi",
    priceList: "https://www.unibeautyestetica.it/page/listino-prezzi",
    gallery: "https://www.unibeautyestetica.it/gallery",
    giftCard: "https://giftcard-landing.unibeautyestetica.it/",
    careers: "https://www.unibeautyestetica.it/lavora-con-noi",
    instagram: "https://www.instagram.com/unibeautyy/",
    facebook: "https://www.facebook.com/unibeautyM",
    privacyPolicy: "/privacy-policy",
    cookiePolicy: "/cookie-policy",
    legalNotice: "/note-legali",
    officialIubendaPrivacy: "https://www.iubenda.com/privacy-policy/82071518",
    officialIubendaCookie:
      "https://www.iubenda.com/privacy-policy/82071518/cookie-policy",
  },
  logo: {
    src: "/logo/unibeauty-logo.png",
    alt: "Unibeauty — Centro estetico Bologna e Ferrara",
    width: 140,
    height: 132,
  },
} as const;

export const NAV_ITEMS = [
  { label: "Servizi", href: "/#servizi" },
  { label: "Chi siamo", href: "/#chi-siamo" },
  { label: "Le nostre sedi", href: "/#sedi" },
  { label: "Contatti", href: "/#contatti" },
] as const;

export interface HighlightPrice {
  id: string;
  category: string;
  price: string;
  unit: string;
  headline: string;
  detail: string;
  footnote: string;
}

export const VALUE_PROPOSITION_PRICES: HighlightPrice[] = [
  {
    id: "epilazione-laser",
    category: "Epilazione Laser",
    price: "25 €",
    unit: "a zona / seduta",
    headline: "Senza obbligo di pacchetti.",
    detail:
      "Tecnologia laser al diodo di ultima generazione. Paghi volta per volta, senza anticipi e senza vincoli, con sedute a cadenza mensile.",
    footnote: "Tariffa pubblicata sul sito ufficiale Unibeauty.",
  },
  {
    id: "smalto-semipermanente",
    category: "Smalto Semipermanente",
    price: "22 €",
    unit: "con manicure inclusa",
    headline: "Collezione Mesauda Made in Italy.",
    detail:
      "Sempre abbinato a una manicure accurata per mani ordinate e unghie brillanti fino a 4 settimane, con un'ampia selezione di nuance.",
    footnote: "Secondo il listino ufficiale pubblicato.",
  },
];

import { SITE_CONFIG } from "./site";

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  availabilityNote: string;
  image: string;
  imageAlt: string;
  href: string;
  aspectClass: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "epilazione-laser",
    index: "01",
    title: "Epilazione laser",
    subtitle: "Laser al diodo di ultima generazione",
    description:
      "Sistema progressivo e permanente con sedute a cadenza mensile. Paghi una seduta alla volta, senza vincolo di pacchetti.",
    availabilityNote: "Disponibile nei centri Unibeauty — 25 € a zona/seduta",
    image: "/images/service-laser.webp",
    imageAlt: "Trattamento di epilazione laser al diodo presso Unibeauty",
    href: SITE_CONFIG.links.services,
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "manicure-nails",
    index: "02",
    title: "Manicure e nails",
    subtitle: "Semipermanente Mesauda, semigel e pedicure",
    description:
      "Manicure accurata con smalto semipermanente Made in Italy fino a 4 settimane, opzione semigel rinforzato e pedicure estetica o curativa.",
    availabilityNote: "Disponibile nei centri Unibeauty — Semipermanente 22 €",
    image: "/images/service-nails.webp",
    imageAlt: "Manicure con smalto semipermanente effetto naturale realizzato da Unibeauty",
    href: SITE_CONFIG.links.services,
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "viso-skincare",
    index: "03",
    title: "Viso e skincare",
    subtitle: "Pulizia viso e trattamenti purificanti",
    description:
      "Percorsi dedicati alla luminosità e all'equilibrio della pelle, dalla pulizia profonda ai trattamenti mirati per ogni esigenza cutanea.",
    availabilityNote: "Disponibile nei centri Unibeauty",
    image: "/images/service-viso.webp",
    imageAlt: "Trattamento viso professionale con tecnologia luminosa presso Unibeauty",
    href: SITE_CONFIG.links.services,
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "corpo-massaggi",
    index: "04",
    title: "Corpo e massaggi",
    subtitle: "Massaggi personalizzati e pressoterapia",
    description:
      "Massaggi studiati sulle esigenze della singola persona, abbinabili alla pressoterapia per favorire leggerezza e benessere delle gambe.",
    availabilityNote: "Disponibile nei centri Unibeauty",
    image: "/images/service-corpo.webp",
    imageAlt: "Cabina estetica luminosa e curata dedicata ai trattamenti corpo Unibeauty",
    href: SITE_CONFIG.links.services,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "hair-head-spa",
    index: "05",
    title: "Hair e Head Spa",
    subtitle: "Taglio, piega, gloss, extension e rituale Head Spa",
    description:
      "Servizi hair su misura, extension applicate con tessitura invisibile cucita senza colle e Head Spa per purificare la cute e rigenerare i capelli.",
    availabilityNote: "Servizio attivo nella sede di Via della Zecca, Bologna",
    image: "/images/service-hair.webp",
    imageAlt: "Servizi Hair, extension e Head Spa nella sede Unibeauty di Via della Zecca a Bologna",
    href: SITE_CONFIG.links.services,
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "ciglia-sopracciglia",
    index: "06",
    title: "Ciglia e sopracciglia",
    subtitle: "Laminazione e trucco semipermanente",
    description:
      "Laminazione ciglia e sopracciglia con effetto curato fino a 40 giorni e trucco semipermanente per valorizzare lo sguardo con naturalezza.",
    availabilityNote: "Disponibilità specifica verificabile per sede in prenotazione",
    image: "/images/service-ciglia.webp",
    imageAlt: "Risultato di laminazione ciglia e sopracciglia realizzato presso Unibeauty",
    href: SITE_CONFIG.links.services,
    aspectClass: "aspect-[4/5]",
  },
];

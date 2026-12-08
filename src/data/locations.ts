export interface SalonLocation {
  id: string;
  city: "Bologna" | "Ferrara";
  name: string;
  address: string;
  postalCode: string;
  phoneDisplay: string;
  phoneHref: string;
  mapsUrl: string;
  bookingUrl: string;
  galleryUrl: string;
  highlight?: string;
}

export const SALON_LOCATIONS: SalonLocation[] = [
  {
    id: "bologna-zecca",
    city: "Bologna",
    name: "Via della Zecca",
    address: "Via della Zecca, 3/B",
    postalCode: "40121",
    phoneDisplay: "366 271 4626",
    phoneHref: "tel:+393662714626",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Unibeauty+Via+della+Zecca+3%2FB+Bologna",
    bookingUrl:
      "https://www.unibeautyestetica.it/prenotazioni/via-della-zecca-%28bo%29",
    galleryUrl:
      "https://www.unibeautyestetica.it/gallery/via-della-zecca-%28bo%29",
    highlight: "Centro storico · Estetica, Hair & Head Spa",
  },
  {
    id: "bologna-san-vitale",
    city: "Bologna",
    name: "Via San Vitale",
    address: "Via San Vitale, 88/D",
    postalCode: "40125",
    phoneDisplay: "351 017 8431",
    phoneHref: "tel:+393510178431",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Unibeauty+Via+San+Vitale+88%2FD+Bologna",
    bookingUrl: "https://www.unibeautyestetica.it/prenotazioni/via-san-vitale",
    galleryUrl: "https://www.unibeautyestetica.it/gallery/via-san-vitale",
    highlight: "Zona Universitaria · Estetica completa",
  },
  {
    id: "bologna-andrea-costa",
    city: "Bologna",
    name: "Via Andrea Costa",
    address: "Via Andrea Costa, 11/A",
    postalCode: "40134",
    phoneDisplay: "351 517 1394",
    phoneHref: "tel:+393515171394",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Unibeauty+Via+Andrea+Costa+11%2FA+Bologna",
    bookingUrl:
      "https://www.unibeautyestetica.it/prenotazioni/via-andrea-costa",
    galleryUrl: "https://www.unibeautyestetica.it/gallery/via-andrea-costa",
    highlight: "Fuori Porta · Estetica completa",
  },
  {
    id: "ferrara-san-romano",
    city: "Ferrara",
    name: "Via San Romano",
    address: "Via San Romano, 80",
    postalCode: "44121",
    phoneDisplay: "340 776 3138",
    phoneHref: "tel:+393407763138",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Unibeauty+Via+San+Romano+80+Ferrara",
    bookingUrl:
      "https://www.unibeautyestetica.it/prenotazioni/via-s.-romano-%28fe%29",
    galleryUrl:
      "https://www.unibeautyestetica.it/gallery/via-s.-romano-%28fe%29",
    highlight: "Centro storico · Estetica completa",
  },
];

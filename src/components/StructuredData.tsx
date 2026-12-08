import { SALON_LOCATIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/data/site";

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    vatID: `IT${SITE_CONFIG.vatNumber}`,
    foundingDate: String(SITE_CONFIG.foundedYear),
    url: SITE_CONFIG.officialSiteUrl,
    logo: `${SITE_CONFIG.officialSiteUrl}/immagini/unibeauty-centro-estetico-bologna.png`,
    sameAs: [SITE_CONFIG.links.instagram, SITE_CONFIG.links.facebook],
    department: SALON_LOCATIONS.map((loc) => ({
      "@type": "BeautySalon",
      name: `${SITE_CONFIG.brandName} — ${loc.city} (${loc.name})`,
      url: loc.bookingUrl,
      telephone: loc.phoneHref.replace("tel:", ""),
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.address,
        addressLocality: loc.city,
        postalCode: loc.postalCode,
        addressCountry: "IT",
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}

import { BUSINESS_INFO, SITE_URL } from "@/data/siteData";
import { normalizePhoneNumber } from "@/lib/contact";

export default function StructuredData() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_INFO.name,
    url: SITE_URL,
    telephone: `+${normalizePhoneNumber(BUSINESS_INFO.phoneDisplay)}`,
    foundingDate: `${BUSINESS_INFO.establishedYear}-01`,
    image: `${SITE_URL}/images/hero-ambulance.jpg`,
    description:
      `24/7 ambulance service in Kolkata serving since ${BUSINESS_INFO.establishedYear} from ${BUSINESS_INFO.address.full}. Trauma, ICU, ventilator, AC, domestic, and online ambulance booking assistance.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },
    areaServed: {
      "@type": "City",
      name: "Kolkata",
    },
    hasMap: BUSINESS_INFO.googleMapsUrl,
    sameAs: [BUSINESS_INFO.justdialUrl, BUSINESS_INFO.googleMapsUrl],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
    />
  );
}

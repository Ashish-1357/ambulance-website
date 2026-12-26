import { BUSINESS_INFO, SITE_URL } from "@/data/siteData";

export default function StructuredData() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_INFO.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-ambulance.jpg`,
    description:
      "24/7 ambulance transportation and booking assistance in Kolkata, located at Harish Mukherjee Road, Bhowanipore, Kolkata, West Bengal, 700025.",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Kolkata",
    },
    hasMap: BUSINESS_INFO.googleMapsUrl,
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

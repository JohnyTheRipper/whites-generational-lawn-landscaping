import { business } from "@/data/business";

export function BusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LandscapingBusiness",
    name: business.businessName,
    description:
      "Local lawn care, landscaping, planting, mulching, trimming, debris removal, weed removal, and seasonal cleanup services in Jacksonville and Piney Green, North Carolina.",
    url: business.seo.siteUrl,
    telephone: business.phoneE164,
    email: business.emailAddress,
    areaServed: business.serviceAreas.map((area) => ({
      "@type": "City",
      name: `${area.name}, ${business.stateAbbreviation}`
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.stateAbbreviation,
      postalCode: business.postalCode,
      addressCountry: "US"
    },
    makesOffer: business.services.map((service) => ({
      "@type": "Offer",
      name: service.title,
      description: service.summary
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

import { BRAND, SERVICES, ServiceInfo } from "@/lib/constants";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.gracemultitherapyandhearingcarecentre.com";

export function getOrganizationAndLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalBusiness", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: BRAND.name,
        alternateName: BRAND.shortName,
        description:
          "Grace Multi-Therapy & Hearing Care Centre in Sholinganallur, Chennai provides speech and language therapy, occupational therapy, behavioural therapy, special education, physiotherapy, early intervention, group therapy, adult rehabilitation, parent workshops, and audiometric hearing care.",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/grace-logo.jpg`,
          width: 800,
          height: 800,
        },
        image: `${SITE_URL}/images/grace-logo.jpg`,
        telephone: BRAND.phoneClean,
        email: BRAND.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Door #174, Sai Garden, Villa A, Village High Road",
          addressLocality: "Sholinganallur, Chennai",
          addressRegion: "Tamil Nadu",
          postalCode: "600119",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 12.901,
          longitude: 80.2279,
        },
        hasMap: BRAND.mapsQueryUrl,
        areaServed: [
          { "@type": "Place", name: "Sholinganallur, Chennai" },
          { "@type": "City", name: "Chennai" },
          { "@type": "Place", name: "OMR (Old Mahabalipuram Road), Chennai" },
          { "@type": "Place", name: "ECR (East Coast Road), Chennai" },
          { "@type": "State", name: "Tamil Nadu" },
        ],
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
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        medicalSpecialty: [
          "SpeechPathology",
          "OccupationalTherapy",
          "Physiotherapy",
          "Audiology",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Clinical Therapy & Hearing Care Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.shortDescription,
              url:
                service.slug === "hearing-care"
                  ? `${SITE_URL}/hearing-care`
                  : `${SITE_URL}/services/${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND.name,
        description:
          "Multidisciplinary therapy and hearing care centre in Sholinganallur, Chennai.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function getServiceSchema(service: ServiceInfo, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.fullDescription,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${service.imageUrl}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: [
      { "@type": "Place", name: "Sholinganallur, Chennai" },
      { "@type": "City", name: "Chennai" },
    ],
  };
}

export function getFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

import type { Metadata } from "next";

export const siteUrl = "https://erarobotics.ai";
export const siteName = "ERA Robotics";

export const phone = { display: "1300 372 268", e164: "+611300372268" };
export const email = "hello@erarobotics.ai";
export const serviceCities = [
  { name: "Sydney", country: "AU" },
  { name: "Melbourne", country: "AU" },
  { name: "Brisbane", country: "AU" },
  { name: "Adelaide", country: "AU" },
  { name: "Perth", country: "AU" },
  { name: "Auckland", country: "NZ" },
];
export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "ERA Robotics: commercial robotics and Physical AI across Australia and New Zealand",
};

type PageSeo = {
  /** Page title without the brand; the root layout template appends "| ERA Robotics". */
  title: string;
  description: string;
  /** Path of the page, e.g. "/products". */
  path: string;
};

/**
 * Per-page metadata with a self-referencing canonical, matching Open Graph
 * and Twitter tags, and the shared share image.
 */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      locale: "en_AU",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export const organizationId = `${siteUrl}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteName,
      legalName: "ERA Robotics Pty Ltd",
      url: siteUrl,
      logo: `${siteUrl}/web-app-manifest-512x512.png`,
      image: `${siteUrl}/og-image.jpg`,
      description:
        "ERA Robotics deploys commercial robotic systems across Australia and New Zealand, including autonomous cleaning, service and delivery, industrial transport, robotic mowing and quadruped robots.",
      email,
      telephone: phone.e164,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: phone.e164,
        email,
        areaServed: ["AU", "NZ"],
        availableLanguage: ["English"],
      },
      areaServed: [
        { "@type": "Country", name: "Australia" },
        { "@type": "Country", name: "New Zealand" },
        ...serviceCities.map((city) => ({
          "@type": "City",
          name: city.name,
          containedInPlace: {
            "@type": "Country",
            name: city.country === "AU" ? "Australia" : "New Zealand",
          },
        })),
      ],
      knowsAbout: [
        "Commercial cleaning robots",
        "Service and delivery robots",
        "Autonomous mobile robots",
        "Robotic lawn mowers",
        "Quadruped robots",
        "Physical AI",
      ],
      sameAs: [
        "https://www.linkedin.com/company/erarobotics",
        "https://www.youtube.com/@erarobotics",
        "https://www.facebook.com/erarobotics",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      inLanguage: "en-AU",
      publisher: { "@id": organizationId },
    },
  ],
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

type ServiceSchema = {
  name: string;
  description: string;
  path: string;
  serviceTypes: string[];
  areaServed: object | object[];
  audience?: string;
};

/** A Service offered by ERA, linked to the Organization defined in the root layout. */
export function serviceJsonLd({ name, description, path, serviceTypes, areaServed, audience }: ServiceSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${path}#service`,
    name,
    description,
    url: `${siteUrl}${path}`,
    serviceType: serviceTypes,
    provider: { "@type": "Organization", "@id": organizationId, name: siteName, url: siteUrl },
    areaServed,
    ...(audience ? { audience: { "@type": "BusinessAudience", name: audience } } : {}),
  };
}

export const countriesServed = [
  { "@type": "Country", name: "Australia" },
  { "@type": "Country", name: "New Zealand" },
];

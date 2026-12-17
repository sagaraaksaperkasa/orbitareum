import {
  CONTACT_EMAIL,
  CONTACT_HOURS,
  WHATSAPP_NUMBER,
} from "@/constants/contact";
import { services, servicesCopy } from "@/constants/services";
import {
  COMPANY_ADDRESS,
  FOUNDING_YEAR,
  LEGAL_NAME,
  LOCALE,
  SERVICE_AREA,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  TAGLINE,
} from "@/constants/site";
import { heroContent } from "@/constants/hero";

interface SchemaNode {
  [key: string]:
    | string
    | number
    | boolean
    | SchemaNode
    | SchemaNode[]
    | string[]
    | undefined;
}

export interface JsonLdGraph {
  "@context": "https://schema.org";
  "@graph": SchemaNode[];
}

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;

function isRealLegalName(name: string): boolean {
  return name.trim().length > 0 && name !== "NAMA PT" && !name.startsWith("TODO:");
}

function getHoursSpecification(): SchemaNode {
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: CONTACT_HOURS.days.map((day) => `https://schema.org/${day}`),
    opens: CONTACT_HOURS.opens,
    closes: CONTACT_HOURS.closes,
  };
}

export function createGlobalSchema(): JsonLdGraph {
  const logoUrl = `${SITE_URL}/logo-gram.png`;
  const organization: SchemaNode = {
    "@type": "Organization",
    "@id": organizationId,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
    },
    description: heroContent.subheading,
    slogan: TAGLINE,
    areaServed: {
      "@type": "Country",
      name: SERVICE_AREA,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: `+${WHATSAPP_NUMBER}`,
      email: CONTACT_EMAIL,
      availableLanguage: ["id"],
      hoursAvailable: [getHoursSpecification()],
    },
    ...(isRealLegalName(LEGAL_NAME) ? { legalName: LEGAL_NAME } : {}),
    ...(FOUNDING_YEAR ? { foundingDate: String(FOUNDING_YEAR) } : {}),
    ...(SOCIAL_LINKS.length > 0 ? { sameAs: SOCIAL_LINKS } : {}),
  };

  const website: SchemaNode = {
    "@type": "WebSite",
    "@id": websiteId,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: LOCALE.replace("_", "-"),
    publisher: { "@id": organizationId },
  };

  const professionalService: SchemaNode = {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#professional-service`,
    name: SITE_NAME,
    url: SITE_URL,
    description: heroContent.subheading,
    areaServed: {
      "@type": "Country",
      name: SERVICE_AREA,
    },
    parentOrganization: { "@id": organizationId },
    ...(COMPANY_ADDRESS?.trim() ? { address: COMPANY_ADDRESS.trim() } : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website, professionalService],
  };
}

export function createHomePageSchema(): JsonLdGraph {
  const serviceNodes: SchemaNode[] = services
    .filter((service) => service.kind === "layanan")
    .map((service) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/#service-${service.id}`,
      name: service.title,
      description: service.description,
      serviceType: service.title,
      provider: { "@id": organizationId },
      areaServed: {
        "@type": "Country",
        name: SERVICE_AREA,
      },
    }));

  const itemList: SchemaNode = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#service-list`,
    name: servicesCopy.servicesGroup,
    itemListElement: services
      .filter((service) => service.kind === "layanan")
      .map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@id": `${SITE_URL}/#service-${service.id}` },
      })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SITE_NAME,
        description: heroContent.subheading,
        inLanguage: LOCALE.replace("_", "-"),
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        mainEntity: { "@id": `${SITE_URL}/#service-list` },
      },
      ...serviceNodes,
      itemList,
    ],
  };
}

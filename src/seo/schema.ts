/**
 * Geradores de Dados Estruturados Schema.org (JSON-LD)
 * Arquitetura unificada com @id consistente e entidade única sem duplicidade.
 */

import { BUSINESS_DATA } from "../data/business";
import { CityData } from "../data/cities";
import { ServiceItem } from "../data/services";

const cleanBaseUrl = BUSINESS_DATA.baseUrl.replace(/\/+$/, "");

export const BUSINESS_ID = `${cleanBaseUrl}/#business`;
export const WEBSITE_ID = `${cleanBaseUrl}/#website`;

const LOGO_URL = `${cleanBaseUrl}/images/CONSTRU%C3%87%C3%83O%20E%20REFORMAS%20DE%20CASAS%20EM%20SAO%20PEDRO%20DA%20ALDEIA%20RJ-favicon.png`;
const IMAGE_URL = `${cleanBaseUrl}/images/CONSTRU%C3%87%C3%83O%20E%20REFORMAS%20DE%20CASAS%20EM%20SAO%20PEDRO%20DA%20ALDEIA%20RJ.png`;

/**
 * Entidade principal única da empresa (HomeAndConstructionBusiness),
 * referenciada por @id em todo o site, atendendo às 7 cidades da Região dos Lagos.
 */
export function generateLocalBusinessSchema(): Record<string, unknown> {
  return {
    "@type": "HomeAndConstructionBusiness",
    "@id": BUSINESS_ID,
    "name": BUSINESS_DATA.name,
    "alternateName": "Construção Civil e Reformas em São Pedro da Aldeia RJ",
    "description": BUSINESS_DATA.tagline,
    "url": `${cleanBaseUrl}/`,
    "logo": LOGO_URL,
    "image": IMAGE_URL,
    "telephone": BUSINESS_DATA.phone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_DATA.address.street,
      "addressLocality": BUSINESS_DATA.address.city,
      "addressRegion": BUSINESS_DATA.address.stateCode,
      "postalCode": BUSINESS_DATA.address.postalCode,
      "addressCountry": BUSINESS_DATA.address.country,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": BUSINESS_DATA.geo.latitude,
      "longitude": BUSINESS_DATA.geo.longitude,
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "São Pedro da Aldeia",
        "sameAs": "https://pt.wikipedia.org/wiki/S%C3%A3o_Pedro_da_Aldeia",
      },
      { "@type": "City", "name": "Cabo Frio" },
      { "@type": "City", "name": "Armação dos Búzios" },
      { "@type": "City", "name": "Arraial do Cabo" },
      { "@type": "City", "name": "Iguaba Grande" },
      { "@type": "City", "name": "Araruama" },
      { "@type": "City", "name": "Saquarema" },
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "13:00",
      },
    ],
  };
}

/**
 * Serviço prestado em uma cidade específica, vinculado à entidade única da empresa via @id.
 */
export function generateCityServiceSchema(city: CityData): Record<string, unknown> {
  const cityUrl = `${cleanBaseUrl}/${city.slug}/`;
  return {
    "@type": "Service",
    "@id": `${cityUrl}#service`,
    "name": `Construção e Reformas em ${city.name} ${city.stateCode}`,
    "serviceType": "Construção Civil e Reformas",
    "description": city.seoDescription,
    "url": cityUrl,
    "provider": { "@id": BUSINESS_ID },
    "areaServed": {
      "@type": "City",
      "name": city.name,
    },
  };
}

/**
 * WebPage de cidade vinculada ao @id principal do site e da empresa.
 */
export function generateCityWebPageSchema(city: CityData): Record<string, unknown> {
  const cityUrl = `${cleanBaseUrl}/${city.slug}/`;
  return {
    "@type": "WebPage",
    "@id": `${cityUrl}#webpage`,
    "name": city.seoTitle,
    "description": city.seoDescription,
    "url": cityUrl,
    "isPartOf": { "@id": WEBSITE_ID },
    "about": { "@id": BUSINESS_ID },
    "mainEntity": { "@id": `${cityUrl}#service` },
  };
}

export function generateServiceSchema(
  service: ServiceItem,
  cityName: string = "São Pedro da Aldeia"
): Record<string, unknown> {
  const serviceUrl = `${cleanBaseUrl}/servicos/${service.slug}/`;
  const toAbs = (url: string) =>
    url.startsWith("http") ? url : `${cleanBaseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  const images = [
    ...(service.heroImage ? [toAbs(service.heroImage)] : []),
    ...(service.secondaryImage ? [toAbs(service.secondaryImage)] : []),
  ];
  return {
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    "name": `${service.name} em ${cityName}`,
    "serviceType": service.name,
    "description": service.shortDescription,
    "url": serviceUrl,
    ...(images.length > 0 ? { "image": images.length === 1 ? images[0] : images } : {}),
    "provider": { "@id": BUSINESS_ID },
    "areaServed": {
      "@type": "City",
      "name": cityName,
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => {
      const resolvedUrl = item.url.startsWith("http")
        ? item.url
        : item.url === "/"
          ? `${cleanBaseUrl}/`
          : `${cleanBaseUrl}${item.url.endsWith("/") ? item.url : `${item.url}/`}`;
      return {
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": resolvedUrl,
      };
    }),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };
}

export function generateWebSiteSchema(): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    "name": BUSINESS_DATA.name,
    "url": `${cleanBaseUrl}/`,
    "publisher": { "@id": BUSINESS_ID },
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${cleanBaseUrl}/cidades/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateWebApplicationSchema(): Record<string, unknown> {
  const calcUrl = `${cleanBaseUrl}/calculadora-de-construcao-e-reforma/`;
  return {
    "@type": "WebApplication",
    "@id": `${calcUrl}#webapp`,
    "name": "Calculadora de Obra e Reforma | São Pedro da Aldeia RJ",
    "url": calcUrl,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "browserRequirements": "Requires JavaScript. Requires HTML5.",
    "description": "Simulador interativo de obras residenciais e comerciais para cálculo de prazos, etapas e equipe necessária na Região dos Lagos RJ.",
    "provider": { "@id": BUSINESS_ID },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "BRL",
    },
  };
}

export function generateWebPageSchema(
  title: string,
  description: string,
  url: string
): Record<string, unknown> {
  const normalizedUrl = url.startsWith("http")
    ? url
    : `${cleanBaseUrl}${url.endsWith("/") ? url : `${url}/`}`;
  return {
    "@type": "WebPage",
    "@id": `${normalizedUrl}#webpage`,
    "name": title,
    "description": description,
    "url": normalizedUrl,
    "isPartOf": { "@id": WEBSITE_ID },
    "about": { "@id": BUSINESS_ID },
    "publisher": { "@id": BUSINESS_ID },
  };
}

export function generateCollectionPageSchema(
  title: string,
  description: string,
  url: string,
  items: { name: string; url: string; description?: string }[]
): Record<string, unknown> {
  const normalizedUrl = url.startsWith("http")
    ? url
    : `${cleanBaseUrl}${url.endsWith("/") ? url : `${url}/`}`;
  return {
    "@type": "CollectionPage",
    "@id": `${normalizedUrl}#webpage`,
    "name": title,
    "description": description,
    "url": normalizedUrl,
    "isPartOf": { "@id": WEBSITE_ID },
    "about": { "@id": BUSINESS_ID },
    "publisher": { "@id": BUSINESS_ID },
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "url": item.url.startsWith("http") ? item.url : `${cleanBaseUrl}${item.url}`,
        "description": item.description,
      })),
    },
  };
}

/**
 * Normaliza uma lista de schemas em um único objeto @graph sem duplicidade de @id.
 */
export function toJsonLdGraph(
  schemas: Record<string, unknown> | Record<string, unknown>[]
): Record<string, unknown> {
  const rawList = Array.isArray(schemas) ? schemas : [schemas];
  const seenIds = new Set<string>();
  const graph: Record<string, unknown>[] = [];

  for (const item of rawList) {
    if (!item || typeof item !== "object") continue;
    const { ["@context"]: _ctx, ...rest } = item;
    const id = typeof rest["@id"] === "string" ? rest["@id"] : undefined;
    if (id) {
      if (seenIds.has(id)) continue;
      seenIds.add(id);
    }
    graph.push(rest);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

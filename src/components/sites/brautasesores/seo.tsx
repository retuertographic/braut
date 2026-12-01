import type { Metadata } from "next";
import { CONTACT, SITE_URL } from "./data";

/* Server-side SEO helpers: absolute URLs, per-page metadata and JSON-LD. */

const TRAILING_SLASH = process.env.STATIC_EXPORT === "1";

export const SITE_NAME = "BRAUT Asesores";

/** Absolute URL of a local route, matching how the site is served. */
export function pageUrl(path: string) {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path}${TRAILING_SLASH ? "/" : ""}`;
}

const OG_IMAGE = `${SITE_URL}/sites/brautasesores/og-image.jpg`;

type PageMeta = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
}: PageMeta): Metadata {
  const url = pageUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "es_ES",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@BRAUTasesores",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be emitted as raw script content; escape "<" to keep it inert.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AccountingService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        description:
          "Asesoría fiscal, contable y legal online para autónomos, pymes y emprendedores, con sedes en Barcelona y Tenerife.",
        url: pageUrl("/"),
        logo: `${SITE_URL}/sites/brautasesores/sin-titulo-4-1-1.webp`,
        image: OG_IMAGE,
        email: CONTACT.email,
        telephone: "+34626744820",
        priceRange: "€€",
        address: {
          "@type": "PostalAddress",
          streetAddress: "C/ Calderón de la Barca, 2",
          postalCode: "38005",
          addressLocality: "Santa Cruz de Tenerife",
          addressRegion: "Santa Cruz de Tenerife",
          addressCountry: "ES",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: CONTACT.lat,
          longitude: CONTACT.lng,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:30",
            closes: "15:00",
          },
        ],
        areaServed: { "@type": "Country", name: "España" },
        sameAs: [CONTACT.linkedin, CONTACT.twitter, CONTACT.facebook],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: pageUrl("/"),
        name: SITE_NAME,
        inLanguage: "es-ES",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const all = [{ name: "Inicio", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

/* Routes listed in sitemap.xml, with their breadcrumb names. */
export const SITE_ROUTES: { path: string; name: string; priority: number }[] = [
  { path: "/", name: "Inicio", priority: 1 },
  { path: "/servicios", name: "Servicios", priority: 0.9 },
  { path: "/servicios/autonomos", name: "Autónomos", priority: 0.8 },
  { path: "/servicios/pymes", name: "Pymes", priority: 0.8 },
  { path: "/servicios/emprendedores", name: "Emprendedores", priority: 0.8 },
  { path: "/conocenos", name: "Conócenos", priority: 0.7 },
  { path: "/contacto", name: "Contacto", priority: 0.7 },
  { path: "/sitemap", name: "Sitemap", priority: 0.2 },
  { path: "/cookies", name: "Cookies", priority: 0.1 },
  { path: "/aviso-legal", name: "Aviso legal", priority: 0.1 },
  {
    path: "/politica-de-privacidad",
    name: "Política de privacidad",
    priority: 0.1,
  },
];

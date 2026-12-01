import type { Metadata } from "next";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/components/sites/brautasesores/seo";
import { SitemapTree } from "@/components/sites/brautasesores/legal/SitemapTree";

export const metadata: Metadata = pageMetadata({
  title: "Sitemap",
  description: "Mapa del sitio de BRAUT Asesores con todas sus páginas.",
  path: "/sitemap",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Sitemap", path: "/sitemap" }])}
      />
      <section className="bxm-page">
        <div className="bx-container">
          <h1>Sitemap</h1>
          <SitemapTree />
        </div>
      </section>
    </>
  );
}

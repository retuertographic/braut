import type { Metadata } from "next";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/components/sites/brautasesores/seo";
import { COOKIES_HTML } from "@/components/sites/brautasesores/legal/content";
import { LegalPage } from "@/components/sites/brautasesores/legal/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Política de cookies",
  description:
    "Política de cookies de BRAUT Asesores: qué cookies utiliza esta web, con qué finalidad y cómo desactivarlas.",
  path: "/cookies",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Cookies", path: "/cookies" }])}
      />
      <LegalPage title="Política de cookies" html={COOKIES_HTML} />
    </>
  );
}

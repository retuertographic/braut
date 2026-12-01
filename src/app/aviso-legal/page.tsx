import type { Metadata } from "next";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/components/sites/brautasesores/seo";
import { AVISO_LEGAL_HTML } from "@/components/sites/brautasesores/legal/content";
import { LegalPage } from "@/components/sites/brautasesores/legal/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Aviso legal",
  description:
    "Aviso legal de BRAUT Asesores: datos del titular y condiciones de uso del sitio web.",
  path: "/aviso-legal",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Aviso legal", path: "/aviso-legal" }])}
      />
      <LegalPage title="Aviso legal" html={AVISO_LEGAL_HTML} />
    </>
  );
}

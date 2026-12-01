import type { Metadata } from "next";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/components/sites/brautasesores/seo";
import { PRIVACIDAD_HTML } from "@/components/sites/brautasesores/legal/content";
import { LegalPage } from "@/components/sites/brautasesores/legal/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Política de privacidad",
  description:
    "Política de privacidad de BRAUT Asesores: finalidad, legitimación y conservación de los datos personales y derechos de las personas usuarias.",
  path: "/politica-de-privacidad",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Política de privacidad", path: "/politica-de-privacidad" },
        ])}
      />
      <LegalPage title="Política de privacidad" html={PRIVACIDAD_HTML} />
    </>
  );
}

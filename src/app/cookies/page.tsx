import type { Metadata } from "next";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/components/sites/brautasesores/seo";
import { ManageConsentButton } from "@/components/sites/brautasesores/CookieConsent";
import { COOKIES_HTML, COOKIES_USED_HTML } from "@/components/sites/brautasesores/legal/content";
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
      <LegalPage title="Política de cookies" html={`${COOKIES_HTML} <p>&nbsp;</p> ${COOKIES_USED_HTML}`}>
        <p className="bxl-consent">
          <ManageConsentButton className="bx-btn-send" />
        </p>
      </LegalPage>
    </>
  );
}

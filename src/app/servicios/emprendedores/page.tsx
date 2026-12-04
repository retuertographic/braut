import type { Metadata } from "next";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/components/sites/brautasesores/seo";
import type { IconType } from "react-icons";
import { FaFingerprint, FaUser } from "react-icons/fa";
import { ASSET } from "@/components/sites/brautasesores/data";
import { PageHero } from "@/components/sites/brautasesores/PageHero";
import {
  FormSection,
  ServiceIntro,
  ServicesButton,
} from "@/components/sites/brautasesores/services/ServiceBlocks";
import { ShareSection } from "@/components/sites/brautasesores/ShareSection";

export const metadata: Metadata = pageMetadata({
  title: "Asesoría para emprendedores",
  description:
    "¿Vas a emprender? Te asesoramos para elegir entre autónomo o S.L., tramitamos gratis tu alta censal en la AEAT y la ATC y solicitamos tu firma digital. Infórmate sin compromiso.",
  path: "/servicios/emprendedores",
});

/*
 * Services for entrepreneurs, one per column. Per the client (Dec 2026) the only free service is
 * the census registration with the AEAT and the ATC; company formation, trademark registration,
 * financing and "three free months" were removed because BRAUT does not offer them.
 */
const COLUMNS: { icon: IconType; title: string }[][] = [
  [{ icon: FaUser, title: "ALTA CENSAL GRATUITA EN AEAT\u00a0Y\u00a0ATC" }],
  [{ icon: FaFingerprint, title: "SOLICITUD DE FIRMA DIGITAL" }],
];

export default function Emprendedores() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Servicios", path: "/servicios" },
          { name: "Emprendedores", path: "/servicios/emprendedores" },
        ])}
      />
      <PageHero />
      <ServiceIntro image={`${ASSET}/admin2.webp`} title="Emprendedores">
        ¿Quieres crear una empresa? ¿Tienes dudas sobre tu negocio? ¿Necesitas
        asesoramiento para saber si te conviene ser autónomo o montar una S.L.?
        Si trabajas con nosotros no tendrás que preocuparte por las situaciones
        que se te puedan presentar en el día a día de tu negocio. Infórmate sin
        compromiso.
      </ServiceIntro>
      <section className="bxs-features">
        <div className="bx-container bxs-features-grid bxs-features-grid--2">
          {COLUMNS.map((col, i) => (
            <div className="bxs-features-col" key={i}>
              {col.map(({ icon: Icon, title }) => (
                <div className="bxs-feature" key={title}>
                  <span className="bxs-feature-icon" aria-label={title}>
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      <ServicesButton label="Servicios" variant="top" />
      <FormSection title="Pide presupuesto" />
      <ServicesButton label="Todos los servicios" variant="bottom" />
      <ShareSection
        path="/servicios/emprendedores"
        title="Emprendedores"
        className="bxs-share-light"
      />
    </>
  );
}

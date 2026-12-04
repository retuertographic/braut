import type { Metadata } from "next";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/components/sites/brautasesores/seo";
import type { IconType } from "react-icons";
import { FaFingerprint, FaHandshake, FaPenNib, FaUser } from "react-icons/fa";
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
    "¿Vas a emprender? Primera reunión gratuita, alta censal gratuita en la AEAT y la ATC, firma digital sin honorarios y constitución de sociedades coordinada con la notaría.",
  path: "/servicios/emprendedores",
});

/*
 * Services for entrepreneurs, as confirmed by the client (Dec 2026):
 * - free: first meeting, census registration (AEAT + ATC) and the digital-signature application
 *   (no fee from BRAUT; companies pay the official 24 € charge themselves);
 * - company formation is offered (coordinated with the notary) but is not free.
 * Trademark registration, financing and "three free months" are not offered.
 */
const FEATURES: { icon: IconType; title: string; note: string }[] = [
  {
    icon: FaHandshake,
    title: "PRIMERA REUNIÓN GRATUITA",
    note: "Analizamos tu proyecto sin compromiso.",
  },
  {
    icon: FaUser,
    title: "ALTA CENSAL GRATUITA EN AEAT\u00a0Y\u00a0ATC",
    note: "Agencia Tributaria y Agencia Tributaria Canaria.",
  },
  {
    icon: FaFingerprint,
    title: "SOLICITUD DE FIRMA DIGITAL GRATUITA",
    note: "Sin honorarios. En empresas, la tasa oficial de 24\u00a0€ la abona el cliente.",
  },
  {
    icon: FaPenNib,
    title: "CONSTITUCIÓN DE SOCIEDADES",
    note: "Coordinamos con la notaría y tramitamos todo el proceso.",
  },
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
          {FEATURES.map(({ icon: Icon, title, note }) => (
            <div className="bxs-features-col" key={title}>
              <div className="bxs-feature">
                <span className="bxs-feature-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p className="bxs-feature-note">{note}</p>
              </div>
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

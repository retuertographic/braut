import type { Metadata } from "next";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/components/sites/brautasesores/seo";
import { ASSET } from "@/components/sites/brautasesores/data";
import { PageHero } from "@/components/sites/brautasesores/PageHero";
import {
  FormSection,
  PlanCard,
  ServiceIntro,
  ServicesButton,
} from "@/components/sites/brautasesores/services/ServiceBlocks";
import { ShareSection } from "@/components/sites/brautasesores/ShareSection";

export const metadata: Metadata = pageMetadata({
  title: "Asesoría para pymes",
  description:
    "Asesoría online para pymes: paquetes y plan a medida para la gestión fiscal, contable y legal de tu empresa. Pide presupuesto sin compromiso.",
  path: "/servicios/pymes",
});

export default function Pymes() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Servicios", path: "/servicios" },
          { name: "Pymes", path: "/servicios/pymes" },
        ])}
      />
      <PageHero />
      <ServiceIntro image={`${ASSET}/admin1.webp`} title="Pymes">
        En&nbsp;BRAUT ASESORES&nbsp;sabemos que cada empresa es
        diferente.&nbsp;Elige el paquete que mejor se adapte a tu negocio o bien
        pídenos que te asesoremos:
      </ServiceIntro>
      <PlanCard />
      <ServicesButton label="Servicios" variant="top" />
      <FormSection title="Pide presupuesto" />
      <ServicesButton label="Todos los servicios" variant="bottom" />
      <ShareSection
        path="/servicios/pymes"
        title="Pymes"
        className="bxs-share-light"
      />
    </>
  );
}

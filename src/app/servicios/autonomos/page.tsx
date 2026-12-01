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
  title: "Asesoría para autónomos",
  description:
    "Asesoría online para autónomos: plan a medida con gestión fiscal, contable y legal adaptada a tu actividad profesional. Pide presupuesto sin compromiso.",
  path: "/servicios/autonomos",
});

export default function Autonomos() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Servicios", path: "/servicios" },
          { name: "Autónomos", path: "/servicios/autonomos" },
        ])}
      />
      <PageHero />
      <ServiceIntro image={`${ASSET}/admin.webp`} title="Autónomos">
        En&nbsp;BRAUT ASESORES&nbsp;entendemos que cada profesional es
        diferente, por ello buscamos adaptarnos de la mejor manera posible a tu
        negocio o actividad profesional:
      </ServiceIntro>
      <PlanCard />
      <ServicesButton label="Servicios" variant="top" />
      <FormSection title="Pide presupuesto" />
      <ServicesButton label="Todos los servicios" variant="bottom" />
      <ShareSection
        path="/servicios/autonomos"
        title="Autónomos"
        className="bxs-share-light"
      />
    </>
  );
}

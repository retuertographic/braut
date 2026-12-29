import { CONTACT } from "./data";
import { AVISO_LEGAL_HTML, COOKIES_HTML, COOKIES_USED_HTML, PRIVACIDAD_HTML } from "./legal/content";
import { pageUrl } from "./seo";
import { FAQ } from "./services/faq";

/* Content for /llms.txt, /llm.txt and /llms-full.txt (https://llmstxt.org), in Markdown. */

const KEY_FACTS = `- Modelo de trabajo: atención online por teléfono, email, videoconferencia o mensajería instantánea; nunca es necesario visitar la oficina, aunque se puede pedir cita presencial en Barcelona o Tenerife.
- Requisitos para ser cliente: tener el régimen fiscal establecido en España, conexión a internet y ser autónomo, pyme o emprendedor.
- Precios: más competitivos que una asesoría tradicional gracias al ahorro en desplazamientos, material, consumibles y archivo.
- Sin permanencia: no existe ningún contrato de permanencia.
- Dirección: ${CONTACT.address}.
- Teléfono / WhatsApp: +34 626 744 820.
- Email: ${CONTACT.email}.
- Horario: lunes a viernes, de 9:30 a 15:00.`;

const INTRO = `# BRAUT Asesores

> BRAUT ASESORES es una asesoría fiscal, contable y legal para autónomos, pymes y emprendedores, orientada a los nuevos tiempos. Trabaja de forma online en toda España (Península, Canarias, Ceuta y Melilla) y dispone de sedes en Barcelona y Santa Cruz de Tenerife para citas presenciales.`;

export function llmsSummary() {
  return `${INTRO}

Datos clave:

${KEY_FACTS}

## Servicios

- [Servicios](${pageUrl("/servicios")}): catálogo completo — política fiscal y calendario de impuestos; altas de actividad, censales, IAE y operador intracomunitario; declaraciones de Sociedades, Renta y Patrimonio, IVA/IGIC, retenciones de IRPF, Intrastat y pagos fraccionados; escritos, recursos y reclamaciones ante la Administración Tributaria; asistencia en inspecciones; Libros Oficiales y Cuentas Anuales en el Registro Mercantil; asesoramiento fiscal, contable y legal permanente. Incluye preguntas frecuentes.
- [Autónomos](${pageUrl("/servicios/autonomos")}): plan a medida para profesionales autónomos, con servicio integral y personalizado.
- [Pymes](${pageUrl("/servicios/pymes")}): paquetes y plan a medida adaptados a cada empresa.
- [Emprendedores](${pageUrl("/servicios/emprendedores")}): ayuda para crear empresa o elegir entre autónomo y S.L.; primera reunión gratuita, alta censal gratuita en la AEAT y la ATC, solicitud de firma digital sin honorarios (en empresas, la tasa oficial de 24 € la paga el cliente) y constitución de sociedades coordinada con la notaría (servicio no gratuito).

## Empresa y contacto

- [Inicio](${pageUrl("/")}): presentación de la asesoría, planes por tipo de cliente y cómo trabaja (nos envía sus documentos, procesamos sus datos, le presentamos sus obligaciones, elaboramos sus informes, siempre listos para consultar).
- [Conócenos](${pageUrl("/conocenos")}): por qué elegirnos (profesionalidad, compromiso, experiencia) y qué hacemos.
- [Contacto](${pageUrl("/contacto")}): formulario de contacto, mapa y datos de la oficina de Santa Cruz de Tenerife.
- [Contenido completo](${pageUrl("/llms-full.txt").replace(/\/$/, "")}): todo el texto de la web en un único documento.

## Optional

- [Política de privacidad](${pageUrl("/politica-de-privacidad")})
- [Aviso legal](${pageUrl("/aviso-legal")})
- [Política de cookies](${pageUrl("/cookies")})
- [Sitemap](${pageUrl("/sitemap")})
`;
}

/* Legal HTML (from the source site) to readable Markdown-ish text. */
function htmlToText(html: string) {
  return html
    .replace(/<h[1-6][^>]*>/g, "\n\n### ")
    .replace(/<\/h[1-6]>/g, "\n")
    .replace(/<li[^>]*>/g, "\n- ")
    .replace(/<\/(p|div|ul|ol)>/g, "\n")
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, " ")
    .replace(/\n /g, "\n")
    .replace(/(### )\s+/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function llmsFull() {
  /* Source questions are uppercase: convert to sentence case, keeping the brand name. */
  const sentence = (q: string) =>
    q
      .toLowerCase()
      .replace(/braut asesores/g, "BRAUT ASESORES")
      .replace(/^([¿¡]?)(\p{L})/u, (_, p: string, c: string) => p + c.toUpperCase());
  const faq = FAQ.map((f) => `### ${sentence(f.q)}\n\n${f.a}`).join("\n\n");
  return `${INTRO}

Fuente: ${pageUrl("/")} — documento con el contenido completo de la web para modelos de lenguaje.

## Datos clave

${KEY_FACTS}

## Quiénes somos

BRAUT ASESORES es una asesoría para autónomos, pymes y emprendedores orientada a los nuevos tiempos. Proporcionamos una experiencia presencial y online que permite una conexión total entre cliente y asesoría a pesar de la distancia. En el desarrollo de nuestra actividad nunca necesitará visitarnos.

Siempre habrá una forma de comunicación que se adapte a su necesidad concreta; teléfono, mail, videoconferencia, mensajería instantánea o, si le conviene, citación personal en cualquiera de nuestras sedes de Barcelona o Tenerife.

Gracias al componente online logramos reducir los procesos burocráticos y tiempo en desplazamientos. Ello nos permite ofrecer los precios más competitivos.

BRAUT ASESORES está disponible desde cualquier lugar del mundo siempre y cuando se tenga el régimen fiscal establecido en España (Península, Canarias o Ceuta y Melilla). Sólo se necesita un ordenador y conexión a internet.

Valores: profesionalidad, compromiso y experiencia. Lema: «Ser profesional no depende de la profesión que ejerzas sino de lo humana que la hagas».

Cómo trabajamos: 1) nos envía sus documentos; 2) procesamos sus datos; 3) le presentamos sus obligaciones; 4) elaboramos sus informes; 5) sus informes, siempre listos para consultar.

## Servicios (${pageUrl("/servicios")})

BRAUT ASESORES ofrece todo tipo de servicios para el desarrollo de su actividad:

1. Definición de su política fiscal, impuestos, exenciones y calendario fiscal.
2. Tramitación de: alta de actividad económica; altas, bajas y modificaciones censales; altas y bajas IAE, Operador Intracomunitario, Registro de devolución mensual del IVA/IGIC; aplazamientos.
3. Preparación y presentación de declaraciones tributarias: Impuesto de Sociedades y sus pagos a cuenta; Declaración de la Renta y Patrimonio; IVA/IGIC; retenciones de IRPF; operaciones intracomunitarias e Intrastat; pagos fraccionados en estimación directa y en estimación objetiva; declaración anual de operaciones con terceras personas y de entidades en atribución de rentas; cualquier otra declaración exigida por las particularidades del cliente.
4. Preparación de escritos dirigidos a la Administración Tributaria, recursos y reclamaciones.
5. Asistencia ante Inspecciones Tributarias.
6. Presentación de Libros Oficiales y Cuentas Anuales ante el Registro Mercantil.
7. Asesoramiento integral permanente tanto en lo relativo a lo fiscal, como a lo contable y legal y a la gestión del día a día de su negocio.

### Autónomos (${pageUrl("/servicios/autonomos")})

En BRAUT ASESORES entendemos que cada profesional es diferente, por ello buscamos adaptarnos de la mejor manera posible a tu negocio o actividad profesional. Plan a medida: diseñado para aquellos que buscan un servicio integral y personalizado; nos adaptamos a tus necesidades específicas para ofrecerte un soporte completo.

### Pymes (${pageUrl("/servicios/pymes")})

En BRAUT ASESORES sabemos que cada empresa es diferente. Elige el paquete que mejor se adapte a tu negocio o bien pídenos que te asesoremos. Plan a medida: servicio integral y personalizado.

### Emprendedores (${pageUrl("/servicios/emprendedores")})

¿Quieres crear una empresa? ¿Tienes dudas sobre tu negocio? ¿Necesitas asesoramiento para saber si te conviene ser autónomo o montar una S.L.? Si trabajas con nosotros no tendrás que preocuparte por las situaciones que se te puedan presentar en el día a día de tu negocio. Infórmate sin compromiso.

- Primera reunión gratuita.
- Alta censal gratuita en la AEAT (Agencia Tributaria) y la ATC (Agencia Tributaria Canaria).
- Solicitud de firma digital gratuita: BRAUT ASESORES no cobra honorarios; en el caso de empresas, la tasa oficial de 24 € la abona el cliente.
- Constitución de sociedades: coordinamos con la notaría y tramitamos todo el proceso. Es un servicio de pago (no gratuito).

## Preguntas frecuentes

${faq}

## Contacto (${pageUrl("/contacto")})

- Dirección: ${CONTACT.address}.
- Teléfono / WhatsApp: +34 626 744 820.
- Email: ${CONTACT.email}.
- Horario: lunes a viernes, de 9:30 a 15:00.
- LinkedIn: ${CONTACT.linkedin}
- X (Twitter): ${CONTACT.x}
- Facebook: ${CONTACT.facebook}

## Aviso legal

${htmlToText(AVISO_LEGAL_HTML)}

## Política de privacidad

${htmlToText(PRIVACIDAD_HTML)}

## Política de cookies

${htmlToText(COOKIES_HTML)}

${htmlToText(COOKIES_USED_HTML)}
`;
}

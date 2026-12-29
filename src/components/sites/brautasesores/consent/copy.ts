import { COOKIES_URL, LEGAL_NOTICE_URL, PRIVACY_URL } from "../data";

/* Cookie notice texts, the same ones used on lapalmaweb.com (opt-in, four categories). */

export const consentCategories = ["functional", "preferences", "statistics", "marketing"] as const;
export type ConsentCategory = (typeof consentCategories)[number];
/** Categories the visitor can switch on or off ("functional" is always active). */
export type OptionalCategory = Exclude<ConsentCategory, "functional">;

export const CONSENT_COPY: {
  title: string;
  message: string;
  alwaysActive: string;
  categories: Record<ConsentCategory, { title: string; description: string }>;
  accept: string;
  deny: string;
  viewPreferences: string;
  savePreferences: string;
  manage: string;
  close: string;
  links: { label: string; href: string }[];
} = {
  title: "Gestionar el consentimiento",
  message:
    "Para ofrecer las mejores experiencias, utilizamos tecnologías como las cookies para almacenar y/o acceder a la información del dispositivo. El consentimiento de estas tecnologías nos permitirá procesar datos como el comportamiento de navegación o las identificaciones únicas en este sitio. No consentir o retirar el consentimiento puede afectar negativamente a ciertas características y funciones.",
  alwaysActive: "Siempre activo",
  categories: {
    functional: {
      title: "Funcional",
      description:
        "El almacenamiento o acceso técnico es estrictamente necesario para el propósito legítimo de permitir el uso de un servicio específico explícitamente solicitado por el abonado o usuario, o con el único propósito de llevar a cabo la transmisión de una comunicación a través de una red de comunicaciones electrónicas.",
    },
    preferences: {
      title: "Preferencias",
      description:
        "El almacenamiento o acceso técnico es necesario para la finalidad legítima de almacenar preferencias no solicitadas por el abonado o usuario.",
    },
    statistics: {
      title: "Estadísticas",
      description: "El almacenamiento o acceso técnico que es utilizado exclusivamente con fines estadísticos.",
    },
    marketing: {
      title: "Marketing",
      description:
        "El almacenamiento o acceso técnico es necesario para crear perfiles de usuario para enviar publicidad, o para rastrear al usuario en una web o en varias web con fines de marketing similares.",
    },
  },
  accept: "Aceptar",
  deny: "Denegar",
  viewPreferences: "Ver preferencias",
  savePreferences: "Guardar preferencias",
  manage: "Gestionar consentimiento",
  close: "Cerrar y denegar",
  links: [
    { label: "Política de cookies", href: COOKIES_URL },
    { label: "Política de privacidad", href: PRIVACY_URL },
    { label: "Aviso legal", href: LEGAL_NOTICE_URL },
  ],
};

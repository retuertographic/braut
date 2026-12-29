import type { Metadata } from "next";
import {
  Archivo_Narrow,
  Fjalla_One,
  Heebo,
  Lato,
  Montserrat,
  Nunito,
  Open_Sans,
  Poppins,
  Varela_Round,
} from "next/font/google";
import "./globals.css";
import "./braut.css";
import "./braut-legal.css";
import "./braut-servicios.css";
import "./braut-about.css";
import { CookieConsent } from "@/components/sites/brautasesores/CookieConsent";
import { Footer } from "@/components/sites/brautasesores/Footer";
import { Header } from "@/components/sites/brautasesores/Header";
import { GTM_HEAD_SCRIPT } from "@/components/sites/brautasesores/consent/gtm";
import { CONSENT_HEAD_SCRIPT } from "@/components/sites/brautasesores/consent/store";
import { SITE_URL } from "@/components/sites/brautasesores/data";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

/* Only the main Montserrat weights are preloaded; secondary families load on demand where a page uses them. */
/* Extra Montserrat weights (thin title, semibold plan card) used on the service pages. */
const montserratExtra = Montserrat({
  variable: "--font-montserrat-extra",
  subsets: ["latin"],
  weight: ["100", "300", "600", "800", "900"],
  preload: false,
});

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400"], preload: false });

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  preload: false,
});

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const archivoNarrow = Archivo_Narrow({
  variable: "--font-archivo-narrow",
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const varelaRound = Varela_Round({
  variable: "--font-varela-round",
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

const fjallaOne = Fjalla_One({
  variable: "--font-fjalla-one",
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "BRAUT Asesores | Asesoría online para autónomos, pymes y emprendedores",
    template: "%s | BRAUT Asesores",
  },
  description:
    "Asesoría fiscal, contable y legal online para autónomos, pymes y emprendedores en toda España. Sedes en Barcelona y Tenerife.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sites/brautasesores/recurso-1mdpi1.png` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = [
    montserrat.variable,
    openSans.variable,
    heebo.variable,
    archivoNarrow.variable,
    varelaRound.variable,
    lato.variable,
    fjallaOne.variable,
    nunito.variable,
    poppins.variable,
    montserratExtra.variable,
  ].join(" ");

  return (
    /* suppressHydrationWarning: the consent script sets data-consent on <html> before hydration. */
    <html lang="es-ES" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENT_HEAD_SCRIPT }} />
        {GTM_HEAD_SCRIPT && <script dangerouslySetInnerHTML={{ __html: GTM_HEAD_SCRIPT }} />}
      </head>
      <body className="braut-body">
        <CookieConsent />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

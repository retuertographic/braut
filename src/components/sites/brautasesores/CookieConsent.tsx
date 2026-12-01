"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COOKIES_URL } from "./data";

const KEY = "cookieconsent_status";
/* Google Tag Manager container; set NEXT_PUBLIC_GTM_ID at build time to enable analytics. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

type Choice = "allow" | "deny";

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(KEY);
    if (v === "allow" || v === "deny") return v;
    return null;
  } catch {
    return null;
  }
}

function saveChoice(v: Choice) {
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    /* storage unavailable: the choice lasts for this page view only */
  }
}

let gtmLoaded = false;

/* Loads GTM only after the visitor accepts analytics cookies (RGPD / guía AEPD). */
function loadAnalytics() {
  if (!GTM_ID || gtmLoaded) return;
  gtmLoaded = true;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  document.head.appendChild(s);
}

/* Cookie notice: floating bar (no layout shift) with explicit accept / reject; a tab reopens it. */
export function CookieConsent() {
  const [state, setState] = useState<"unknown" | "banner" | "tab">("unknown");

  useEffect(() => {
    const choice = readChoice();
    if (choice === "allow") loadAnalytics();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setState(choice ? "tab" : "banner");
  }, []);

  if (state === "unknown") return null;

  if (state === "tab") {
    return (
      <button type="button" className="bx-cookie-revoke" onClick={() => setState("banner")}>
        Política de cookies
      </button>
    );
  }

  const decide = (v: Choice) => {
    saveChoice(v);
    if (v === "allow") loadAnalytics();
    setState("tab");
  };

  return (
    <div className="bx-cookie-banner" role="dialog" aria-label="Aviso de cookies">
      <p>
        Esta web utiliza cookies técnicas necesarias para su funcionamiento y, solo si las aceptas, cookies
        analíticas de terceros para obtener estadísticas de navegación y mejorar tu experiencia. Puedes aceptarlas,
        rechazarlas o consultar más información en nuestra <Link href={COOKIES_URL}>política de cookies</Link>.
      </p>
      <div className="bx-cookie-actions">
        <button type="button" className="is-secondary" onClick={() => decide("deny")}>
          Rechazar
        </button>
        <button type="button" onClick={() => decide("allow")}>
          Aceptar
        </button>
      </div>
    </div>
  );
}

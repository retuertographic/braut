"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { CONTACT, PRIVACY_URL } from "./data";

type Props = { className?: string };

type Errors = Partial<Record<"email" | "mensaje" | "policy", string>>;

const REQUIRED = "Por favor, completa los campos requeridos";

/** wa.me link to the office with the request already written; empty fields are left out. */
function whatsappHref(fields: [label: string, value: string][]) {
  const text = ["*Solicitud de contacto*", ...fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* Contact form: after validating, it opens WhatsApp with the message ready for the visitor to send. */
export function ContactForm({ className = "bx-form-box" }: Props) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sentHref, setSentHref] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = REQUIRED;
    if (!get("mensaje")) next.mensaje = REQUIRED;
    if (!data.get("policy")) next.policy = "Debes aceptar la política de privacidad";
    setErrors(next);
    if (Object.keys(next).length) {
      setSentHref(null);
      return;
    }
    const href = whatsappHref([
      ["Nombre", `${get("nombre")} ${get("apellidos")}`.trim()],
      ["Email", get("email")],
      ["Asunto", get("asunto")],
      ["Mensaje", get("mensaje")],
    ]);
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  }

  const errorProps = (k: keyof Errors) => ({
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${id}-${k}` : undefined,
  });
  const error = (k: keyof Errors) =>
    errors[k] && (
      <span className="bx-form-error" id={`${id}-${k}`}>
        {errors[k]}
      </span>
    );

  return (
    <div className={className}>
      {/* Editing after sending hides the link, which would open the previous message. */}
      <form className="bx-form" onSubmit={onSubmit} onChange={() => setSentHref(null)} noValidate>
        <div className="bx-form-field">
          <input className="bx-input" type="text" name="nombre" placeholder="Nombre" aria-label="Nombre" />
        </div>
        <div className="bx-form-field">
          <input className="bx-input" type="text" name="apellidos" placeholder="Apellidos" aria-label="Apellidos" />
        </div>
        <div className="bx-form-field">
          <input
            className="bx-input"
            type="email"
            name="email"
            placeholder="Email*"
            aria-label="Email"
            required
            {...errorProps("email")}
          />
          {error("email")}
        </div>
        <div className="bx-form-field">
          <input className="bx-input" type="text" name="asunto" placeholder="Asunto" aria-label="Asunto" />
        </div>
        <div className="bx-form-field is-full">
          <textarea
            className="bx-input"
            name="mensaje"
            placeholder="Mensaje*"
            aria-label="Mensaje"
            required
            {...errorProps("mensaje")}
          />
          {error("mensaje")}
        </div>
        <label className="bx-form-check">
          <input type="checkbox" name="policy" required {...errorProps("policy")} />
          <span className="bx-form-check-box" aria-hidden="true" />
          <span>
            He leído y acepto la <Link href={PRIVACY_URL}>Política de privacidad</Link>
            {error("policy")}
          </span>
        </label>
        <div className="bx-form-submit">
          <button type="submit" className="bx-btn-send">
            <FaWhatsapp aria-hidden="true" /> Enviar por WhatsApp
          </button>
        </div>
        {sentHref && (
          <p className="bx-form-status" role="status">
            Se ha abierto WhatsApp con tu mensaje. Pulsa enviar en WhatsApp para completarlo. Si no se ha abierto,{" "}
            <a href={sentHref} target="_blank" rel="noopener noreferrer">
              ábrelo aquí
            </a>
            .
          </p>
        )}
      </form>
    </div>
  );
}

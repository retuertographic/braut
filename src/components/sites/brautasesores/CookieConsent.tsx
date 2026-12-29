"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { FaChevronDown, FaTimes } from "react-icons/fa";
import { CONSENT_COPY as copy, consentCategories, type OptionalCategory } from "./consent/copy";
import {
  type Choices,
  openConsent,
  saveChoices,
  serverSnapshot,
  snapshot,
  storedChoices,
  subscribe,
} from "./consent/store";
import { ASSET } from "./data";

const all = (value: boolean): Choices => ({ preferences: value, statistics: value, marketing: value });

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="bx-consent-toggle"
      onClick={(e) => {
        e.preventDefault(); /* inside <summary>: don't fold the category */
        onChange(!checked);
      }}
    />
  );
}

function Banner({ ssr = false }: { ssr?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [choices, setChoices] = useState<Choices>(storedChoices);

  return (
    <div
      role="dialog"
      aria-labelledby="consent-title"
      aria-describedby="consent-message"
      data-consent-banner={ssr ? "ssr" : "live"}
      className="bx-consent"
    >
      <div className="bx-consent-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${ASSET}/brautasesores-retuertographicdesign922971723-3.webp`}
          alt=""
          width={378}
          height={68}
        />
        <p id="consent-title">{copy.title}</p>
        <button
          type="button"
          className="bx-consent-close"
          aria-label={copy.close}
          onClick={() => saveChoices(all(false))}
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>

      <p id="consent-message" className="bx-consent-message">
        {copy.message}
      </p>

      {expanded && (
        <div className="bx-consent-categories">
          {consentCategories.map((category) => {
            const { title, description } = copy.categories[category];
            return (
              <details key={category}>
                <summary>
                  <span className="bx-consent-category">{title}</span>
                  {category === "functional" ? (
                    <span className="bx-consent-always">{copy.alwaysActive}</span>
                  ) : (
                    <Toggle
                      label={title}
                      checked={choices[category as OptionalCategory]}
                      onChange={(value) => setChoices((c) => ({ ...c, [category]: value }))}
                    />
                  )}
                  <FaChevronDown className="bx-consent-chevron" aria-hidden="true" />
                </summary>
                <p>{description}</p>
              </details>
            );
          })}
        </div>
      )}

      <div className="bx-consent-actions">
        <button type="button" className="is-primary" onClick={() => saveChoices(all(true))}>
          {copy.accept}
        </button>
        <button type="button" onClick={() => saveChoices(all(false))}>
          {copy.deny}
        </button>
        {expanded ? (
          <button type="button" onClick={() => saveChoices(choices)}>
            {copy.savePreferences}
          </button>
        ) : (
          <button type="button" onClick={() => setExpanded(true)}>
            {copy.viewPreferences}
          </button>
        )}
      </div>

      <nav className="bx-consent-links" aria-label={copy.title}>
        {copy.links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

/* Cookie notice with preferences by category, plus a tab (desktop) to change the choice later. */
export function CookieConsent() {
  const state = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  /* The key remounts the notice after hydration, so its switches start from the stored choices. */
  if (state !== "closed") return <Banner key={state} ssr={state === "ssr"} />;
  return (
    <button type="button" className="bx-consent-tab" onClick={openConsent}>
      {copy.manage}
    </button>
  );
}

/* Reopens the notice; works on every screen size (footer and cookie policy). */
export function ManageConsentButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openConsent}>
      {copy.manage}
    </button>
  );
}

"use client";

import { useState } from "react";
import { FAQ } from "./faq";

/* "¿Tienes alguna duda?" — vertical tabs (SP Page Builder custom tab): question list left, answer right. */
export function ServicesFaqTabs() {
  const [active, setActive] = useState(0);
  return (
    <section className="bxs-faq" id="preguntasfrecuentes">
      <div className="bx-container">
        <h3 className="bxs-faq-title">¿Tienes alguna duda?</h3>
        <h3 className="bxs-faq-sub">Te resolvemos algunas aquí</h3>
        <div className="bxs-tabs">
          <ul className="bxs-tabs-nav" role="tablist">
            {FAQ.map((item, i) => (
              <li
                key={item.q}
                className={i === active ? "is-active" : undefined}
              >
                <a
                  href={`#bxs-faq-${i + 1}`}
                  role="tab"
                  id={`bxs-faq-tab-${i + 1}`}
                  aria-controls={`bxs-faq-${i + 1}`}
                  aria-selected={i === active}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(i);
                  }}
                >
                  {item.q}
                </a>
              </li>
            ))}
          </ul>
          <div className="bxs-tabs-content">
            {FAQ.map((item, i) => (
              <div
                key={item.q}
                id={`bxs-faq-${i + 1}`}
                role="tabpanel"
                aria-labelledby={`bxs-faq-tab-${i + 1}`}
                className={`bxs-tab-pane${i === active ? " is-active" : ""}`}
                hidden={i !== active}
              >
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

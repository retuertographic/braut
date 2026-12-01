import { BgPreload } from "../BgPreload";
import { responsiveBg } from "../data";

type Props = { title: string; html: string };

/* Shared layout of the legal pages: peach topographic banner + centred text block. */
export function LegalPage({ title, html }: Props) {
  return (
    <>
      <section className="bxl-hero bx-rbg" style={responsiveBg("pattern")}>
        <BgPreload name="pattern" />
        <div className="bx-container">
          <h1>{title}</h1>
        </div>
      </section>
      <section className="bxl-body">
        <div className="bx-container">
          {/* Static, trusted copy taken from the source site. */}
          <div className="bxl-text" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

interface CtaLink {
  label: string;
  href: string;
}

interface ClosingCtaProps {
  /** id der Überschrift, benennt den Abschnitt für Screenreader */
  id: string;
  heading: string;
  text: string;
  primary: CtaLink;
  secondary?: CtaLink;
  /** weitere Ziele als ruhige Textlinks unter den Knöpfen */
  links?: CtaLink[];
}

/**
 * Abschluss-Aufruf am Ende einer Seite: dunkle Bühne, große linksbündige
 * Überschrift, ein Amber-Knopf, höchstens ein zweiter Knopf.
 * Auf allen Seiten gleich gebaut, damit jede Seite gleich endet.
 */
export default function ClosingCta({ id, heading, text, primary, secondary, links }: ClosingCtaProps) {
  return (
    <section
      aria-labelledby={id}
      className="closing-und py-16 md:py-24"
      style={{ background: "var(--color-dark)" }}
    >
      <span className="deko-und" aria-hidden="true" />
      <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
        <ScrollReveal>
          <h2
            id={id}
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              maxWidth: "14ch",
              color: "var(--color-text-on-dark)",
              marginBottom: "1.5rem",
            }}
          >
            {heading}
          </h2>
          <p
            style={{
              color: "var(--color-text-muted-on-dark)",
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              maxWidth: "36rem",
              margin: "0 0 2.5rem",
              lineHeight: 1.7,
            }}
          >
            {text}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={primary.href}
              className="inline-flex items-center justify-center btn-cta"
              style={{
                padding: "0.75rem 2rem",
                backgroundColor: "var(--color-amber)",
                color: "#000",
                fontFamily: "var(--font-ui)",
                fontWeight: 600,
                fontSize: "1rem",
                borderRadius: "10px",
                textDecoration: "none",
                minHeight: "48px",
              }}
            >
              {primary.label}
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className="inline-flex items-center justify-center border border-white/50 hover:border-white hover:bg-white/10 transition-colors"
                style={{
                  padding: "0.75rem 2rem",
                  color: "var(--color-text-on-dark)",
                  fontFamily: "var(--font-ui)",
                  fontWeight: 600,
                  fontSize: "1rem",
                  borderRadius: "10px",
                  textDecoration: "none",
                  minHeight: "48px",
                }}
              >
                {secondary.label}
              </Link>
            )}
          </div>
          {links && links.length > 0 && (
            <ul role="list" className="flex flex-wrap gap-x-6" style={{ listStyle: "none", padding: 0, margin: "1rem 0 0" }}>
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center underline underline-offset-4 transition-colors hover:text-white"
                    style={{
                      color: "var(--color-text-muted-on-dark)",
                      fontFamily: "var(--font-ui)",
                      fontWeight: 500,
                      fontSize: "1rem",
                      minHeight: "44px",
                    }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

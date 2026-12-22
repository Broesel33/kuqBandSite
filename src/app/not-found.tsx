import Link from "next/link";
import CrossTapes from "@/components/CrossTapes";

export const metadata = {
  title: "Seite nicht gefunden | Kreiz & Quer",
};

const weitereZiele = [
  { label: "Repertoire", href: "/repertoire" },
  { label: "Termine", href: "/termine" },
  { label: "Galerie", href: "/galerie" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function NotFound() {
  return (
    <>
      <div className="closing-und py-16 md:py-24" style={{ background: "var(--color-dark)" }}>
        <span className="deko-und" aria-hidden="true" />
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <p
            style={{
              color: "var(--color-amber-on-dark)",
              fontFamily: "var(--font-ui)",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Fehler 404: Seite nicht gefunden
          </p>
          <h1
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              maxWidth: "14ch",
              color: "var(--color-text-on-dark)",
              marginBottom: "1.5rem",
            }}
          >
            Da haben wir uns verspielt.
          </h1>
          <p
            style={{
              color: "var(--color-text-muted-on-dark)",
              fontFamily: "var(--font-body)",
              fontSize: "1.25rem",
              maxWidth: "36rem",
              margin: "0 0 2.5rem",
              lineHeight: 1.6,
            }}
          >
            Diese Seite steht nicht auf unserer Setlist. Vielleicht ist sie umgezogen,
            vielleicht hat sich im Link ein schräger Ton eingeschlichen. Kein Grund,
            die Tanzfläche zu verlassen — wir zählen einfach noch einmal ein.
          </p>
          <Link
            href="/"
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
            Zurück zur Startseite
          </Link>
          <nav aria-label="Weitere Seiten">
            <ul role="list" className="flex flex-wrap gap-x-6" style={{ listStyle: "none", padding: 0, margin: "1rem 0 0" }}>
              {weitereZiele.map((ziel) => (
                <li key={ziel.href}>
                  <Link
                    href={ziel.href}
                    className="inline-flex items-center underline underline-offset-4 transition-colors hover:text-white"
                    style={{
                      color: "var(--color-text-muted-on-dark)",
                      fontFamily: "var(--font-ui)",
                      fontWeight: 500,
                      minHeight: "44px",
                    }}
                  >
                    {ziel.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <CrossTapes />
    </>
  );
}

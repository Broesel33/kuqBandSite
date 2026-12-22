import PageFoto from "@/components/PageFoto";
import Image from "next/image";
import Link from "next/link";
import { cloudinaryUrl } from "@/lib/cloudinary";
import { galerieAlt } from "@/data/galerie";
import { seitenMetadata } from "@/lib/seitenMetadata";

export const metadata = seitenMetadata({
  title: "Live-Musik buchen | Hochzeiten, Events & Bälle – Kreiz & Quer",
  description:
    "Kreiz & Quer: Live-Band aus der Steiermark für Hochzeiten, Events, Firmenfeiern und Bälle. 100 % live, individuell auf jeden Anlass abgestimmt.",
  pfad: "/leistungen",
  bild: "/leistungen/opengraph-image",
});

interface LeistungItem {
  id: string;
  icon: string;
  title: string;
  body: string;
  checks: string[];
  bg: string;
  dark?: boolean;
  anlass: string;
  /** Stimmungsfoto von einem Auftritt; focus = sichtbarer Ausschnitt */
  foto?: { publicId: string; focus: string };
  testimonial?: { quote: string; author: string };
}

const leistungen: LeistungItem[] = [
  {
    id: "hochzeiten",
    icon: "favorite",
    title: "Hochzeiten",
    body: "Vom gefühlvollen Ja-Wort bis zur ausgelassenen Party begleiten wir als Hochzeitsband deinen großen Tag mit Herz, Feingefühl und genau der Musik, die zum jeweiligen Moment passt. Wir kommen aus Frohnleiten bei Graz und sind in der gesamten Steiermark zuhause.",
    foto: { publicId: "galerie/20260509_Rintpark/img_8", focus: "50% 12%" },
    checks: [
      "Akustik-Set",
      "Vollband",
      "Individuelle Songwünsche",
      "Zeremonien-Musik",
      "Empfang & Dinner",
      "Abendprogramm",
    ],
    bg: "var(--color-surface)",
    anlass: "Hochzeit",
  },
  {
    id: "firmen-events",
    icon: "business_center",
    title: "Firmen, Partys & Events",
    body: "Professionell auf der Bühne, flexibel im Programm. Vom ruhigen Empfangsambiente bis zum mitreißenden Hauptact: Ob Firmenfeier, Stadtfest oder Vereinsjubiläum in Graz, der Steiermark oder ganz Österreich, wir passen uns an und liefern genau das, was dein Event braucht.",
    foto: { publicId: "galerie/20260509_Rintpark/img_1", focus: "50% 30%" },
    checks: [
      "Hintergrundmusik / Empfang",
      "Hauptact / Tanzabend",
      "Vollständiges PA- & Licht-Setup",
      "Flexible Setlänge & Pausengestaltung",
      "Outdoor- & Innenbereich geeignet",
      "Spontane Programmänderungen möglich",
    ],
    bg: "var(--color-warm-gray)",
    anlass: "Event / Sonstige",
  },
  {
    id: "baelle-gala",
    icon: "celebration",
    title: "Bälle & Gala",
    body: "Eleganter Walzer, zeitlose Evergreens und mitreißende Tanzmusik: Wir wissen, wann Eleganz gefragt ist und wann die Tanzfläche voll sein soll. Erfahrung auf unzähligen Bällen in ganz Österreich.",
    checks: [
      "Walzer & Tanzmusik",
      "Mitternachtseinlage",
      "Ballthema-Abstimmung",
      "Elegantes Abendprogramm",
    ],
    bg: "var(--color-surface)",
    anlass: "Ball / Gala",
    foto: { publicId: "galerie/20260509_Rintpark/img_3", focus: "50% 20%" },
  },
  {
    id: "duo",
    icon: "mic",
    title: "Duo-Option",
    body: "Für die leisen Momente. Akustisch, nah am Publikum und voller Emotionen: Das Duo ist perfekt für Empfänge, intime Feiern und Momente, in denen Musik berühren soll, ohne zu überwältigen.",
    checks: [
      "Akustik-Gitarre & Gesang",
      "Perfekt für Empfänge & Hintergrundmusik",
      "Kompaktes Setup",
      "Auch als Überraschungsauftritt",
    ],
    bg: "var(--color-dark)",
    dark: true,
    anlass: "Event / Sonstige",
  },
  {
    id: "vollband",
    icon: "groups",
    title: "Vollband",
    body: "Wenn die Tanzfläche brennen soll. Als Live-Coverband mit über 170 Songs und vier Musikern, vollem Sound und professioneller Technik entfesseln wir die Tanzfläche, druckvoll, lebendig und mitreißend bis zur letzten Zugabe.",
    checks: [
      "4 Musiker",
      "Vollständiges Equipment",
      "Professionelles Licht-/Sound-Setup",
      "Bis zu 5 Stunden Programm",
    ],
    bg: "var(--color-surface)",
    anlass: "Event / Sonstige",
  },
];

export default function Leistungen() {
  return (
    <>
      {/* Page-Header */}
      <header className="page-foto-head py-12 md:py-20" style={{ background: "var(--color-dark)" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "var(--color-text-on-dark)",
              marginBottom: "1rem",
            }}
          >
            Live-Musik für jeden Anlass
          </h1>
          <p
            style={{
              color: "var(--color-text-muted-on-dark)",
              fontFamily: "var(--font-body)",
              fontSize: "1.25rem",
              maxWidth: "640px",
              lineHeight: 1.6,
            }}
          >
            Hochzeiten, Firmenfeiern und Bälle. Immer 100 % live.
          </p>
        </div>
        <PageFoto publicId="galerie/20260509_Rintpark/img_5" focus="50% 60%" />
      </header>

      {/* Sprungnavigation */}
      <nav
        aria-label="Zu Abschnitt springen"
        style={{
          background: "var(--color-surface)",
          borderBottom: "1px solid var(--color-hairline)",
          position: "sticky",
          top: "calc(68px + env(safe-area-inset-top))",
          zIndex: 40,
        }}
      >
        <div
          style={{
            maxWidth: "80rem",
            margin: "0 auto",
            padding: "0.75rem 2rem",
            display: "flex",
            gap: "0.5rem",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
        >
          {[
            { label: "Hochzeiten", anchor: "hochzeiten" },
            { label: "Firmen & Events", anchor: "firmen-events" },
            { label: "Bälle & Gala", anchor: "baelle-gala" },
            { label: "Duo", anchor: "duo" },
            { label: "Vollband", anchor: "vollband" },
            { label: "Preise", anchor: "preise" },
          ].map(({ label, anchor }) => (
            <a key={anchor} href={`#${anchor}`} className="jump-nav-pill">
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* Leistungs-Sektionen */}
      {leistungen.filter((l) => !["duo", "vollband"].includes(l.id)).map((l) => {

        const textColor = l.dark ? "var(--color-text-on-dark)" : "var(--color-text)";
        const bodyColor = l.dark ? "var(--color-text-muted-on-dark)" : "var(--color-text-secondary)";
        const headingSmColor = l.dark ? "var(--color-text-muted-on-dark)" : "var(--color-text-secondary)";
        const checkColor = l.dark ? "var(--color-text-muted-on-dark)" : "var(--color-text-secondary)";
        const borderColor = l.dark ? "var(--color-hairline-on-dark)" : "var(--color-hairline)";

        return (
          <section
            key={l.id}
            id={l.id}
            aria-labelledby={`${l.id}-heading`}
            className="sprungziel py-12 md:py-20"
            style={{ background: l.bg }}
          >
            <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
              {/* Zweispaltig: Info (2/3) + Details (1/3) */}
              <div className={l.foto ? "leistung-grid leistung-grid--foto" : "leistung-grid"}>
                {/* Info-Spalte */}
                <div className="leistung-text" style={{ minWidth: 0 }}>
                  <h2
                    id={`${l.id}-heading`}
                    style={{
                      fontFamily: "var(--font-headline)",
                      fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                      color: textColor,
                      marginBottom: "1rem",
                    }}
                  >
                    {l.title}
                  </h2>
                  <p
                    style={{
                      color: bodyColor,
                      fontFamily: "var(--font-body)",
                      fontSize: "1.0625rem",
                      lineHeight: 1.75,
                      maxWidth: "600px",
                    }}
                  >
                    {l.body}
                  </p>
                  {l.testimonial && (
                    <figure
                      style={{
                        marginTop: "2rem",
                        padding: "1.25rem 1.5rem",
                        borderLeft: "3px solid var(--color-amber)",
                        background: "rgba(200,149,26,0.07)",
                        borderRadius: "0 var(--radius-md) var(--radius-md) 0",
                        maxWidth: "600px",
                      }}
                    >
                      <blockquote
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "1rem",
                          lineHeight: 1.7,
                          color: "var(--color-text)",
                          margin: 0,
                        }}
                      >
                        &ldquo;{l.testimonial.quote}&rdquo;
                      </blockquote>
                      <figcaption
                        style={{
                          marginTop: "0.75rem",
                          fontFamily: "var(--font-ui)",
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          color: "var(--color-amber-text)",
                        }}
                      >
                        — {l.testimonial.author}
                      </figcaption>
                    </figure>
                  )}
                </div>

                {l.foto && (
                  <div className="leistung-foto">
                    <Image
                      src={cloudinaryUrl(l.foto.publicId, { width: 1000 })}
                      alt={galerieAlt(l.foto.publicId)}
                      fill
                      sizes="(min-width: 1000px) 25vw, 100vw"
                      style={{ objectFit: "cover", objectPosition: l.foto.focus }}
                    />
                  </div>
                )}

                {/* Detail-Spalte */}
                <div className="leistung-liste" style={{ minWidth: 0 }}>
                  <h3
                    style={{
                      fontFamily: "var(--font-ui)",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      letterSpacing: "0.01em",
                      color: headingSmColor,
                      marginBottom: "1rem",
                    }}
                  >
                    Was du bekommst
                  </h3>
                  <ul role="list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {l.checks.map((check) => (
                      <li
                        key={check}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.625rem",
                          color: checkColor,
                          fontFamily: "var(--font-body)",
                          fontSize: "1rem",
                          lineHeight: 1.6,
                          padding: "0.375rem 0",
                          borderBottom: `1px solid ${borderColor}`,
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            color: l.dark ? "var(--color-amber-on-dark)" : "var(--color-amber-text)",
                            fontWeight: 600,
                            flexShrink: 0,
                            marginTop: "0.1em",
                          }}
                        >
                          ✓
                        </span>
                        {check}
                      </li>
                    ))}
                  </ul>
                </div>

              {/* Anfrage-Link: am Computer direkt unter dem Text, am Handy nach der Liste */}
              <Link
                href={{ pathname: "/kontakt", query: { anlass: l.anlass } }}
                className="leistung-cta inline-flex items-center min-h-[44px] underline underline-offset-4 decoration-2"
                style={{
                  color: l.dark ? "var(--color-amber-on-dark)" : "var(--color-amber-text)",
                  fontFamily: "var(--font-ui)",
                  fontWeight: 600,
                  fontSize: "1rem",
                }}
              >
                Unverbindlich anfragen<span className="sr-only">: {l.title}</span>
              </Link>
              </div>
            </div>
          </section>
        );
      })}

      {/* Duo oder Vollband: die zwei Besetzungen direkt vergleichen */}
      <div className="py-12 md:py-20" style={{ background: "var(--color-warm-gray)" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div className="besetzung-grid">
            {leistungen
              .filter((l) => ["duo", "vollband"].includes(l.id))
              .map((l) => (
                <section
                  key={l.id}
                  id={l.id}
                  aria-labelledby={`${l.id}-heading`}
                  className={l.id === "vollband" ? "besetzung besetzung--dunkel" : "besetzung"}
                >
                  <h2 id={`${l.id}-heading`}>{l.title}</h2>
                  <p>{l.body}</p>
                  <h3>Was du bekommst</h3>
                  <ul role="list">
                    {l.checks.map((check) => (
                      <li key={check}>
                        <span aria-hidden="true">✓</span>
                        {check}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={{ pathname: "/kontakt", query: { anlass: l.anlass } }}
                    className="besetzung-cta"
                  >
                    Unverbindlich anfragen<span className="sr-only">: {l.title}</span>
                  </Link>
                </section>
              ))}
          </div>
        </div>
      </div>

      {/* Preise & Konditionen */}
      <section
        id="preise"
        aria-labelledby="preise-heading"
        className="sprungziel py-12 md:py-20"
        style={{ background: "var(--color-dark)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div className="preise-grid">
            <div className="preise-text">
            <h2
              id="preise-heading"
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                color: "var(--color-text-on-dark)",
                marginBottom: "1.5rem",
              }}
            >
              Preise & Konditionen
            </h2>
            <p
              style={{
                color: "var(--color-text-muted-on-dark)",
                fontFamily: "var(--font-body)",
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                marginBottom: "2rem",
              }}
            >
              Gute Musik hat ihren Preis, und der soll fair und nachvollziehbar sein.
              Das Duo liegt im mittleren dreistelligen Bereich, die Vollband je nach Aufwand
              im unteren bis mittleren vierstelligen Bereich. Spieldauer, Anreise und ein paar
              persönliche Extras spielen dabei eine Rolle. Wir nennen dir gerne den genauen Preis
              im unverbindlichen Angebot, ohne versteckte Kosten.
            </p>
            <p
              style={{
                color: "var(--color-text-muted-on-dark)",
                fontFamily: "var(--font-body)",
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                marginBottom: "2.5rem",
              }}
            >
              Kein Einheitspaket, kein Kleingedrucktes. Schreib uns einfach,
              dann erstellen wir dir ein unverbindliches Angebot, das wirklich zu deinem Event passt.
            </p>
            </div>

            <div
              className="preise-karten"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(16rem, 100%), 1fr))",
                gap: "1rem",
                marginBottom: "2.5rem",
              }}
            >
              {[
                { icon: "schedule", label: "Spieldauer", detail: "Bis zu 5 Stunden Programm" },
                { icon: "location_on", label: "Anreise", detail: "Österreichweit, transparent im Angebot ausgewiesen" },
                { icon: "groups", label: "Besetzung", detail: "Duo oder 4-köpfige Vollband" },
                { icon: "speaker", label: "Technik & Equipment", detail: "PA, Mikrofone & Licht inklusive" },
              ].map(({ icon, label, detail }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: "12px",
                    padding: "1rem",
                    border: "1px solid var(--color-hairline-on-dark)",
                  }}
                >
                  <span
                    className="material-symbols-outlined"
                    aria-hidden="true"
                    style={{ fontSize: "18px", color: "var(--color-text-muted-on-dark)", flexShrink: 0, marginTop: "0.125rem" }}
                  >
                    {icon}
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-ui)",
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: "var(--color-text-on-dark)",
                      }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.9375rem",
                        color: "var(--color-text-muted-on-dark)",
                        lineHeight: 1.4,
                      }}
                    >
                      {detail}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/kontakt"
              className="preise-cta btn-cta"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "var(--color-amber)",
                color: "#000",
                fontFamily: "var(--font-ui)",
                fontWeight: 600,
                fontSize: "1rem",
                padding: "0.75rem 1.75rem",
                borderRadius: "10px",
                textDecoration: "none",
                minHeight: "48px",
              }}
            >
              Unverbindlich anfragen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

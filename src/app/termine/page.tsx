import PageFoto from "@/components/PageFoto";
import Link from "next/link";
import ClosingCta from "@/components/ClosingCta";
import { TERMINE, type Termin } from "@/data/termine";
import { endDatumISO, sichtbareTermine } from "@/lib/termine";
import EventRow from "@/components/EventRow";
import { seitenMetadata } from "@/lib/seitenMetadata";

export const revalidate = 3600;

export const metadata = seitenMetadata({
  title: "Konzerttermine & Live-Auftritte | Steiermark – Kreiz & Quer",
  description:
    "Alle öffentlichen Auftritte von Kreiz & Quer: Erlebe die Live-Band aus der Steiermark bei Konzerten in ganz Österreich.",
  pfad: "/termine",
});

/**
 * UTC-Offset für Europa/Wien am jeweiligen Datum — im Sommer +02:00, im Winter +01:00.
 * Ermittelt über den Mittag des Tages, damit die Umstellungsnacht nicht hineinspielt.
 */
function wienerOffset(dateISO: string): string {
  const mittag = new Date(`${dateISO}T12:00:00Z`);
  const teil = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Vienna",
    timeZoneName: "longOffset",
  })
    .formatToParts(mittag)
    .find((p) => p.type === "timeZoneName")?.value;

  return teil?.replace("GMT", "") || "+01:00";
}

/** Beschreibung nur aus Angaben, die auch sichtbar auf der Seite stehen. */
function eventBeschreibung(t: Termin): string {
  const datum = new Intl.DateTimeFormat("de-AT", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${t.dateISO}T00:00:00Z`));
  const zeit = t.startTime ? ` ab ${t.timeApprox ? "ca. " : ""}${t.startTime} Uhr` : "";
  const satz = `Kreiz & Quer live: ${t.eventName} am ${datum}${zeit}, ${t.venue}.`;
  return t.note ? `${satz} ${t.note}.` : satz;
}

function buildEventJsonLd(kommendeTermine: typeof TERMINE) {
  return kommendeTermine.map((t) => {
    const [venueName, addressLocality] = t.venue.includes(", ")
      ? t.venue.split(", ")
      : [t.venue, "Österreich"];

    // Uhrzeit stammt aus denselben Daten wie die Anzeige; ohne Angabe bleibt es ein reines Datum.
    const startDateTime = t.startTime
      ? `${t.dateISO}T${t.startTime}:00${wienerOffset(t.dateISO)}`
      : t.dateISO;

    // Ende und Eintritt nur ausgeben, wenn sie eingetragen sind, nie schätzen.
    const endISO =
      t.startTime && t.endTime ? endDatumISO(t.dateISO, t.startTime, t.endTime) : undefined;

    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: t.eventName,
      description: eventBeschreibung(t),
      startDate: startDateTime,
      ...(endISO && { endDate: `${endISO}T${t.endTime}:00${wienerOffset(endISO)}` }),
      ...(t.eintritt !== undefined && {
        offers: {
          "@type": "Offer",
          price: t.eintritt,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: "https://www.kreizundquer.at/termine",
        },
      }),
      image: "https://www.kreizundquer.at/opengraph-image",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: venueName,
        address: {
          "@type": "PostalAddress",
          addressLocality,
          addressCountry: "AT",
        },
      },
      organizer: {
        "@type": "MusicGroup",
        name: "Kreiz & Quer",
        url: "https://www.kreizundquer.at",
      },
      performer: {
        "@type": "MusicGroup",
        name: "Kreiz & Quer",
        url: "https://www.kreizundquer.at",
      },
    };
  });
}

export default function Termine() {
  const { kommende: kommendeTermine, vergangene } = sichtbareTermine(TERMINE);
  const angezeigt = [
    ...kommendeTermine.map((t) => ({ ...t, vorbei: false })),
    ...vergangene.map((t) => ({ ...t, vorbei: true })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildEventJsonLd(kommendeTermine)),
        }}
      />
      {/* 1. Page-Header */}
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
            Live-Auftritte<span className="sr-only"> — Kreiz &amp; Quer</span>
          </h1>
          <p
            style={{
              color: "var(--color-text-muted-on-dark)",
              fontFamily: "var(--font-body)",
              fontSize: "1.25rem",
              maxWidth: "640px",
              lineHeight: 1.6,
              marginBottom: "0.75rem",
            }}
          >
            Du willst uns erst einmal live erleben? Schau einfach bei einem unserer öffentlichen Auftritte vorbei. Ein Hallo nach dem Set ist immer drin.
          </p>
          <p
            style={{
              color: "var(--color-text-muted-on-dark)",
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              maxWidth: "640px",
              lineHeight: 1.6,
              opacity: 0.8,
            }}
          >
            Seit 2014 spielen wir in ganz Österreich, von Graz bis Bregenz. Die öffentlichen Termine hier sind nur ein kleiner Teil: Den Großteil unserer Auftritte spielen wir auf privaten Feiern.{" "}
            <Link href="/kontakt" style={{ color: "var(--color-amber-on-dark)", textDecoration: "underline" }}>
              Jetzt für dein Event anfragen
            </Link>
            .
          </p>
        </div>
        <PageFoto publicId="galerie/20260509_Rintpark/img_2" focus="50% 15%" />
      </header>

      {/* 2. Kommende Termine */}
      <section
        aria-labelledby="kommende-termine-heading"
        className="py-16 md:py-24"
        style={{ background: "var(--color-surface)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ marginBottom: "2.5rem" }}>
            <h2
              id="kommende-termine-heading"
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                color: "var(--color-text)",
              }}
            >
              {kommendeTermine.length > 0 || vergangene.length === 0 ? "Kommende Termine" : "Termine"}
            </h2>
          </div>

          {angezeigt.length > 0 ? (
            <ul role="list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {angezeigt.map((t) => (
                <li key={t.id}>
                  <EventRow {...t} />
                </li>
              ))}
            </ul>
          ) : (
            <div
              style={{
                padding: "3rem 2rem",
                borderRadius: "var(--radius-lg)",
                background: "var(--color-warm-gray)",
                border: "1px solid var(--color-border)",
                textAlign: "center",
              }}
            >
              <span
                className="material-symbols-outlined"
                aria-hidden="true"
                style={{
                  fontSize: "2.5rem",
                  color: "var(--color-text-muted)",
                  display: "block",
                  marginBottom: "1rem",
                }}
              >
                event_busy
              </span>
              <p
                style={{
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                  fontSize: "1.0625rem",
                  marginBottom: "1.5rem",
                }}
              >
                Gerade keine öffentlichen Auftritte. Aber vielleicht spielen wir bald auf deiner Feier?
              </p>
              <Link
                href="/kontakt"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  color: "var(--color-amber-text)",
                  fontFamily: "var(--font-ui)",
                  fontWeight: 600,
                  fontSize: "1rem",
                  textDecoration: "none",
                  minHeight: "44px",
                }}
              >
                Unverbindlich anfragen
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. CTA */}
      <ClosingCta
        id="private-event-heading"
        heading="Private Veranstaltung planen?"
        text="Hochzeit, Firmenfeier oder Ball? Schreib uns einfach, wir planen gemeinsam dein Event."
        primary={{ label: "Unverbindlich anfragen", href: "/kontakt" }}
      />
    </>
  );
}

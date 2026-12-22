import PageFoto from "@/components/PageFoto";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import { galerieEvents } from "@/data/galerie";
import { seitenMetadata } from "@/lib/seitenMetadata";

export const metadata = seitenMetadata({
  title: "Fotos & Live-Impressionen | Hochzeitsband Steiermark – Kreiz & Quer",
  description:
    "Impressionen von Kreiz & Quer live auf der Bühne: Hochzeiten, Events, Bälle und mehr. Eine Live-Band aus der Steiermark.",
  pfad: "/galerie",
  bild: "/galerie/opengraph-image",
});

export default function GaleriePage() {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <header
        className="page-foto-head py-12 md:py-20"
        style={{ background: "var(--color-dark)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 600,
              color: "var(--color-text-on-dark)",
              marginBottom: "1rem",
            }}
          >
            Galerie
          </h1>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              color: "var(--color-text-muted-on-dark)",
              maxWidth: "36rem",
              lineHeight: 1.6,
            }}
          >
            Schau selbst, wie es auf der Bühne aussieht, wenn wir spielen.
          </p>
        </div>
        <PageFoto publicId="galerie/20260509_Rintpark/img_4" focus="50% 12%" />
      </header>

      {/* Event Grid */}
      <section
        aria-labelledby="galerie-heading"
        style={{
          backgroundColor: "var(--color-surface)",
          padding: "4rem 0 6rem",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-8">
          <h2 id="galerie-heading" className="sr-only">
            Veranstaltungen
          </h2>
          {galerieEvents.length === 0 ? (
            <p
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-text-secondary)",
                textAlign: "center",
                padding: "4rem 0",
              }}
            >
              Bald gibt es hier die ersten Fotos. Schau bald wieder vorbei.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {galerieEvents.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Instagram CTA */}
      <section
        aria-labelledby="instagram-heading"
        className="py-16 md:py-24"
        style={{ backgroundColor: "var(--color-warm-gray)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <h2
            id="instagram-heading"
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "var(--color-text)",
              marginBottom: "1rem",
            }}
          >
            Mehr Fotos auf Instagram
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
              maxWidth: "36rem",
              marginBottom: "2rem",
            }}
          >
            Folg uns für aktuelle Impressionen von Auftritten und Events.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.instagram.com/kreizundquer"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kreiz &amp; Quer auf Instagram — öffnet in neuem Tab"
              className="transition-colors hover:bg-[var(--color-dark-mid)]"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "var(--color-dark)",
                color: "var(--color-text-on-dark)",
                fontFamily: "var(--font-ui)",
                fontWeight: 600,
                fontSize: "1rem",
                padding: "0.75rem 2rem",
                borderRadius: "10px",
                textDecoration: "none",
                minHeight: "48px",
              }}
            >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
              @kreizundquer
              <span className="sr-only">öffnet in neuem Tab</span>
            </a>
            <Link
              href="/ueber-uns"
              className="transition-colors hover:bg-[var(--color-warm-gray-2)]"
              style={{
                display: "inline-flex",
                alignItems: "center",
                color: "var(--color-text)",
                border: "1px solid var(--color-border)",
                fontFamily: "var(--font-ui)",
                fontWeight: 600,
                fontSize: "1rem",
                padding: "0.75rem 2rem",
                borderRadius: "10px",
                textDecoration: "none",
                minHeight: "48px",
              }}
            >
              Die Band kennenlernen
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

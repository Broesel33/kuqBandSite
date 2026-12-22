import Image from "next/image";
import Link from "next/link";
import { cloudinaryUrl } from "@/lib/cloudinary";
import HeroSection from "@/components/HeroSection";
import YouTubeFacade from "@/components/YouTubeFacade";
import CrossTapes from "@/components/CrossTapes";
import ClosingCta from "@/components/ClosingCta";

export const revalidate = 3600;

export const metadata = seitenMetadata({
  title: "Kreiz & Quer – Live-Band Steiermark | Hochzeiten, Events & Bälle",
  description:
    "Kreiz & Quer: Live-Coverband aus der Steiermark für Hochzeiten, Events, Firmenfeiern und Bälle in ganz Österreich. 4 Musiker, 200+ Auftritte, 100 % live.",
  pfad: "",
  teilenTitel: "Kreiz & Quer – Live-Band aus der Steiermark",
  teilenText: "Live-Musik für Hochzeiten, Events und Bälle. 4 Musiker, kein Playback, 200+ Auftritte in ganz Österreich.",
});

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Kreiz & Quer",
  url: "https://www.kreizundquer.at",
  telephone: "+436802378954",
  email: "kontakt@kreizundquer.at",
  description:
    "Live-Band aus der Steiermark für Hochzeiten, Events, Firmenfeiern und Bälle — vier Musiker, ein Sound, kein Playback.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Vormarkt 6",
    postalCode: "8130",
    addressLocality: "Frohnleiten",
    addressRegion: "Steiermark",
    addressCountry: "AT",
  },
  areaServed: [
    { "@type": "State", name: "Steiermark" },
    { "@type": "City", name: "Graz" },
    { "@type": "City", name: "Graz-Umgebung" },
    { "@type": "City", name: "Frohnleiten" },
    { "@type": "City", name: "Bruck an der Mur" },
    { "@type": "City", name: "Leoben" },
    { "@type": "City", name: "Kapfenberg" },
    { "@type": "City", name: "Mürzzuschlag" },
    { "@type": "City", name: "Judenburg" },
    { "@type": "City", name: "Knittelfeld" },
    { "@type": "City", name: "Voitsberg" },
    { "@type": "City", name: "Deutschlandsberg" },
    { "@type": "City", name: "Leibnitz" },
    { "@type": "City", name: "Radkersburg" },
    { "@type": "City", name: "Feldbach" },
    { "@type": "City", name: "Weiz" },
    { "@type": "City", name: "Hartberg" },
    { "@type": "City", name: "Fürstenfeld" },
    { "@type": "City", name: "Liezen" },
    { "@type": "City", name: "Schladming" },
    { "@type": "City", name: "Bad Aussee" },
    { "@type": "City", name: "Murau" },
    { "@type": "City", name: "Wolfsberg" },
    { "@type": "City", name: "Völkermarkt" },
    { "@type": "City", name: "Klagenfurt" },
    { "@type": "City", name: "Villach" },
    { "@type": "City", name: "Oberwart" },
    { "@type": "City", name: "Güssing" },
    { "@type": "City", name: "Wiener Neustadt" },
    { "@type": "City", name: "Neunkirchen" },
    { "@type": "City", name: "Baden" },
    { "@type": "City", name: "Steyr" },
    { "@type": "City", name: "Wels" },
    { "@type": "City", name: "Salzburg" },
    { "@type": "City", name: "Hallein" },
    { "@type": "Country", name: "Österreich" },
  ],
  // aggregateRating und review folgen, sobald echte Kundenbewertungen vorliegen.
  sameAs: [
    "https://www.facebook.com/kreizuquer/",
    "https://www.instagram.com/kreizundquer/",
    "https://www.youtube.com/@kreizquer",
  ],
};

const musicGroupJsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "Kreiz & Quer",
  url: "https://www.kreizundquer.at",
  description:
    "Live-Band aus der Steiermark für Hochzeiten, Events, Firmenfeiern und Bälle — vier Musiker, ein Sound, kein Playback.",
  foundingDate: "2014",
  foundingLocation: {
    "@type": "Place",
    name: "Steiermark, Österreich",
  },
  genre: ["Pop", "Rock", "Austropop", "Cover"],
  member: [
    {
      "@type": "OrganizationRole",
      member: { "@type": "Person", name: "Manu" },
      roleName: ["Gesang", "Rhythmus-Gitarre"],
    },
    {
      "@type": "OrganizationRole",
      member: { "@type": "Person", name: "Robert" },
      roleName: ["Gesang", "E-Gitarre"],
    },
    {
      "@type": "OrganizationRole",
      member: { "@type": "Person", name: "Steph" },
      roleName: ["Schlagzeug", "Keyboard"],
    },
    {
      "@type": "OrganizationRole",
      member: { "@type": "Person", name: "Gabs" },
      roleName: ["Bass", "Background Vocals"],
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+436802378954",
    email: "kontakt@kreizundquer.at",
    contactType: "booking",
  },
  sameAs: [
    "https://www.facebook.com/kreizuquer/",
    "https://www.instagram.com/kreizundquer/",
    "https://www.youtube.com/@kreizquer",
  ],
};
import ServiceCard from "@/components/ServiceCard";
import EventRow from "@/components/EventRow";
import ScrollReveal from "@/components/ScrollReveal";
import { TERMINE } from "@/data/termine";
import { sichtbareTermine } from "@/lib/termine";
import { seitenMetadata } from "@/lib/seitenMetadata";

export default function Startseite() {
  const { kommende, vergangene } = sichtbareTermine(TERMINE);
  // Kommende haben Vorrang, kürzlich vergangene füllen nur freie Plätze
  const naechsteTermine = [
    ...kommende.map((t) => ({ ...t, vorbei: false })),
    ...vergangene.map((t) => ({ ...t, vorbei: true })),
  ].slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(musicGroupJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      {/* 1. Hero */}
      <HeroSection
        headline="Kreiz & Quer, Live-Band aus der Steiermark"
        subline="Hochzeiten, Events und Bälle in Graz und der Steiermark. Vier Musiker, ein Sound, kein Playback."
        primaryCta={{ label: "Unverbindlich anfragen", href: "/kontakt" }}
        secondaryCta={{ label: "Repertoire ansehen", href: "/repertoire" }}
        contactBar={true}
        photoAlt="Die vier Bandmitglieder von Kreiz & Quer in weißem Hemd, dunkler Hose und Hosenträgern"
      />

      <CrossTapes />

      {/* 2. Video */}
      <section
        aria-labelledby="video-heading"
        className="py-12 md:py-20"
        style={{ background: "var(--color-dark)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <h2
              id="video-heading"
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "clamp(2.25rem, 5vw, 4rem)",
                fontWeight: 600,
                color: "var(--color-text-on-dark)",
                marginBottom: "2rem",
              }}
            >
              Wer wir sind und wie wir klingen
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <div
              style={{
                position: "relative",
                paddingBottom: "56.25%",
                height: 0,
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                border: "1px solid var(--color-hairline-on-dark)",
              }}
            >
              <YouTubeFacade
                videoId="WW9Yz7XWEPA"
                title="Kreiz & Quer — Live-Vorstellung"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <div style={{ marginTop: "2rem" }}>
              <Link
                href="/galerie"
                className="underline-offset-4 decoration-2 hover:underline"
                style={{
                  color: "var(--color-amber-on-dark)",
                  fontFamily: "var(--font-ui)",
                  fontWeight: 600,
                  fontSize: "1rem",
                }}
              >
                Mehr Impressionen in der Galerie
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Leistungen */}
      <section
        aria-labelledby="leistungen-heading"
        className="py-16 md:py-24"
        style={{ background: "var(--color-surface)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <ScrollReveal>
            <div style={{ marginBottom: "3rem" }}>
              <h2
                id="leistungen-heading"
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "clamp(2.25rem, 5vw, 4rem)",
                  color: "var(--color-text)",
                }}
              >
                Für jeden Anlass die richtige Musik
              </h2>
            </div>
          </ScrollReveal>
          <div style={{ borderBottom: "2px solid var(--color-text)" }}>
            <ScrollReveal delay={0}>
              <ServiceCard
                icon="favorite"
                title="Hochzeiten"
                description="Vom gefühlvollen Ja-Wort bis zur ausgelassenen Party: Als Hochzeitsband begleiten wir deinen großen Tag mit Herz, Feingefühl und der Musik, die zu jedem Moment passt."
                linkHref="/leistungen#hochzeiten"
                linkLabel="Details ansehen"
                variant="light"
              />
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <ServiceCard
                icon="business_center"
                title="Firmen, Partys & Events"
                description="Professionell auf der Bühne, flexibel im Programm. Vom ruhigen Empfangsambiente bis zum mitreißenden Hauptact."
                linkHref="/leistungen#firmen-events"
                linkLabel="Details ansehen"
                variant="light"
              />
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <ServiceCard
                icon="celebration"
                title="Bälle & Gala"
                description="Eleganter Walzer, zeitlose Evergreens: Wir wissen, wann Eleganz gefragt ist und wann die Tanzfläche voll sein soll."
                linkHref="/leistungen#baelle-gala"
                linkLabel="Details ansehen"
                variant="light"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Großes Livefoto; die Höhe ist über das Seitenverhältnis reserviert */}
      <div className="pb-16 md:pb-24" style={{ background: "var(--color-surface)" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div
            className="relative aspect-[4/3] md:aspect-[16/9]"
            style={{ borderRadius: "var(--radius-xl)", overflow: "hidden" }}
          >
            <Image
              src={cloudinaryUrl("galerie/20260509_Rintpark/img_6", { width: 1600 })}
              alt="Kreiz & Quer live auf der Bühne: links Bass und E-Gitarre, in der Mitte Gesang mit Akustikgitarre, rechts das Schlagzeug"
              fill
              sizes="(min-width: 1360px) 1292px, 100vw"
              style={{ objectFit: "cover", objectPosition: "50% 80%" }}
            />
          </div>
        </div>
      </div>

      {/* 4. Warum Kreiz & Quer */}
      <section
        aria-labelledby="warum-heading"
        className="py-16 md:py-24"
        style={{ background: "var(--color-amber)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr)",
              gap: "3.5rem",
              alignItems: "start",
            }}
          >
            {/* Linke Spalte */}
            <ScrollReveal>
              <div>
                <h2
                  id="warum-heading"
                  style={{
                    fontFamily: "var(--font-headline)",
                    fontSize: "clamp(2.25rem, 5vw, 4rem)",
                    color: "var(--color-text)",
                  }}
                >
                  Warum Kreiz &amp; Quer?
                </h2>
              </div>
            </ScrollReveal>

            {/* Rechte Spalte: 2×2 Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))",
                columnGap: "3rem",
                rowGap: "2.5rem",
              }}
            >
              {[
                {
                  title: "Im Takt des Abends",
                  text: "Wir spielen kein starres Programm. Du suchst dir deine liebsten Songs aus unserem stetig wachsenden Katalog aus, wir lesen die Stimmung im Raum und passen unser Set spontan an. Musikwünsche auf Zuruf? Kein Problem. Leiser oder lauter? Jederzeit möglich. Eine Ansprache? Gerne, hier hast du unser Gäste-Mikrofon.",
                  delay: 0,
                },
                {
                  title: "100 % live",
                  text: "Keine Playbacks. Kein Netz. Kein doppelter Boden. Nur ehrliche Musik, live gesungen und mit (E-)Gitarre, Bass, Schlagzeug und Keyboard gespielt.",
                  delay: 80,
                },
                {
                  title: "Austropop bis Charts",
                  text: "Von Klassikern über Rock und Pop bis hin zu aktuellen Hits, einfach Kreiz & Quer. Damit verbinden wir Generationen.",
                  delay: 160,
                },
                {
                  title: "Persönliche Betreuung",
                  text: "Kein Event gleicht dem anderen. Wir nehmen uns Zeit für deine Wünsche. Egal ob ausführliche Mails, persönliche Gespräche oder detaillierte Telefonate. Für uns steht dein Event genauso im Mittelpunkt wie für dich.",
                  delay: 240,
                },
              ].map(({ title, text, delay }) => (
                <ScrollReveal key={title} delay={delay}>
                  <div style={{ borderTop: "3px solid var(--color-text)", paddingTop: "1.25rem" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-headline)",
                        fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                        fontWeight: 600,
                        color: "var(--color-text)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {title}
                    </h3>
                    <p
                      style={{
                        color: "var(--color-text)",
                        fontFamily: "var(--font-body)",
                        fontSize: "1.0625rem",
                        lineHeight: 1.7,
                        maxWidth: "52ch",
                      }}
                    >
                      {text}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Termine — Abschnitt entfällt, wenn nichts Öffentliches ansteht */}
      {naechsteTermine.length > 0 && (
        <section
          aria-labelledby="termine-heading"
          className="py-16 md:py-24"
          style={{ background: "var(--color-warm-gray)" }}
        >
          <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
            <ScrollReveal>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  marginBottom: "2.5rem",
                  flexWrap: "wrap",
                  gap: "1rem",
                }}
              >
                <div>
                  <h2
                    id="termine-heading"
                    style={{
                      fontFamily: "var(--font-headline)",
                      fontSize: "clamp(2.25rem, 5vw, 4rem)",
                      color: "var(--color-text)",
                    }}
                  >
                    Kreiz &amp; Quer live erleben
                  </h2>
                </div>
                <Link
                  href="/termine"
                  className="transition-colors hover:text-[var(--color-text)]"
                  style={{
                    color: "var(--color-amber-text)",
                    fontFamily: "var(--font-ui)",
                    fontWeight: 600,
                    fontSize: "1rem",
                    textDecoration: "none",
                  }}
                >
                  Alle Termine ansehen
                </Link>
              </div>
            </ScrollReveal>
            <ul role="list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {naechsteTermine.map((t) => (
                <li key={t.id}>
                  <EventRow {...t} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 6. CTA */}
      <ClosingCta
        id="anfrage-heading"
        heading="Erzähl uns von deinem Event"
        text="Schreib uns unverbindlich, wir melden uns innerhalb von 24 Stunden."
        primary={{ label: "Unverbindlich anfragen", href: "/kontakt" }}
      />
    </>
  );
}

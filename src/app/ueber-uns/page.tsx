import PageDeko from "@/components/PageDeko";
import ClosingCta from "@/components/ClosingCta";
import Image from "next/image";
import MemberCard from "@/components/MemberCard";
import { cloudinaryUrl } from "@/lib/cloudinary";

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Die Band | Kreiz & Quer",
  url: "https://www.kreizundquer.at/ueber-uns",
  mainEntity: {
    "@type": "MusicGroup",
    name: "Kreiz & Quer",
    url: "https://www.kreizundquer.at",
    description:
      "Lern Manu, Robert, Steph und Gabs kennen — die vier Musiker hinter Kreiz & Quer. Live-Band aus der Steiermark, 200+ Auftritte bei Hochzeiten, Events, Firmenfeiern und Bällen.",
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
      email: "kreizundquer@gmail.com",
      contactType: "booking",
    },
    sameAs: [
      "https://www.facebook.com/kreizuquer/",
      "https://www.instagram.com/kreizundquer/",
      "https://www.youtube.com/@kreizquer",
    ],
  },
};

export const metadata = {
  title: "Die Band | Live-Musiker aus der Steiermark – Kreiz & Quer",
  description:
    "Lern Manu, Robert, Steph und Gabs kennen — die vier Musiker hinter Kreiz & Quer. Live-Band aus der Steiermark, 200+ Auftritte bei Hochzeiten, Events, Firmenfeiern und Bällen.",
  alternates: { canonical: "https://www.kreizundquer.at/ueber-uns" },
};

const mitglieder = [
  {
    name: "Manu",
    instrument: "Gesang · Rhythmus-Gitarre",
    bio: "Manu hat eine Stimme, die den Raum ändert, bevor er auch nur die erste Zeile zu Ende gesungen hat — tiefer, voller und irgendwie echter als erwartet. Auf der Bühne ist er komplett bei der Sache: spürt die Stimmung, reagiert auf sie, zieht die Leute rein ohne großes Aufhebens darum zu machen. Bevor man's merkt, singt der halbe Saal mit. Das klingt einfach. Ist es aber nicht.",
    photoSrc: cloudinaryUrl("band/manu", { width: 800 }),
    photoAlt: "Manu singt und spielt Rhythmus-Gitarre",
  },
  {
    name: "Robert",
    instrument: "Gesang · E-Gitarre",
    bio: "Robert trifft Töne, die Manu mit einem freundlichen Lächeln stehen lässt und nie anfasst — und irgendwie klingt das zusammen besser als getrennt. Was er mit seiner Gitarre macht, ist schwer in Worte zu fassen: manchmal nachdenklich und leise, manchmal laut genug, dass die Gespräche am Nebentisch kurz einfrieren. Er ist nicht der Typ, der Aufmerksamkeit sucht. Er kriegt sie trotzdem.",
    photoSrc: cloudinaryUrl("band/robert", { width: 800 }),
    photoAlt: "Robert singt und spielt E-Gitarre",
  },
  {
    name: "Steph",
    instrument: "Schlagzeug · Keyboard",
    bio: "Wer Steph beim Aufbau sieht — ruhig, konzentriert, meistens ein bisschen in sich gekehrt — ahnt nicht, was gleich passiert. Dann setzt er sich ans Schlagzeug, und der Raum ändert sich. Zwischen Drums und Keyboard wechselt er so entspannt, als wäre das eine komplett normale Sache. Ist es aber nicht. Die wenigsten, die Schlagzeug spielen, können auch Keyboard — und die noch wenigeren klingen so, als wäre es nie eine Frage gewesen.",
    photoSrc: cloudinaryUrl("band/steph", { width: 800 }),
    photoAlt: "Steph am Schlagzeug und Keyboard",
  },
  {
    name: "Gabs",
    instrument: "Bass · Background Vocals",
    bio: "Gabs ist der, der nach dem Auftritt noch mit allen redet — und der einzige, dem das wirklich gelingt, ohne dass es aufgesetzt wirkt. Auf der Bühne läuft sein Bass als Fundament unter allem durch, eher gespürt als bewusst gehört. Er hält zusammen, was zusammengehört. Und seine Stimme im Hintergrund ist oft der Unterschied zwischen einem guten und einem richtig guten Moment.",
    photoSrc: cloudinaryUrl("band/gabs", { width: 800 }),
    photoAlt: "Gabs spielt Bass und singt",
  },
];

export default function UeberUns() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />
      {/* 1. Page-Header */}
      <header className="page-head pt-12 md:pt-20" style={{ background: "var(--color-dark)" }}>
        <PageDeko words={["Manu","Robert","Steph","Gabs"]} />
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "var(--color-text-on-dark)",
              marginBottom: "1rem",
            }}
          >
            Über uns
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
            Die vier Köpfe hinter dem Sound.
          </p>
        </div>
      </header>

      {/* 2. Band-Story */}
      <section
        aria-labelledby="story-heading"
        className="py-16 md:py-24"
        style={{ background: "var(--color-surface)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
              gap: "4rem",
              alignItems: "center",
            }}
          >
            {/* Linke Spalte: Bild */}
            <div
              style={{
                aspectRatio: "4/3",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <Image
                src="/band.webp"
                alt="Die vier Bandmitglieder von Kreiz & Quer in weißem Hemd, dunkler Hose und Hosenträgern"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Rechte Spalte: Text */}
            <div>
              <h2
                id="story-heading"
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                  color: "var(--color-text)",
                  marginBottom: "1.5rem",
                }}
              >
                Wie aus uns Vieren eine Band wurde
              </h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                  lineHeight: 1.7,
                  marginBottom: "2.5rem",
                }}
              >
                <p>
                  Kreiz &amp; Quer steht für ehrliche Musik, echte Emotion und unvergessliche
                  Live-Momente. Wir sind Manu, Robert, Steph und Gabs — vier Musiker aus der
                  Steiermark, jeder mit seiner eigenen Handschrift, jeder mit über 10 Jahren
                  Bühnenerfahrung im Gepäck. Zusammen ein Sound, der verbindet.
                </p>
                <p>
                  Was uns ausmacht? Wir spielen nicht einfach ein Programm ab. Wir fühlen die
                  Energie im Raum und passen unser Set spontan an — wann es leise sein muss, wann
                  die Tanzfläche voll sein soll. Jeder Auftritt ist anders, und genau das macht ihn
                  besonders.
                </p>
                <p>
                  Über 200 Auftritte in ganz Österreich — von Hochzeiten in Graz bis zu Firmenfeiern, Partys und Bällen in der ganzen Steiermark und weit darüber hinaus.
                  Und bei jedem einzelnen davon geben wir alles. Nicht weil wir müssen. Sondern
                  weil wir es lieben.
                </p>
              </div>

              {/* Statistiken */}
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                  gap: "1.5rem",
                }}
              >
                {[
                  { zahl: "200+", label: "Auftritte" },
                  { zahl: "180+", label: "Songs im Repertoire" },
                  { zahl: "2014", label: "Gründungsjahr" },
                ].map(({ zahl, label }) => (
                  <div key={label}>
                    <dt
                      style={{
                        fontSize: "2rem",
                        fontWeight: 600,
                        color: "var(--color-text)",
                        fontFamily: "var(--font-headline)",
                        lineHeight: 1.1,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {zahl}
                    </dt>
                    <dd
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--color-text-secondary)",
                        fontFamily: "var(--font-body)",
                        marginTop: "0.25rem",
                      }}
                    >
                      {label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mitglieder-Grid */}
      <section
        aria-labelledby="mitglieder-heading"
        className="py-16 md:py-24"
        style={{ background: "var(--color-warm-gray)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ marginBottom: "3rem" }}>
            <h2
              id="mitglieder-heading"
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                color: "var(--color-text)",
              }}
            >
              Wir vier – ganz persönlich
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mitglieder.map((m) => (
              <MemberCard
                key={m.name}
                name={m.name}
                instrument={m.instrument}
                bio={m.bio}
                photoSrc={m.photoSrc}
                photoAlt={m.photoAlt}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. ViertelVier */}
      <section
        aria-labelledby="viertelvier-heading"
        className="py-16 md:py-24"
        style={{ background: "var(--color-surface)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ maxWidth: "720px" }}>
            <h2
              id="viertelvier-heading"
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                color: "var(--color-text)",
                marginBottom: "1.5rem",
              }}
            >
              Wir covern nicht nur
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                color: "var(--color-text-secondary)",
                fontFamily: "var(--font-body)",
                lineHeight: 1.7,
                marginBottom: "2.5rem",
              }}
            >
              <p>
                Jetzt weißt du, wer wir sind. Aber es gibt noch eine Seite von uns, die du
                vielleicht noch nicht kennst: Neben Kreiz &amp; Quer machen wir als{" "}
                <strong style={{ color: "var(--color-text)" }}>ViertelVier</strong> eigene Musik —
                modernen Austropop, den wir selbst schreiben, selbst produzieren und der sich
                schlicht nach uns anhört.
              </p>
              <p>
                Keine fremden Songs, keine Vorgaben — nur das, was wir wirklich sagen wollen.
                Wenn du neugierig bist, wie wir klingen, wenn wir ganz wir selbst sind, hör
                einfach rein:
              </p>
            </div>
            <ul
              role="list"
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {[
                { label: "Moch's Guat", href: "https://music.youtube.com/watch?v=8BaV9QXCqz4&si=nIkO2tHbNYr-mAvL" },
                { label: "Alle 9", href: "https://music.youtube.com/watch?v=CFuDMRsb6Vw&si=w24L7MxnQXgmSdq3" },
                { label: "Farben", href: "https://music.youtube.com/watch?v=NcfB1NRb6FE&si=d3MfE7mzGLAjj8S5" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--color-amber-text)",
                      fontFamily: "var(--font-ui)",
                      fontWeight: 600,
                      fontSize: "1rem",
                      textDecoration: "none",
                      minHeight: "44px",
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      aria-hidden="true"
                      style={{ fontSize: "1.25rem" }}
                    >
                      play_circle
                    </span>
                    ViertelVier – {label}{" "}
                    <span className="sr-only">(öffnet in neuem Tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Interne Weiterführung */}
      <ClosingCta
        id="weiterfuehrung-heading"
        heading="Neugierig geworden?"
        text="Frag direkt an — oder schau dir an, was wir spielen und für welche Anlässe wir buchbar sind."
        primary={{ label: "Jetzt anfragen", href: "/kontakt" }}
        secondary={{ label: "Unser Repertoire", href: "/repertoire" }}
        links={[{ label: "Unsere Leistungen", href: "/leistungen" }]}
      />
    </>
  );
}

import PageFoto from "@/components/PageFoto";
import RepertoireFilter, { type GenreSection } from "@/components/RepertoireFilter";
import ClosingCta from "@/components/ClosingCta";
import { seitenMetadata } from "@/lib/seitenMetadata";

export const metadata = seitenMetadata({
  title: "Songliste & Repertoire | Austropop bis Charts – Kreiz & Quer",
  description:
    "Unser Repertoire: Austropop, Pop & Rock, Evergreens und aktuelle Charts, alles live gespielt von Kreiz & Quer, der Live-Band aus der Steiermark.",
  pfad: "/repertoire",
});

const GENRES: GenreSection[] = [
  {
    id: "austropop",
    label: "Austropop",
    songs: [
      { title: "Da Hofer", artist: "Wolfgang Ambros", decade: "70er" },
      { title: "Jö schau", artist: "Georg Danzer", decade: "70er" },
      { title: "I Am From Austria", artist: "Rainhard Fendrich", decade: "80er" },
      { title: "Irgendwann bleib i dann dort", artist: "STS", decade: "80er" },
      { title: "Morgen", artist: "EAV", decade: "80er" },
      { title: "Ham kummst", artist: "Seiler & Speer", decade: "10er" },
      { title: "Cordula Grün", artist: "Josh.", decade: "10er" },
      { title: "Danke, gut", artist: "Pizzera & Jaus", decade: "10er" },
      { title: "Hulapalu", artist: "Andreas Gabalier", decade: "10er" },
    ],
  },
  {
    id: "pop-rock",
    label: "Pop & Rock",
    songs: [
      { title: "Satisfaction", artist: "The Rolling Stones", decade: "60er" },
      { title: "Sweet Home Alabama", artist: "Lynyrd Skynyrd", decade: "70er" },
      { title: "Sultans of Swing", artist: "Dire Straits", decade: "70er" },
      { title: "Nothing Else Matters", artist: "Metallica", decade: "90er" },
      { title: "Wonderwall", artist: "Oasis", decade: "90er" },
      { title: "Knocking on Heaven's Door", artist: "Guns N' Roses", decade: "90er" },
      { title: "Creep", artist: "Radiohead", decade: "90er" },
      { title: "It's My Life", artist: "Bon Jovi", decade: "00er" },
      { title: "Holiday", artist: "Green Day", decade: "00er" },
      { title: "Ein Kompliment", artist: "Sportfreunde Stiller", decade: "00er" },
      { title: "Somebody That I Used to Know", artist: "Gotye", decade: "10er" },
      { title: "Perfect", artist: "Ed Sheeran", decade: "10er" },
    ],
  },
  {
    id: "evergreens",
    label: "Evergreens",
    songs: [
      { title: "Ain't No Sunshine", artist: "Bill Withers", decade: "70er" },
      { title: "Country Roads", artist: "John Denver", decade: "70er" },
      { title: "Father and Son", artist: "Cat Stevens", decade: "70er" },
      { title: "Have You Ever Seen the Rain", artist: "CCR", decade: "70er" },
      { title: "Über den Wolken", artist: "Reinhard Mey", decade: "70er" },
      { title: "Working Class Hero", artist: "John Lennon", decade: "70er" },
      { title: "Free Fallin'", artist: "Tom Petty", decade: "80er" },
      { title: "Live Is Life", artist: "Opus", decade: "80er" },
      { title: "Halleluja", artist: "Cohen / Buckley", decade: "90er" },
      { title: "Tears in Heaven", artist: "Eric Clapton", decade: "90er" },
    ],
  },
  {
    id: "2010er",
    label: "2010er",
    songs: [
      { title: "Little Lion Man", artist: "Mumford & Sons", decade: "10er" },
      { title: "Sail", artist: "AWOLNATION", decade: "10er" },
      { title: "Riptide", artist: "Vance Joy", decade: "10er" },
      { title: "Renegades", artist: "X Ambassadors", decade: "10er" },
      { title: "Gewinner", artist: "Clueso", decade: "10er" },
      { title: "Halt dich an mir fest", artist: "Revolverheld", decade: "10er" },
      { title: "Wolke 4", artist: "Philipp Dittberner", decade: "10er" },
    ],
  },
  {
    id: "aktuelle-charts",
    label: "Aktuelle Charts",
    songs: [
      { title: "Wackelkontakt", artist: "OIMARA", decade: "20er" },
      { title: "The Emptiness Machine", artist: "Linkin Park", decade: "20er" },
      { title: "Hödn", artist: "Seiler & Speer", decade: "20er" },
      { title: "Feiawerk", artist: "Granada", decade: "20er" },
      { title: "Zweifelturm", artist: "Pizzera & Jaus", decade: "20er" },
      { title: "Martina", artist: "Josh.", decade: "20er" },
    ],
  },
];

export default function RepertoirePage() {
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
            Songliste &amp; Repertoire<span className="sr-only"> — Kreiz &amp; Quer</span>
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
            Eine Auswahl aus unserem Repertoire, alles live gespielt und mit Herzblut.
          </p>

          <div
            style={{
              marginTop: "2.5rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "1.25rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--color-hairline-on-dark)",
              borderRadius: "12px",
              padding: "1rem 1.5rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "2.5rem",
                fontWeight: 600,
                color: "var(--color-amber-on-dark)",
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              180+
            </span>
            <div>
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-headline)",
                  fontSize: "1.0625rem",
                  fontWeight: 600,
                  color: "var(--color-text-on-dark)",
                }}
              >
                Songs im Gepäck
              </p>
              <p
                style={{
                  margin: "0.25rem 0 0",
                  fontFamily: "var(--font-body)",
                  fontSize: "1rem",
                  color: "var(--color-text-muted-on-dark)",
                }}
              >
                Alles live gespielt, und es kommen laufend Songs dazu
              </p>
            </div>
          </div>
        </div>
        <PageFoto publicId="galerie/20260509_Rintpark/img_8" focus="50% 15%" />
      </header>

      {/* Repertoire Section */}
      <section
        aria-labelledby="repertoire-heading"
        style={{
          backgroundColor: "var(--color-surface)",
          padding: "4rem 0 6rem",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-8">
          <h2 id="repertoire-heading" className="sr-only">
            Songauswahl nach Genre
          </h2>
          <RepertoireFilter genres={GENRES} />
        </div>
      </section>

      {/* CTA */}
      <ClosingCta
        id="cta-heading"
        heading="Dein Lieblingssong ist nicht dabei?"
        text="Kein Problem. Schreib uns, wir lernen gerne neue Songs für deinen Anlass."
        primary={{ label: "Unverbindlich anfragen", href: "/kontakt" }}
      />
    </div>
  );
}

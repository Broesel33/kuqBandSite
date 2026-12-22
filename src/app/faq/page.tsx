import PageFoto from "@/components/PageFoto";
import ClosingCta from "@/components/ClosingCta";
import ScrollReveal from "@/components/ScrollReveal";
import { seitenMetadata } from "@/lib/seitenMetadata";

export const metadata = seitenMetadata({
  title: "FAQ – Häufige Fragen zur Buchung | Kreiz & Quer Live-Band",
  description:
    "Alle Antworten rund um Buchung, Preise, Equipment, Anreise und Ablauf bei Kreiz & Quer, deiner Live-Band aus der Steiermark.",
  pfad: "/faq",
});

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqKategorie {
  id: string;
  icon: string;
  title: string;
  items: FaqItem[];
}

const kategorien: FaqKategorie[] = [
  {
    id: "buchung",
    icon: "calendar_month",
    title: "Buchung & Ablauf",
    items: [
      {
        question: "Wie läuft die Buchung ab?",
        answer:
          "Ganz entspannt: Du schreibst uns unverbindlich über das Kontaktformular, WhatsApp, per E-Mail oder rufst einfach direkt an. Idealerweise hast du bereits ein paar Informationen zu deinem Event, wie Datum, Location, gewünschte Besetzung, Programmlänge und Sonderwünsche. Wir melden uns zuverlässig innerhalb von 24 Stunden und klären in einem kurzen Gespräch alle Details. Danach bekommst du ein unverbindliches Angebot und dein Termin ist erstmal für zwei Wochen reserviert. Wenn alles passt, sagst du zu und wir fixieren den Termin mit einem Buchungsvertrag.",
      },
      {
        question: "Wie weit im Voraus sollte ich buchen?",
        answer:
          "Für Hochzeiten empfehlen wir eine Buchung mindestens 6–12 Monate im Voraus. Beliebte Sommerwochenenden sind oft früh vergeben. Für Firmenfeiern, Partys oder Bälle reichen in der Regel 2–4 Monate. Für kurzfristige Anfragen gilt: einfach fragen. Manchmal klappt es auch mit wenig Vorlauf.",
      },
      {
        question: "Kann ich einen Termin provisorisch reservieren?",
        answer:
          "Dein Termin ist zwei Wochen lang für dich reserviert, sobald du von uns dein Angebot erhalten hast. So hast du in Ruhe Zeit zu überlegen, ob das Angebot für dich passt und musst dir keine Sorgen machen, dass dir jemand deinen Wunschtermin wegschnappt.",
      },
      {
        question: "Was passiert, wenn ich stornieren muss?",
        answer:
          "Stornierungsbedingungen regeln wir individuell im Buchungsvertrag. Generell gilt: je kurzfristiger die Absage, desto höher der vereinbarte Stornierungsanteil. Das ist notwendig, weil wir den Termin für andere nicht mehr anbieten konnten. Bitte sprich uns bei unvorhergesehenen Situationen so früh wie möglich an. Gemeinsam finden wir immer eine faire Lösung.",
      },
      {
        question: "Was benötigt die Band an Verpflegung?",
        answer:
          "Damit wir die ganze Nacht top in Form sind, freuen wir uns über eine kleine Verpflegung vor Ort: alkoholfreie Getränke, Bier und Wein sowie mindestens eine vollwertige Mahlzeit während unseres Aufenthalts. Details können gerne vorab mit der Location abgestimmt werden. Du brauchst dich darum in der Regel nicht extra zu kümmern, wir koordinieren das unkompliziert selbst.",
      },
    ],
  },
  {
    id: "programm",
    icon: "music_note",
    title: "Programm & Musik",
    items: [
      {
        question: "Was für Musik spielt ihr?",
        answer:
          "Unser Repertoire reicht von Austropop-Klassikern über Rock und Pop der letzten Jahrzehnte bis hin zu aktuellen Chart-Hits. Wir verbinden Generationen auf der Tanzfläche, von Wolfgang Ambros bis Ed Sheeran, von Die Ärzte bis Passenger. Eine genaue Übersicht findest du auf unserer Repertoire-Seite.",
      },
      {
        question: "Kann ich Musikwünsche äußern?",
        answer:
          "Unbedingt. Du kannst uns vor dem Event eine Wunschliste schicken, und auch auf Zuruf während des Auftritts reagieren wir gerne, solange der Song in unserem Repertoire ist (oder wir ihn rechtzeitig einüben können).",
      },
      {
        question: "Gibt es Songs, die ihr nicht spielt?",
        answer:
          "Wir haben ein stetig wachsendes Repertoire. Was wir aktuell nicht dabei haben, können wir bei ausreichend Vorlaufzeit oft noch einstudieren. Schick uns einfach deine Wunschliste, und wir sagen dir ehrlich, was machbar ist.",
      },
      {
        question: "Spielt ihr Walzer für Bälle?",
        answer:
          "Ja, auf jeden Fall. Auf Bällen und Gala-Veranstaltungen spielen wir klassische Tanzmusik, Walzer und zeitlose Evergreens und wissen, wann Eleganz gefragt ist und wann die Tanzfläche zum Kochen gebracht werden soll.",
      },
      {
        question: "Spielt ihr auch Zeremonien- oder Hintergrundmusik?",
        answer:
          "Ja. Für Hochzeiten bieten wir neben dem Party-Programm auch Musik für den Einzug, die Zeremonie, den Empfang und das Dinner an, akustisch und stimmungsvoll. Unser Duo ist besonders für leise, intime Momente ideal.",
      },
      {
        question: "Wie ist die Pausengestaltung geregelt?",
        answer:
          "Die Pausengestaltung stimmen wir individuell auf dein Event ab. Als grobe Orientierung gilt: auf eine Stunde Spielzeit kommen etwa 10 Minuten Pause. So bleibt die Energie auf der Tanzfläche hoch, und wir bleiben die ganze Nacht für dich in Topform.",
      },
      {
        question: "Ist Pausenmusik zwischen euren Sets möglich?",
        answer:
          "Ja, selbstverständlich. Für die Pausen zwischen unseren Sets stehen dir drei Optionen zur Wahl: energiegeladene Party-Musik, die die Stimmung hochhält, dezente Hintergrundmusik für entspanntere Momente, oder du stellst uns einfach deine eigene Playlist zur Verfügung. Letztere sollte uns möglichst rechtzeitig vor dem Event zugeschickt werden, damit wir alles vorbereiten können. Auf Wunsch kann die Playlist auch während unseres Abbaus weiterlaufen, bis wir fertig sind.",
      },
    ],
  },
  {
    id: "besetzung",
    icon: "groups",
    title: "Besetzung & Band",
    items: [
      {
        question: "Wie viele Musiker seid ihr?",
        answer:
          "Als Vollband sind wir zu viert: Manu (Gesang & Rhythmus-Gitarre), Robert (Gesang & E-Gitarre), Steph (Schlagzeug & Keyboard) und Gabs (Bass & Background Vocals). Für kleinere Events oder intimere Atmosphären bieten wir auch ein Duo-Konzept an.",
      },
      {
        question: "Was ist die Duo-Option?",
        answer:
          "Das Duo besteht aus Gesang und akustischer Gitarre. Es ist perfekt für Empfänge, Hintergrundmusik, intime Feiern oder Momente, in denen Musik berühren soll, ohne zu überwältigen. Das Setup ist kompakt und auch für kleinere Locations ideal.",
      },
      {
        question: "Was passiert, wenn ein Bandmitglied ausfällt?",
        answer:
          "Wir haben über die Jahre ein Netzwerk an versierten Ersatz-Musikern aufgebaut. Im unwahrscheinlichen Fall eines kurzfristigen Ausfalls sorgen wir dafür, dass dein Event in vollem Umfang stattfindet. Du wirst es kaum bemerken. Selbstverständlich informieren wir dich in diesem Fall.",
      },
      {
        question: "Seit wann gibt es Kreiz & Quer?",
        answer:
          "Kreiz & Quer wurde 2014 in der Steiermark gegründet. Seitdem haben wir auf über 200 Hochzeiten, Firmenfeiern, Events und Bällen in ganz Österreich gespielt.",
      },
    ],
  },
  {
    id: "technik",
    icon: "speaker",
    title: "Technik & Equipment",
    items: [
      {
        question: "Bringt ihr euer eigenes Equipment mit?",
        answer:
          "Ja, komplett. Wir bringen unser volles PA-System (Lautsprecher, Mischpult, Mikrofone), Instrumente und professionelles Licht-Setup mit. Du musst dir um Technik keine Gedanken machen, wir kümmern uns um alles. Falls die Technik schon vor Ort sein sollte, geht das aber natürlich auch. Bitte gib uns entsprechend in der Buchungsanfrage Bescheid.",
      },
      {
        question: "Wie viel Platz braucht ihr für die Bühne?",
        answer:
          "Als Vollband benötigen wir ca. 3 × 4 Meter Bühnenraum. Für das Duo reichen ca. 2 × 3 Meter. Wenn du unsicher bist, ob deine Location passt, schick uns einfach die Maße. Wir schauen uns das an und finden eine Lösung.",
      },
      {
        question: "Wie lange dauert Auf- und Abbau?",
        answer:
          "Für die Vollband planen wir ca. 1,5 Stunden für den Aufbau und Soundcheck ein. Der Abbau dauert ca. eine halbe Stunde. Bitte berücksichtige das bei der Planung der Location-Verfügbarkeit, oder sprich uns an, wir koordinieren das gerne direkt mit deiner Location. Die Duo-Option ist entsprechend schneller auf- und wieder abgebaut.",
      },
      {
        question: "Könnt ihr auch outdoor spielen?",
        answer:
          "Ja. Wir sind sowohl für Indoor- als auch Outdoor-Events ausgerüstet. Bei Open-Air-Veranstaltungen benötigen wir einen witterungsgeschützten Bereich für das Equipment (Überdachung). Details klären wir individuell.",
      },
    ],
  },
  {
    id: "anreise",
    icon: "location_on",
    title: "Anreise & Region",
    items: [
      {
        question: "Wo tretet ihr auf?",
        answer:
          "Wir kommen aus der Steiermark und spielen österreichweit, von Wien bis Vorarlberg. Auf Anfrage reisen wir auch nach Deutschland, in die Schweiz oder nach Südtirol.",
      },
      {
        question: "Verrechnet ihr Fahrtkosten?",
        answer:
          "Anreisekosten werden ab einem gewissen Radius zum Bandstandort verrechnet. Das variiert je nach Event und Entfernung. In unserem Angebot ist die Anreisepauschale immer transparent ausgewiesen, damit du keine bösen Überraschungen erlebst.",
      },
    ],
  },
  {
    id: "preise",
    icon: "euro",
    title: "Preise & Konditionen",
    items: [
      {
        question: "Was kostet eine Buchung?",
        answer:
          "Der Preis hängt von mehreren Faktoren ab: Besetzung (Duo oder Vollband), Spieldauer, Entfernung und gewünschtem Programm. Unsere Pakete starten bereits im mittleren dreistelligen Bereich für die Duo-Option und im unteren vierstelligen Bereich für die Voll-Band. Wir erstellen dir auf Anfrage ein unverbindliches, individuelles Angebot.",
      },
      {
        question: "Was ist im Preis enthalten?",
        answer:
          "Im Angebot enthalten sind in der Regel: alle Musiker, vollständiges Equipment inkl. PA und Licht, Soundcheck, das vereinbarte Programm sowie An- und Abfahrt (je nach Distanz). Eventuelle Zusatzleistungen wie ein besonders langer Aufbau, zusätzliche Technik oder außergewöhnliche Reisedistanzen werden separat ausgewiesen.",
      },
      {
        question: "Gibt es Pakete oder fixe Preislisten?",
        answer:
          "Wir arbeiten bewusst ohne starre Pakete, weil kein Event dem anderen gleicht. Statt eines Einheitspreises bekommst du ein Angebot, das wirklich zu deiner Feier passt. Schreib uns einfach mit den groben Eckdaten, wir melden uns schnell.",
      },
      {
        question: "Wie wird bezahlt?",
        answer:
          "Nach Buchungsbestätigung wird üblicherweise eine Anzahlung fällig, der Restbetrag vor oder nach dem Event (je nach Vereinbarung). Wir stellen eine ordentliche Rechnung aus. Details klären wir immer individuell und transparent.",
      },
    ],
  },
];

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: kategorien.flatMap((kat) =>
    kat.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    }))
  ),
};

export default function FAQ() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
      />

      {/* Page-Header */}
      <div className="page-foto-head py-12 md:py-20" style={{ background: "var(--color-dark)" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "var(--color-text-on-dark)",
              marginBottom: "1rem",
            }}
          >
            FAQ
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
            Alles rund um Buchung, Programm, Technik und Preise, damit du bestens
            vorbereitet bist.
          </p>
        </div>
        <PageFoto publicId="galerie/20260509_Rintpark/img_7" focus="50% 15%" />
      </div>

      {/* FAQ-Kategorien */}
      <section
        aria-label="Häufige Fragen"
        className="py-12 md:py-20"
        style={{ background: "var(--color-surface)" }}
      >
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
          <div className="faq-layout">
          <aside className="faq-seite">
            <nav aria-label="FAQ-Themen">
              <ul role="list" className="faq-themen">
                {kategorien.map((kat) => (
                  <li key={kat.id}>
                    <a href={`#kat-${kat.id}`} className="jump-nav-pill">
                      {kat.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="faq-kontakt">
              <p>Deine Frage ist nicht dabei?</p>
              <a href="tel:+436802378954">+43 680 23 78 95 4</a>
              <a href="https://wa.me/436802378954" target="_blank" rel="noopener noreferrer">
                WhatsApp<span className="sr-only">, öffnet in neuem Tab</span>
              </a>
              <a href="mailto:kontakt@kreizundquer.at">kontakt@kreizundquer.at</a>
            </div>
          </aside>
          <div className="faq-liste">
            {kategorien.map((kat, katIdx) => (
              <ScrollReveal key={kat.id} delay={katIdx * 40}>
                <div style={{ marginBottom: "4rem" }}>
                  <h2
                    id={`kat-${kat.id}`}
                    style={{
                      scrollMarginTop: "calc(6rem + env(safe-area-inset-top, 0px))",
                      fontFamily: "var(--font-headline)",
                      fontSize: "clamp(1.5rem, 3vw, 2rem)",
                      color: "var(--color-text)",
                      paddingBottom: "1rem",
                      borderBottom: "2px solid var(--color-text)",
                    }}
                  >
                    {kat.title}
                  </h2>

                  {/* FAQ-Items als <details>, getrennt durch ruhige Linien */}
                  <div>
                    {kat.items.map((item, idx) => (
                      <details
                        key={idx}
                        className="faq-item"
                        style={{ borderBottom: "1px solid var(--color-border)" }}
                      >
                        <summary
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "1rem",
                            padding: "1.25rem 0",
                            minHeight: "48px",
                            cursor: "pointer",
                            fontFamily: "var(--font-ui)",
                            fontWeight: 600,
                            fontSize: "1.0625rem",
                            color: "var(--color-text)",
                            listStyle: "none",
                            WebkitAppearance: "none" as React.CSSProperties["WebkitAppearance"],
                            userSelect: "none",
                          }}
                        >
                          <span>{item.question}</span>
                          <span
                            className="material-symbols-outlined faq-chevron"
                            aria-hidden="true"
                            style={{
                              fontSize: "1.5rem",
                              color: "var(--color-text-secondary)",
                              flexShrink: 0,
                              transition: "transform 180ms var(--ease)",
                            }}
                          >
                            expand_more
                          </span>
                        </summary>
                        <p
                          style={{
                            padding: "0 0 1.5rem",
                            fontFamily: "var(--font-body)",
                            fontSize: "1rem",
                            color: "var(--color-text-secondary)",
                            lineHeight: 1.75,
                            maxWidth: "65ch",
                            margin: 0,
                          }}
                        >
                          {item.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <ClosingCta
        id="faq-cta-heading"
        heading="Noch offene Fragen?"
        text="Schreib uns einfach. Wir antworten innerhalb von 24 Stunden."
        primary={{ label: "Unverbindlich anfragen", href: "/kontakt" }}
      />

      {/* Inline-CSS fuer details-Chevron-Animation */}
      <style>{`
        .faq-item[open] .faq-chevron {
          transform: rotate(180deg);
        }
        .faq-item summary {
          transition: color 150ms var(--ease);
        }
        .faq-item summary:hover {
          color: var(--color-amber-text);
        }
        .faq-item summary:hover .faq-chevron {
          color: var(--color-amber-text);
        }
        .faq-item summary::-webkit-details-marker { display: none; }
      `}</style>
    </>
  );
}

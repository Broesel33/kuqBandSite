import type { Metadata } from "next";

const BASIS_URL = "https://www.kreizundquer.at";

/**
 * Titel, Beschreibung, Canonical, Open Graph und Twitter-Karte einer Seite.
 * Next ersetzt openGraph des Layouts komplett, sobald eine Seite es setzt,
 * deshalb stehen siteName, locale, type und das Vorschaubild hier noch einmal.
 */
export function seitenMetadata({
  title,
  description,
  pfad,
  teilenTitel = title,
  teilenText = description,
  bild = "/opengraph-image",
}: {
  title: string;
  description: string;
  /** Pfad ab der Wurzel, Startseite = "" */
  pfad: string;
  /** Abweichender Titel bzw. Text für geteilte Links */
  teilenTitel?: string;
  teilenText?: string;
  /** Route des Vorschaubilds (opengraph-image) */
  bild?: string;
}): Metadata {
  const url = `${BASIS_URL}${pfad}`;
  const images = [{ url: bild, width: 1200, height: 630, alt: "Kreiz & Quer, Live-Band aus der Steiermark" }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: teilenTitel,
      description: teilenText,
      url,
      siteName: "Kreiz & Quer",
      locale: "de_AT",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: teilenTitel,
      description: teilenText,
      images,
    },
  };
}

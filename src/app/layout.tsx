import type { Metadata, Viewport } from "next";
import { Figtree, Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import ConstructionBanner from "@/components/ConstructionBanner";
import StickyMobileCta from "@/components/StickyMobileCta";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const materialSymbols = localFont({
  src: "./fonts/MaterialSymbolsOutlined.woff2",
  variable: "--font-material-symbols",
  // "block": sonst steht kurz der Rohtext wie "play_circle" da. Die Datei enthält
  // nur die benutzten Symbole (siehe Google-Fonts-Parameter icon_names); bei
  // einem neuen Symbol muss sie neu erzeugt werden.
  display: "block",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#0f2a2e",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kreizundquer.at"),
  // Nachweis für die Google Search Console, muss dauerhaft stehen bleiben
  verification: { google: "4Y5QzePNmC7D_lxIWH8-fjvqbeRqDiD--CSrAaIvfS4" },
  title: "Kreiz & Quer – Live-Band Steiermark | Hochzeiten, Events & Bälle",
  description: "Kreiz & Quer: Live-Coverband aus der Steiermark für Hochzeiten, Events, Firmenfeiern und Bälle in ganz Österreich. 4 Musiker, 200+ Auftritte, 100 % live.",
  openGraph: {
    title: "Kreiz & Quer – Live-Band aus der Steiermark",
    description: "Live-Musik für Hochzeiten, Events und Bälle. 4 Musiker, kein Playback, 200+ Auftritte in ganz Österreich.",
    siteName: "Kreiz & Quer",
    locale: "de_AT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kreiz & Quer – Live-Band aus der Steiermark",
    description: "Live-Musik für Hochzeiten, Events und Bälle. 4 Musiker, kein Playback, 200+ Auftritte in ganz Österreich.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de-AT"
      className={`${figtree.variable} ${manrope.variable} ${materialSymbols.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--color-surface)] text-[var(--color-text)]">
        {/*
          Markiert das Dokument als „JavaScript läuft". Nur dann starten die
          Einblend-Animationen unsichtbar — ohne JavaScript bleibt jeder Inhalt
          von Anfang an sichtbar. Läuft synchron vor dem ersten Rendern.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
        <SkipLink />
        <ConstructionBanner />
        <Navigation />
        <main id="main-content" tabIndex={-1} className="flex-grow">
          {children}
        </main>
        <Footer />
        <StickyMobileCta />
      </body>
    </html>
  );
}
